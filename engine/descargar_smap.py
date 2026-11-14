"""Baja la humedad de suelo de SMAP para las zonas de zonas.json con AppEEARS (extracción por puntos).

Pasos: `enviar` (envía la tarea), `estado`, `bajar` (escribe data/smap_<zona>.csv con fecha,valor).
Credenciales de Earthdata en ~/.netrc. API: https://appeears.earthdatacloud.nasa.gov/api/
"""
import base64
import csv
import json
import netrc
import sys
import urllib.error
import urllib.request
from datetime import date
from pathlib import Path

API = "https://appeears.earthdatacloud.nasa.gov/api"
HOST = "urs.earthdata.nasa.gov"
PRODUCTO = "SPL3SMP_E.006"
CAPA = "Soil_Moisture_Retrieval_Data_AM_soil_moisture"  # humedad de la pasada AM, m³/m³
RELLENO = -9999.0  # FillValue de la capa según /product/SPL3SMP_E.006
INICIO, FIN = date(2022, 6, 27), date(2025, 7, 6)
BASE = Path(__file__).parent
TAREA = BASE / "data" / ".smap_tarea"


def credenciales(ruta: Path | None = None) -> tuple[str, str]:
    try:
        auth = netrc.netrc(str(ruta) if ruta else None).authenticators(HOST)
    except (FileNotFoundError, netrc.NetrcParseError):
        auth = None
    if not auth or not auth[2]:
        sys.exit(f"Falta la entrada de {HOST} en ~/.netrc. Créala con:\n"
                 f"  machine {HOST} login USUARIO password CLAVE\n"
                 "y protégela con: chmod 600 ~/.netrc")
    return auth[0], auth[2]


def cuerpo_tarea(zonas: list[dict]) -> dict:
    """Tarea de puntos (fechas MM-DD-YYYY, como pide la API)."""
    return {
        "task_type": "point",
        "task_name": "chakra-smap",
        "params": {
            "dates": [{"startDate": INICIO.strftime("%m-%d-%Y"), "endDate": FIN.strftime("%m-%d-%Y")}],
            "layers": [{"product": PRODUCTO, "layer": CAPA}],
            "coordinates": [{"id": z["id"], "latitude": z["lat"], "longitude": z["lon"]} for z in zonas],
        },
    }


def filas_por_zona(texto_csv: str) -> dict[str, list[tuple[str, float]]]:
    """CSV de resultados de AppEEARS -> {id: [(fecha ISO, valor)]}, sin valores de relleno ni vacíos.

    Columnas buscadas: `ID`, `Date` y la que termina en la capa. No filtra por calidad.
    """
    lector = csv.DictReader(texto_csv.splitlines())
    campos = lector.fieldnames or []
    col = next((c for c in campos if c == CAPA or c.endswith("_" + CAPA)), None)
    if col is None or "ID" not in campos or "Date" not in campos:
        raise ValueError(f"el CSV no trae ID, Date y la capa {CAPA}: {campos}")
    salida: dict[str, list[tuple[str, float]]] = {}
    for r in lector:
        if not (r[col] or "").strip():  # None si la última línea llegó truncada
            continue
        v = float(r[col])
        if v == RELLENO:
            continue
        salida.setdefault(r["ID"], []).append((date.fromisoformat(r["Date"][:10]).isoformat(), v))
    return salida


def zonas_sin_datos(filas: dict[str, list], zonas: list[str]) -> list[str]:
    return [z for z in zonas if not filas.get(z)]


def escribir(filas: dict[str, list[tuple[str, float]]], carpeta: Path) -> None:
    for zona, lista in filas.items():
        with open(carpeta / f"smap_{zona}.csv", "w", newline="", encoding="utf-8") as f:
            w = csv.writer(f)
            w.writerow(["fecha", "valor"])
            w.writerows(sorted(lista))


class _SinRedireccion(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *a, **k):
        return None


_abrir = urllib.request.build_opener(_SinRedireccion).open


def _pedir(ruta: str, token: str | None = None, datos: dict | None = None, login: tuple | None = None):
    req = urllib.request.Request(API + ruta, method="POST" if (datos or login) else "GET")
    if token:
        req.add_header("Authorization", f"Bearer {token}")
    if login:
        req.add_header("Authorization", "Basic " + base64.b64encode(":".join(login).encode()).decode())
        req.add_header("Content-Length", "0")
    if datos:
        req.data = json.dumps(datos).encode()
        req.add_header("Content-Type", "application/json")
    try:
        return _abrir(req, timeout=60)
    except urllib.error.HTTPError as e:
        if e.code in (302, 303):  # descarga: redirección a una URL firmada de S3
            return e
        # solo el código y el tramo de la ruta: nunca cabeceras ni URL completa
        sys.exit(f"AppEEARS respondió {e.code} en {ruta.split('/')[1]}")


def _token() -> str:
    return json.load(_pedir("/login", login=credenciales()))["token"]


def _id_tarea() -> str:
    if not TAREA.exists():
        sys.exit("No hay tarea guardada: corre primero `enviar`.")
    return TAREA.read_text().strip()


def enviar() -> None:
    zonas = json.loads((BASE / "zonas.json").read_text(encoding="utf-8"))
    r = _pedir("/task", _token(), cuerpo_tarea(zonas))
    TAREA.write_text(json.load(r)["task_id"] + "\n")
    print("Tarea enviada. Consulta con `estado`.")


def estado() -> None:
    token, tid = _token(), _id_tarea()
    print("Estado:", json.load(_pedir(f"/task/{tid}", token))["status"])


def bajar() -> None:
    token, tid = _token(), _id_tarea()
    if json.load(_pedir(f"/task/{tid}", token))["status"] != "done":
        sys.exit("La tarea no terminó: revisa con `estado`.")
    archivos = json.load(_pedir(f"/bundle/{tid}", token))["files"]
    ids = [a["file_id"] for a in archivos if a["file_name"].endswith("-results.csv")]
    if len(ids) != 1:
        sys.exit(f"Se esperaba un CSV de resultados y hay {len(ids)}.")
    r = _pedir(f"/bundle/{tid}/{ids[0]}", token)
    destino = r.headers.get("Location")
    if destino:  # la URL firmada de S3 no lleva el token: se pide sin la cabecera Authorization
        with urllib.request.urlopen(destino, timeout=120) as d:
            datos = d.read()
    else:  # respuesta 200 con el CSV en el cuerpo
        datos = r.read()
    filas = filas_por_zona(datos.decode("utf-8-sig"))
    zonas = [z["id"] for z in json.loads((BASE / "zonas.json").read_text(encoding="utf-8"))]
    faltan = zonas_sin_datos(filas, zonas)
    if faltan:
        sys.exit(f"Sin datos de SMAP para: {', '.join(faltan)}. No se escribió ningún CSV.")
    escribir(filas, BASE / "data")
    for zona, lista in sorted(filas.items()):
        vals = [v for _, v in lista]
        print(f"{zona}: {len(lista)} días con dato, valores {min(vals):.3f} a {max(vals):.3f} m³/m³")


if __name__ == "__main__":
    pasos = {"enviar": enviar, "estado": estado, "bajar": bajar}
    if len(sys.argv) != 2 or sys.argv[1] not in pasos:
        sys.exit("Uso: python descargar_smap.py enviar|estado|bajar")
    pasos[sys.argv[1]]()

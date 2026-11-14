"""Estado de hoy por chakra: escribe web/src/data/chakras_<zona>.json (`RespuestaChakras`, web/src/types.ts).

`python chakras.py --descargar` baja POWER 2026 (red); sin la bandera usa los CSV ya bajados.
Reglas de la herramienta, sin fuente salvo AFA = p·ADT (FAO-56 ec. 83). Ver README.
"""
import csv
import json
import sys
from datetime import date, timedelta
from pathlib import Path

from balance import adt, simular
from datos import corregir_temperatura, leer_cultivos, leer_power, leer_zonas, limpiar_lluvia
from descargar_power import VARIABLES, construir_url, descargar, filas_desde_respuesta

BASE = Path(__file__).parent
SALIDA = BASE.parent / "web" / "src" / "data"
INICIO_2026 = date(2026, 1, 1)
INICIO_SIM = date(2025, 7, 1)
OBLIGATORIAS = ("T2M_MAX", "T2M_MIN", "RH2M", "WS2M", "PRECTOTCORR")
ETAPAS = {"inicial": "chk.etapa.siembra", "desarrollo": "chk.etapa.brote",
          "media": "chk.etapa.flor", "final": "chk.etapa.madura"}
CLAVES_I18N = sorted(set(ETAPAS.values()) | {
    "chk.etapa.descanso", "chk.do.agua.alto", "chk.do.agua.medio.sin", "chk.do.agua.bajo",
    "chk.why.agua", "chk.do.suelo.medio", "chk.do.suelo.bajo", "chk.why.suelo",
    "chk.do.sin", "chk.why.sin"})


def preparar_reciente(filas: list[dict]) -> list[dict]:
    """Corta en el último día con los datos obligatorios; radiación faltante = la del día anterior con dato."""
    ok = [i for i, f in enumerate(filas) if all(f[k] is not None for k in OBLIGATORIAS)]
    salida, rs = [], None
    for f in filas[:ok[-1] + 1]:
        if any(f[k] is None for k in OBLIGATORIAS):
            raise ValueError(f"datos faltantes el {f['fecha']}")
        rs = f["ALLSKY_SFC_SW_DWN"] if f["ALLSKY_SFC_SW_DWN"] is not None else rs
        if rs is None:
            raise ValueError(f"sin radiación el {f['fecha']}")
        salida.append({**f, "ALLSKY_SFC_SW_DWN": rs})
    return salida


def _cruda(zona_id: str) -> list[dict]:
    return leer_power(zona_id) + leer_power(zona_id, "_2026")


def leer_serie_reciente(zona_id: str) -> list[dict]:
    filas = preparar_reciente(_cruda(zona_id))
    return corregir_temperatura(limpiar_lluvia(filas), leer_zonas()[zona_id]["altitud_m"])


def dias_rellenados(zona_id: str) -> list[date]:
    sin_rs = {f["fecha"] for f in _cruda(zona_id) if f["ALLSKY_SFC_SW_DWN"] is None}
    return [f["fecha"] for f in preparar_reciente(_cruda(zona_id)) if f["fecha"] in sin_rs]


def nivel_agua(agotamiento: float, etc: float, afa: float) -> str:
    return "alto" if agotamiento > afa else "medio" if agotamiento + 7 * etc > afa else "bajo"


def etapa(cultivo: dict, dia: int) -> str:
    e, acum = cultivo["etapas_dias"], 0
    for nombre in ("inicial", "desarrollo", "media"):
        acum += e[nombre]
        if dia <= acum:
            return ETAPAS[nombre]
    return ETAPAS["final"]


def estado(chakra: dict, filas: list[dict], zona: dict, cultivos: dict) -> tuple[dict, tuple | None]:
    """(campos del contrato, (agotamiento, AFA) si hubo simulación)."""
    hoy = filas[-1]["fecha"]
    c, siembra = cultivos.get(chakra["cultivo"]), chakra["siembra"]
    if c is not None and siembra is None:
        return {"cultivo": chakra["cultivo"], "etapaClave": ETAPAS["inicial"], "nivel": "sin_dato",
                "motivo": "agua", "accionClave": "chk.do.sin", "porQueClave": "chk.why.sin",
                "fuentes": []}, None
    if c is not None:
        siembra = date.fromisoformat(siembra)
        if siembra > hoy or siembra + timedelta(days=c["etapas_dias"]["total"] - 1) < hoy:
            c = None
    if c is None:
        nivel = "medio" if 9 <= hoy.month <= 12 else "bajo"
        return {"cultivo": "sin_cultivo", "etapaClave": "chk.etapa.descanso", "nivel": nivel,
                "motivo": "suelo", "accionClave": f"chk.do.suelo.{nivel}",
                "porQueClave": "chk.why.suelo", "fuentes": []}, None
    sim = [f for f in filas if f["fecha"] >= INICIO_SIM]
    d = simular(sim, [{"cultivo": c, "siembra": siembra}], zona["lat"], zona["altitud_m"],
                permitir_incompletos=True)[-1]
    afa = c["p_agotamiento"] * adt(c)
    nivel = nivel_agua(d["agotamiento"], d["etc"], afa)
    r = {"cultivo": chakra["cultivo"], "etapaClave": etapa(c, (hoy - siembra).days + 1), "nivel": nivel,
         "motivo": "agua",
         "accionClave": {"alto": "chk.do.agua.alto", "medio": "chk.do.agua.medio.sin",
                         "bajo": "chk.do.agua.bajo"}[nivel],
         "porQueClave": "chk.why.agua", "fuentes": ["POWER"]}
    if nivel == "alto":
        r["valor"] = round(d["agotamiento"])
    return r, (d["agotamiento"], afa)


def generar(zona_id: str, detalle: list | None = None) -> dict:
    zona, cultivos = leer_zonas()[zona_id], leer_cultivos()
    demo = json.loads((BASE / "chakras_demo.json").read_text(encoding="utf-8"))["chakras"]
    filas = leer_serie_reciente(zona_id)
    chakras = []
    for i, ch in enumerate(demo):
        e, det = estado(ch, filas, zona, cultivos)
        if detalle is not None:
            detalle.append((ch["siembra"], det))
        chakras.append({"id": f"c{i + 1}", "numero": i + 1, "fila": ch["fila"], "columna": ch["columna"], **e})
    return {"zona": zona["nombre"], "ultimoDato": filas[-1]["fecha"].isoformat(), "esDatoDeEjemplo": False,
            "filas": 3, "columnas": 4, "chakras": chakras}


def serializar(datos: dict) -> str:
    return json.dumps(datos, ensure_ascii=False, indent=2) + "\n"


def descargar_2026() -> None:
    for z in leer_zonas().values():
        r = descargar(construir_url(z["lat"], z["lon"], INICIO_2026.strftime("%Y%m%d"),
                                    date.today().strftime("%Y%m%d")))
        with open(BASE / "data" / f"power_{z['id']}_2026.csv", "w", encoding="utf-8", newline="") as f:
            w = csv.writer(f)
            w.writerow(["fecha"] + VARIABLES)
            w.writerows(filas_desde_respuesta(r))


if __name__ == "__main__":
    if "--descargar" in sys.argv:
        descargar_2026()
    SALIDA.mkdir(parents=True, exist_ok=True)
    for zona_id in leer_zonas():
        (SALIDA / f"chakras_{zona_id}.json").write_text(serializar(generar(zona_id)), encoding="utf-8")

"""Baja NASA POWER diario (2001-2025) para las zonas de zonas.json y deja un CSV por zona en data/."""
import csv
import json
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

VARIABLES = ["T2M_MAX", "T2M_MIN", "T2M", "RH2M", "WS2M",
             "ALLSKY_SFC_SW_DWN", "PRECTOTCORR", "GWETROOT"]
INICIO, FIN = "20010101", "20251231"
BASE = Path(__file__).parent
URL = "https://power.larc.nasa.gov/api/temporal/daily/point"
ESPERAS = (2, 4, 8)  # 1 intento + 3 reintentos


def construir_url(lat: float, lon: float, inicio: str, fin: str) -> str:
    return (f"{URL}?parameters={','.join(VARIABLES)}&community=AG&latitude={lat}"
            f"&longitude={lon}&start={inicio}&end={fin}&format=JSON")


def filas_desde_respuesta(respuesta: dict) -> list[list[str]]:
    params = respuesta["properties"]["parameter"]
    fill = float(respuesta.get("header", {}).get("fill_value", -999.0))
    fechas = sorted({f for v in params.values() for f in v})
    filas = []
    for f in fechas:
        fila = [f"{f[:4]}-{f[4:6]}-{f[6:]}"]
        for var in VARIABLES:
            v = params.get(var, {}).get(f)
            fila.append("" if v is None or float(v) == fill else str(v))
        filas.append(fila)
    return filas


def descargar(url: str) -> dict:
    for i in range(len(ESPERAS) + 1):
        try:
            with urllib.request.urlopen(url, timeout=120) as r:
                return json.loads(r.read().decode("utf-8"))
        except urllib.error.HTTPError as e:
            if e.code < 500 and e.code != 429:
                raise
            error = e
        except (urllib.error.URLError, TimeoutError) as e:
            error = e
        if i < len(ESPERAS):
            time.sleep(ESPERAS[i])
    raise error


def main() -> int:
    zonas = json.loads((BASE / "zonas.json").read_text(encoding="utf-8"))
    salida = BASE / "data"
    salida.mkdir(exist_ok=True)
    for z in zonas:
        url = construir_url(z["lat"], z["lon"], INICIO, FIN)
        try:
            filas = filas_desde_respuesta(descargar(url))
        except Exception as e:
            print(f"{z['id']}: error {getattr(e, 'code', e)} {url}", file=sys.stderr)
            return 1
        destino = salida / f"power_{z['id']}.csv"
        tmp = destino.with_suffix(".csv.tmp")
        with open(tmp, "w", encoding="utf-8", newline="") as f:
            w = csv.writer(f)
            w.writerow(["fecha"] + VARIABLES)
            w.writerows(filas)
        tmp.replace(destino)
        print(f"{z['id']}: {len(filas)} filas")
    return 0


if __name__ == "__main__":
    sys.exit(main())

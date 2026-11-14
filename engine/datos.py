"""Lectura de los datos del motor: CSV de NASA POWER, zonas y cultivos."""
import csv
import json
from datetime import date
from pathlib import Path

BASE = Path(__file__).parent

# Elevación de la celda de NASA POWER de las tres zonas: `geometry.coordinates[2]` de la respuesta
# de la API (lat -17.4204, lon -66.2057, consultada el 14-nov-2026) = 3126.04 m.
ALTITUD_CELDA_POWER_M = 3126.04
# Gradiente de temperatura de la troposfera, atmósfera estándar: T = 15.04 - 0.00649·h (°C, m).
# NASA Glenn, https://www.grc.nasa.gov/www/k-12/airplane/atmosmet.html (leído el 14-nov-2026).
GRADIENTE_C_POR_M = 0.00649
# Un día con más de esto es un error de la fuente: POWER trae 704.44 mm el 2020-06-04 y
# 108.69 mm el 2020-06-05 (época seca); el siguiente máximo en 25 años es 41.08 mm.
LLUVIA_MAX_CREIBLE_MM = 100.0


def leer_power(zona_id: str, sufijo: str = "") -> list[dict]:
    """Una fila por día: `fecha` es date; el resto float, o None si la celda está vacía."""
    with open(BASE / "data" / f"power_{zona_id}{sufijo}.csv", newline="", encoding="utf-8") as f:
        return [{k: date.fromisoformat(v) if k == "fecha" else (float(v) if v != "" else None)
                 for k, v in fila.items()} for fila in csv.DictReader(f)]


def leer_zonas() -> dict[str, dict]:
    return {z["id"]: z for z in json.loads((BASE / "zonas.json").read_text(encoding="utf-8"))}


def leer_cultivos() -> dict[str, dict]:
    datos = json.loads((BASE / "cultivos.json").read_text(encoding="utf-8"))
    return {c["id"]: c for c in datos["cultivos"]}


def corregir_temperatura(filas: list[dict], altitud_zona_m: float) -> list[dict]:
    """Copia de `filas` con T2M_MAX, T2M_MIN y T2M ajustadas de la altitud de la celda a la de la zona."""
    suma = GRADIENTE_C_POR_M * (ALTITUD_CELDA_POWER_M - altitud_zona_m)
    return [{k: v + suma if k in ("T2M_MAX", "T2M_MIN", "T2M") and v is not None else v
             for k, v in f.items()} for f in filas]


def limpiar_lluvia(filas: list[dict]) -> list[dict]:
    """Copia de `filas` con PRECTOTCORR > LLUVIA_MAX_CREIBLE_MM puesto en 0.0."""
    return [{**f, "PRECTOTCORR": 0.0} if (f["PRECTOTCORR"] or 0) > LLUVIA_MAX_CREIBLE_MM else dict(f)
            for f in filas]


def lluvia_descartada(filas: list[dict]) -> list[tuple[date, float]]:
    """(fecha, mm) de los días que `limpiar_lluvia` descarta."""
    return [(f["fecha"], f["PRECTOTCORR"]) for f in filas
            if (f["PRECTOTCORR"] or 0) > LLUVIA_MAX_CREIBLE_MM]


def leer_serie(zona_id: str) -> list[dict]:
    """Serie de la zona lista para el motor: POWER con lluvia limpia y temperatura a la altitud de la zona."""
    return corregir_temperatura(limpiar_lluvia(leer_power(zona_id)), leer_zonas()[zona_id]["altitud_m"])

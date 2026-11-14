"""Lectura de los datos del motor: CSV de NASA POWER, zonas y cultivos."""
import csv
import json
from datetime import date
from pathlib import Path

BASE = Path(__file__).parent


def leer_power(zona_id: str) -> list[dict]:
    """Una fila por día: `fecha` es date; el resto float, o None si la celda está vacía."""
    with open(BASE / "data" / f"power_{zona_id}.csv", newline="", encoding="utf-8") as f:
        return [{k: date.fromisoformat(v) if k == "fecha" else (float(v) if v != "" else None)
                 for k, v in fila.items()} for fila in csv.DictReader(f)]


def leer_zonas() -> dict[str, dict]:
    return {z["id"]: z for z in json.loads((BASE / "zonas.json").read_text(encoding="utf-8"))}


def leer_cultivos() -> dict[str, dict]:
    datos = json.loads((BASE / "cultivos.json").read_text(encoding="utf-8"))
    return {c["id"]: c for c in datos["cultivos"]}

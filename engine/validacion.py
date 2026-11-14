"""Valida el modelo de agua contra una referencia externa y escribe web/src/data/confianza_<zona>.json.

Forma: `RespuestaConfianza` (web/src/types.ts). Decisiones del equipo, sin fuente (ver README, «Validación»).
"""
import csv
import json
from datetime import date, timedelta
from pathlib import Path
from statistics import correlation, mean, pstdev

from anios import lluvia_por_anio
from comparador import BASE, SALIDA, simular_rotacion
from datos import leer_cultivos, leer_power, leer_serie, leer_zonas

# Suelo franco, FAO-56 tabla 19 (https://www.fao.org/4/x0490e/x0490e0c.htm, leída el 14-nov-2026):
# «Loam» θFC 0.20-0.30 m³/m³ (punto medio 0.25) y θWP 0.07-0.17. θWP = θFC − 0.155, el agua
# disponible que usa el motor (balance.ADT_FRANCO_MM_POR_M); 0.095 cae dentro del rango.
THETA_FC = 0.25
THETA_WP = THETA_FC - 0.155


def humedad_modelo(agotamiento: float, adt: float) -> float:
    """Humedad volumétrica, %: 100 × (θFC − fracción agotada × (θFC − θWP))."""
    return 100 * (THETA_FC - agotamiento / adt * (THETA_FC - THETA_WP))


def semanas(dias: dict[date, float], desde: date, hasta: date) -> dict[date, float]:
    """Media por semana (lunes a domingo) con sus 7 días dentro de [desde, hasta] y al menos un dato."""
    lunes = desde + timedelta(days=(7 - desde.weekday()) % 7)
    salida = {}
    while lunes + timedelta(days=6) <= hasta:
        vals = [dias[d] for d in (lunes + timedelta(days=i) for i in range(7)) if d in dias]
        if vals:
            salida[lunes] = mean(vals)
        lunes += timedelta(days=7)
    return salida


def ajustar(modelo: list[float], ref: list[float]) -> list[float]:
    """Lleva `ref` a la media y la desviación del modelo (quita el sesgo; no evalúa el nivel)."""
    if pstdev(ref) == 0:
        raise ValueError("la referencia es constante")
    m, r = mean(ref), pstdev(modelo) / pstdev(ref)
    return [mean(modelo) + (x - m) * r for x in ref]


def anomalias(serie: dict[date, float]) -> dict[date, float]:
    """Cada valor menos la media de su semana del año en el periodo."""
    por: dict[int, list[float]] = {}
    for d, v in serie.items():
        por.setdefault((d.timetuple().tm_yday - 1) // 7, []).append(v)
    return {d: v - mean(por[(d.timetuple().tm_yday - 1) // 7]) for d, v in serie.items()}


def fuente_referencia(zona_id: str, carpeta: Path = BASE / "data") -> tuple[str, dict[date, float]]:
    """SMAP si existe data/smap_<zona>.csv (fecha,valor); si no, GWETROOT de POWER."""
    ruta = carpeta / f"smap_{zona_id}.csv"
    if ruta.exists():
        with open(ruta, newline="", encoding="utf-8") as f:
            return "SMAP", {date.fromisoformat(r["fecha"]): float(r["valor"]) for r in csv.DictReader(f)}
    return "GWETROOT", {f["fecha"]: f["GWETROOT"] for f in leer_power(zona_id) if f["GWETROOT"] is not None}


def calcular(zona_id: str) -> dict:
    zona, cultivos = leer_zonas()[zona_id], leer_cultivos()
    filas = leer_serie(zona_id)
    rot = next(r for r in json.loads((BASE / "rotaciones.json").read_text(encoding="utf-8"))["rotaciones"]
               if r["esActual"])
    res = simular_rotacion(filas, rot, cultivos, zona)
    ultimo = max(lluvia_por_anio(filas)) + 1  # el año agrícola completo más reciente termina en este año
    desde, hasta = date(ultimo - 3, 7, 1), date(ultimo, 6, 30)
    mod = semanas({d["fecha"]: humedad_modelo(d["agotamiento"], d["adt"]) for d in res}, desde, hasta)
    fuente, ref_dias = fuente_referencia(zona_id)
    ref = semanas(ref_dias, desde, hasta)
    comunes = sorted(set(mod) & set(ref))
    m, r = [mod[d] for d in comunes], [ref[d] for d in comunes]
    return {"fuente": fuente, "fechas": comunes, "modelo": m, "ref": r, "ajustada": ajustar(m, r),
            "zona": zona["nombre"], "ultimoDato": filas[-1]["fecha"].isoformat()}


def generar(zona_id: str) -> dict:
    c = calcular(zona_id)
    return {"zona": c["zona"], "ultimoDato": c["ultimoDato"], "esDatoDeEjemplo": False,
            "fuenteValidacion": c["fuente"],
            "periodo": {"desde": c["fechas"][0].isoformat(), "hasta": c["fechas"][-1].isoformat()},
            "serie": [{"fecha": d.isoformat(), "modelo": round(m, 1), "satelite": round(s, 1)}
                      for d, m, s in zip(c["fechas"], c["modelo"], c["ajustada"])]}


def serializar(datos: dict) -> str:
    return json.dumps(datos, ensure_ascii=False, indent=2) + "\n"


if __name__ == "__main__":
    SALIDA.mkdir(parents=True, exist_ok=True)
    for zona_id in leer_zonas():
        (SALIDA / f"confianza_{zona_id}.json").write_text(serializar(generar(zona_id)), encoding="utf-8")
        c = calcular(zona_id)
        am = anomalias(dict(zip(c["fechas"], c["modelo"])))
        ar = anomalias(dict(zip(c["fechas"], c["ref"])))
        print(f"{zona_id}: {c['fuente']} {len(c['fechas'])} semanas {c['fechas'][0]}..{c['fechas'][-1]}, "
              f"r = {correlation(c['modelo'], c['ref']):.3f}, "
              f"r anomalías = {correlation(list(am.values()), [ar[d] for d in am]):.3f}, "
              f"modelo {min(c['modelo']):.1f}-{max(c['modelo']):.1f} %, "
              f"ref {min(c['ref']):.3f}-{max(c['ref']):.3f}")

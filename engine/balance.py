"""Balance diario de agua en la zona de raíces, FAO-56 capítulos 6, 8 y 11.

Allen et al. (1998), FAO-56: https://www.fao.org/4/x0490e/x0490e0b.htm (cap. 6, curva de Kc),
x0490e0e.htm (cap. 8, ADT, Ks y balance), x0490e0h.htm (cap. 11, periodos sin cultivo).
Límites declarados en README.md: sin riego, escorrentía 0, raíz constante, suelo no medido.
"""
import sys
from datetime import date, timedelta

import et0 as et0_mod
from datos import leer_cultivos, leer_serie, leer_zonas

# Agua disponible, mm de agua por m de suelo: textura «Loam», punto medio de 0.13-0.18 m³/m³
# (θFC−θWP, FAO-56 tabla 19, https://www.fao.org/4/x0490e/x0490e0c.htm) = 0.155 -> 155 mm/m.
# POR REVISAR: textura del suelo no medida.
ADT_FRANCO_MM_POR_M = 155.0

CLAVES = ("T2M_MAX", "T2M_MIN", "RH2M", "WS2M", "ALLSKY_SFC_SW_DWN", "PRECTOTCORR")


def kc_del_dia(cultivo: dict, dia: int) -> float | None:
    """Curva de Kc de FAO-56 cap. 6 (ec. 65 y 66); `dia` cuenta desde 1 en la siembra."""
    e, kc = cultivo["etapas_dias"], cultivo["kc"]
    fin_ini = e["inicial"]
    fin_des = fin_ini + e["desarrollo"]
    fin_med = fin_des + e["media"]
    if not 1 <= dia <= e["total"]:
        return None
    if dia <= fin_ini:
        return kc["inicial"]
    if dia <= fin_des:
        return kc["inicial"] + (dia - fin_ini) / e["desarrollo"] * (kc["media"] - kc["inicial"])
    if dia <= fin_med:
        return kc["media"]
    return kc["media"] + (dia - fin_med) / e["final"] * (kc["final"] - kc["media"])


def adt(cultivo: dict, adt_mm_por_m: float = ADT_FRANCO_MM_POR_M) -> float:
    """Agua disponible total, mm (ec. 82) con Zr = promedio de la profundidad de raíz mín y máx."""
    zr = (cultivo["raiz_m"]["min"] + cultivo["raiz_m"]["max"]) / 2
    return adt_mm_por_m * zr


def ks(agotamiento: float, adt_mm: float, p: float) -> float:
    """Coeficiente de estrés hídrico (ec. 84); vale 1 mientras Dr <= RAW = p·ADT (ec. 83)."""
    if agotamiento <= p * adt_mm:
        return 1.0
    return max(0.0, (adt_mm - agotamiento) / ((1 - p) * adt_mm))


def _ciclos(siembras: list[dict]) -> list[dict]:
    ciclos = sorted(({"cultivo": s["cultivo"], "siembra": s["siembra"],
                      "fin": s["siembra"] + timedelta(days=s["cultivo"]["etapas_dias"]["total"] - 1)}
                     for s in siembras), key=lambda c: c["siembra"])
    for a, b in zip(ciclos, ciclos[1:]):
        if b["siembra"] <= a["fin"]:
            raise ValueError(f"los ciclos se solapan: {a['siembra']} y {b['siembra']}")
    return ciclos


def simular(filas: list[dict], siembras: list[dict], lat_grados: float, altitud_m: float,
            adt_mm_por_m: float = ADT_FRANCO_MM_POR_M, permitir_incompletos: bool = False) -> list[dict]:
    """Un dict por día de `filas`. Agotamiento 0 el primer día; sin riego; escorrentía 0.

    Lo que pasa de capacidad de campo se pierde (Dr no baja de 0). Días sin cultivo:
    FAO-56 cap. 11 dice que para suelo desnudo Kc = Kc ini; se usa el Kc inicial de
    cultivos.json (tabla 12), no el de la fig. 29-30 del cap. 6, con ADT y p del cultivo
    siguiente (o del anterior si no hay siguiente). El Ks evita secar más allá de ADT.
    `permitir_incompletos`: acepta un ciclo que sigue en curso al final de la serie.
    """
    ciclos = _ciclos(siembras)
    if not ciclos:
        raise ValueError("sin siembras")
    if ciclos[0]["siembra"] < filas[0]["fecha"] or (ciclos[-1]["fin"] > filas[-1]["fecha"] and not permitir_incompletos):
        raise ValueError("hay ciclos fuera del rango de fechas de la serie")
    dr, salida, total = 0.0, [], None
    for fila in filas:
        f = fila["fecha"]
        if any(fila[k] is None for k in CLAVES):
            raise ValueError(f"datos faltantes el {f}")
        ciclo = next((c for c in ciclos if c["siembra"] <= f <= c["fin"]), None)
        ref = ciclo or next((c for c in ciclos if c["siembra"] > f), ciclos[-1])
        dia = (f - ciclo["siembra"]).days + 1 if ciclo else None
        kc = kc_del_dia(ciclo["cultivo"], dia) if ciclo else ref["cultivo"]["kc"]["inicial"]
        tmax, tmin = fila["T2M_MAX"], fila["T2M_MIN"]
        ea = et0_mod.ea_desde_hr_media(tmax, tmin, fila["RH2M"])
        e0 = et0_mod.et0(tmax, tmin, ea, fila["WS2M"], fila["ALLSKY_SFC_SW_DWN"],
                         lat_grados, altitud_m, f.timetuple().tm_yday)
        nuevo = adt(ref["cultivo"], adt_mm_por_m)
        if total is not None:
            dr *= nuevo / total  # al cambiar de ADT se conserva la fracción agotada (humedad uniforme)
        total = nuevo
        k = ks(dr, total, ref["cultivo"]["p_agotamiento"])
        etc = kc * e0
        etc_aj = k * etc
        dr = min(total, max(0.0, dr - fila["PRECTOTCORR"] + etc_aj))
        salida.append({"fecha": f, "cultivo": ciclo["cultivo"]["id"] if ciclo else None,
                       "siembra": ciclo["siembra"] if ciclo else None, "dia": dia,
                       "et0": e0, "kc": kc, "etc": etc, "ks": k, "etc_aj": etc_aj,
                       "agotamiento": dr, "adt": total, "falta": etc - etc_aj, "lluvia": fila["PRECTOTCORR"]})
    return salida


def falta_por_campania(resultado: list[dict]) -> list[dict]:
    """Por cada ciclo: falta, ETc y lluvia acumuladas (mm). Año agrícola julio-junio."""
    campanias: dict[date, dict] = {}
    for d in resultado:
        if d["siembra"] is None:
            continue
        c = campanias.setdefault(d["siembra"], {
            "cultivo": d["cultivo"], "siembra": d["siembra"],
            "anio_agricola": d["siembra"].year if d["siembra"].month >= 7 else d["siembra"].year - 1,
            "falta_mm": 0.0, "etc_mm": 0.0, "lluvia_mm": 0.0})
        c["falta_mm"] += d["falta"]
        c["etc_mm"] += d["etc"]
        c["lluvia_mm"] += d["lluvia"]
    return [campanias[s] for s in sorted(campanias)]


if __name__ == "__main__":
    zona_id, cultivo_id = sys.argv[1], sys.argv[2]
    zona, cultivo = leer_zonas()[zona_id], leer_cultivos()[cultivo_id]
    mes = cultivo["siembra"]["mes"] or int(sys.argv[3])  # sin mes en cultivos.json: tercer argumento
    filas = leer_serie(zona_id)
    largo = timedelta(days=cultivo["etapas_dias"]["total"] - 1)
    fechas = (date(a, mes, 15) for a in range(filas[0]["fecha"].year, filas[-1]["fecha"].year + 1))
    siembras = [{"cultivo": cultivo, "siembra": s} for s in fechas
                if filas[0]["fecha"] <= s and s + largo <= filas[-1]["fecha"]]
    for c in falta_por_campania(simular(filas, siembras, zona["lat"], zona["altitud_m"])):
        print(f"{c['anio_agricola']}  falta {c['falta_mm']:6.1f} mm  ETc {c['etc_mm']:6.1f} mm  "
              f"lluvia {c['lluvia_mm']:6.1f} mm")

"""Puntúa tres rotaciones por zona con el balance de agua y escribe web/src/data/estrategias_<zona>.json.

La forma es `RespuestaEstrategias` de web/src/types.ts. El motor manda códigos y números; los
textos son claves i18n (CLAVES_I18N). Las reglas de abajo son de la herramienta: sin fuente,
por revisar con un técnico (ver README, «Comparador»).
"""
import json
from datetime import date, timedelta
from pathlib import Path

from anios import anio_agricola, clasificar_anios
from balance import falta_por_campania, simular
from datos import leer_cultivos, leer_power, leer_serie, leer_zonas

BASE = Path(__file__).parent
SALIDA = BASE.parent / "web" / "src" / "data"
NIVELES = ("bajo", "medio", "alto")
TIPOS = ("seco", "normal", "lluvioso")
CLAVES_I18N = sorted(
    ["ev.agua", "ev.suelo", "est.src.balance", "est.src.calendario",
     "est.ns.general", "est.tec.general", "est.nd.suelo"]
    + [f"est.fr.{n}" for n in NIVELES]
    + [f"est.{p}.{k}" for p in ("v", "pq") for k in ("mejor", "agua", "helada", "suelo", "pareja")]
    + [f"est.ben.{k}" for k in ("leguminosa", "cubierto", "simple")])


def nivel_agua(falta: float, etc: float) -> str:
    razon = falta / etc
    return "bajo" if razon < 0.20 else "medio" if razon <= 0.40 else "alto"


def nivel_suelo(meses_sin_cultivo: int) -> str:
    return "bajo" if meses_sin_cultivo <= 1 else "medio" if meses_sin_cultivo <= 3 else "alto"


def nivel_helada(fraccion_max: float) -> str:
    return "bajo" if fraccion_max < 0.10 else "medio" if fraccion_max <= 0.50 else "alto"


def a_decena(x: float) -> int:
    return int(x / 10 + 0.5) * 10


def meses_con_cultivo(siembras: list[dict], cultivos: dict) -> list[str]:
    """Cultivo (o «sin_cultivo») de cada mes 1-12: el que ocupa >= 15 días de ese mes, año de 365 días."""
    etiquetas = ["sin_cultivo"] * 12
    base = date(2001, 1, 1).toordinal()
    for s in siembras:
        dias = [0] * 12
        inicio = date(2001, s["mes"], s["dia"]).toordinal() - base
        for k in range(cultivos[s["cultivo"]]["etapas_dias"]["total"]):
            dias[date.fromordinal(base + (inicio + k) % 365).month - 1] += 1
        for m in range(12):
            if dias[m] >= 15 and etiquetas[m] == "sin_cultivo":
                etiquetas[m] = s["cultivo"]
    return etiquetas


def orden_meses(etiquetas: list[str], primer_cultivo: str) -> list[int]:
    """Los 12 meses empezando donde empieza el primer cultivo de la rotación."""
    ini = next((m for m in range(12) if etiquetas[m] == primer_cultivo
                and etiquetas[m - 1] != primer_cultivo), 0)
    return [(ini + i) % 12 + 1 for i in range(12)]


def tramos(etiquetas: list[str], orden: list[int]) -> list[dict]:
    """Rachas contiguas de meses con el mismo cultivo (o sin_cultivo), en `orden`."""
    salida: list[dict] = []
    for m in orden:
        if salida and salida[-1]["cultivo"] == etiquetas[m - 1]:
            salida[-1]["mesHasta"] = m
        else:
            salida.append({"cultivo": etiquetas[m - 1], "mesDesde": m, "mesHasta": m})
    return salida


def fraccion_helada(power: list[dict]) -> dict[int, float]:
    """Por mes 1-12: fracción de años calendario con al menos un día de T2M_MIN <= 0 °C."""
    anios = {f["fecha"].year for f in power}
    con = {m: {f["fecha"].year for f in power
               if f["fecha"].month == m and f["T2M_MIN"] is not None and f["T2M_MIN"] <= 0}
           for m in range(1, 13)}
    return {m: len(con[m]) / len(anios) for m in con}


def posiciones(items: dict[str, tuple[int, float]]) -> dict[str, int]:
    """items: letra -> (puntaje, falta de agua en año seco). Menor puntaje, luego menor falta, luego letra."""
    orden = sorted(items, key=lambda k: (items[k][0], items[k][1], k))
    return {k: i + 1 for i, k in enumerate(orden)}


def puntaje(agua_seco: str, suelo: str, helada: str) -> int:
    return 2 * NIVELES.index(agua_seco) + NIVELES.index(suelo) + NIVELES.index(helada)


def clave_peor(posicion: int, agua_seco: str, helada: str, suelo: str, prefijo: str) -> str:
    if posicion == 1:
        return f"{prefijo}.mejor"
    niveles = [("agua", agua_seco), ("helada", helada), ("suelo", suelo)]
    nombre, nivel = max(niveles, key=lambda t: NIVELES.index(t[1]))  # max devuelve el primero si empatan
    return f"{prefijo}.{nombre}" if nivel != "bajo" else f"{prefijo}.pareja"


def clave_beneficio(cultivos_rotacion: set[str], meses_sin_cultivo: int) -> str:
    if cultivos_rotacion & {"haba", "arveja"}:
        return "est.ben.leguminosa"
    return "est.ben.cubierto" if meses_sin_cultivo <= 1 else "est.ben.simple"


def simular_rotacion(filas: list[dict], rot: dict, cultivos: dict, zona: dict) -> list[dict]:
    """Una corrida continua con todas las siembras de la rotación que caben completas en la serie."""
    ini, fin = filas[0]["fecha"], filas[-1]["fecha"]
    siembras = []
    for anio in range(ini.year, fin.year + 1):
        for s in rot["siembras"]:
            c, f = cultivos[s["cultivo"]], date(anio, s["mes"], s["dia"])
            if ini <= f and f + timedelta(days=c["etapas_dias"]["total"] - 1) <= fin:
                siembras.append({"cultivo": c, "siembra": f})
    return simular(filas, siembras, zona["lat"], zona["altitud_m"])


def estadisticas(res: list[dict], n_ciclos: int, tipos: dict[int, str]) -> tuple[dict, dict]:
    """(por año agrícola completo y clasificado: {falta, etc}, falta mensual {(año, mes): mm})."""
    anual: dict[int, dict] = {}
    cuenta: dict[int, int] = {}
    for c in falta_por_campania(res):
        a = c["anio_agricola"]
        t = anual.setdefault(a, {"falta": 0.0, "etc": 0.0})
        t["falta"] += c["falta_mm"]
        t["etc"] += c["etc_mm"]
        cuenta[a] = cuenta.get(a, 0) + 1
    anual = {a: v for a, v in anual.items() if cuenta[a] == n_ciclos and a in tipos}
    mensual: dict[tuple[int, int], float] = {}
    for d in res:
        if d["siembra"] is not None and anio_agricola(d["siembra"]) in anual:
            k = (anio_agricola(d["siembra"]), d["fecha"].month)
            mensual[k] = mensual.get(k, 0.0) + d["falta"]
    return anual, mensual


def agua_por_tipo(anual: dict, tipos: dict[int, str]) -> dict:
    salida = {}
    for tipo in TIPOS:
        anios = [a for a in anual if tipos[a] == tipo]
        if anios:
            falta = sum(anual[a]["falta"] for a in anios)
            salida[tipo] = {"nivel": nivel_agua(falta, sum(anual[a]["etc"] for a in anios)),
                            "faltaAguaMm": a_decena(falta / len(anios))}
    return salida


def evaluar(rot: dict, filas: list[dict], tipos: dict[int, str], frac: dict[int, float],
            cultivos: dict, zona: dict) -> dict:
    """Todo lo de una rotación, sin la posición ni los textos que dependen de las otras."""
    res = simular_rotacion(filas, rot, cultivos, zona)
    anual, mensual = estadisticas(res, len(rot["siembras"]), tipos)
    etiquetas = meses_con_cultivo(rot["siembras"], cultivos)
    orden = orden_meses(etiquetas, rot["siembras"][0]["cultivo"])
    con_cultivo = [m for m in orden if etiquetas[m - 1] != "sin_cultivo"]
    sin = len(orden) - len(con_cultivo)
    secos = [a for a in anual if tipos[a] == "seco"]
    faltas_seco = [m for m in con_cultivo
                   if sum(mensual.get((a, m), 0.0) for a in secos) / len(secos) >= 20]
    maxima = max(frac[m] for m in con_cultivo)
    return {"rot": rot, "tramos": tramos(etiquetas, orden), "agua": agua_por_tipo(anual, tipos),
            "helada_mes": [m for m in con_cultivo if frac[m] >= 0.20], "falta_seco_mes": faltas_seco,
            "helada": nivel_helada(maxima), "sin": sin, "suelo": nivel_suelo(sin),
            "cultivos": {s["cultivo"] for s in rot["siembras"]}}


def generar(zona_id: str) -> dict:
    zona, cultivos = leer_zonas()[zona_id], leer_cultivos()
    rotaciones = json.loads((BASE / "rotaciones.json").read_text(encoding="utf-8"))["rotaciones"]
    filas = leer_serie(zona_id)
    tipos = clasificar_anios(filas)
    frac = fraccion_helada(leer_power(zona_id))  # sin corregir por altitud: ver README
    ev = {r["letra"]: evaluar(r, filas, tipos, frac, cultivos, zona) for r in rotaciones}
    pos = posiciones({k: (puntaje(e["agua"]["seco"]["nivel"], e["suelo"], e["helada"]),
                          e["agua"]["seco"]["faltaAguaMm"]) for k, e in ev.items()})
    return {"zona": zona["nombre"], "ultimoDato": filas[-1]["fecha"].isoformat(),
            "esDatoDeEjemplo": False, "prioridades": ["agua", "suelo"],
            "estrategias": [estrategia(e, pos[k]) for k, e in ev.items()]}


def estrategia(e: dict, posicion: int) -> dict:
    r, seco = e["rot"], e["agua"]["seco"]["nivel"]
    return {
        "id": r["id"], "letra": r["letra"], "esActual": r["esActual"], "posicion": posicion,
        "cultivos": e["tramos"],
        "riesgosMes": {"helada": e["helada_mes"], "faltaAguaSeco": e["falta_seco_mes"]},
        "agua": e["agua"],
        "helada": {"nivel": e["helada"], "notaClave": f"est.fr.{e['helada']}"},
        "suelo": {"nivel": e["suelo"], "mesesSinCultivo": e["sin"]},
        "evidencia": [
            {"textoClave": "ev.agua", "valor": e["agua"]["seco"]["faltaAguaMm"], "fuentes": ["POWER"],
             "fuenteDetalleClave": "est.src.balance"},
            {"textoClave": "ev.suelo", "valor": e["sin"], "fuentes": [],
             "fuenteDetalleClave": "est.src.calendario"}],
        "textos": {"veredicto": clave_peor(posicion, seco, e["helada"], e["suelo"], "est.v"),
                   "porQue": clave_peor(posicion, seco, e["helada"], e["suelo"], "est.pq"),
                   "beneficio": clave_beneficio(e["cultivos"], e["sin"]),
                   "noSabemos": "est.ns.general", "tecnico": "est.tec.general"},
        "sinDatoClave": "est.nd.suelo"}


def serializar(datos: dict) -> str:
    return json.dumps(datos, ensure_ascii=False, indent=2) + "\n"


if __name__ == "__main__":
    SALIDA.mkdir(parents=True, exist_ok=True)
    for zona_id in leer_zonas():
        (SALIDA / f"estrategias_{zona_id}.json").write_text(serializar(generar(zona_id)), encoding="utf-8")

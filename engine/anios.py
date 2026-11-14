"""Clasifica años agrícolas (1-jul a 30-jun) como seco, normal o lluvioso.

Método: terciles de la lluvia total (PRECTOTCORR) del año agrícola. Límite: solo mira
cuánta lluvia cae en el año, no cuándo llueve ni la temperatura.
"""
from datetime import date


def anio_agricola(fecha: date) -> int:
    return fecha.year if fecha.month >= 7 else fecha.year - 1


def lluvia_por_anio(filas) -> dict[int, float]:
    """Lluvia (mm) por año agrícola; solo años con todos sus días y sin dato faltante."""
    dias: dict[int, int] = {}
    lluvia: dict[int, float] = {}
    malos: set[int] = set()
    for f in filas:
        a = anio_agricola(f["fecha"])
        dias[a] = dias.get(a, 0) + 1
        if f["PRECTOTCORR"] is None:
            malos.add(a)
        else:
            lluvia[a] = lluvia.get(a, 0.0) + f["PRECTOTCORR"]
    return {a: lluvia[a] for a in sorted(dias)
            if a not in malos and dias[a] == (date(a + 1, 7, 1) - date(a, 7, 1)).days}


def clasificar_anios(filas) -> dict[int, str]:
    lluvia = lluvia_por_anio(filas)
    if len(lluvia) < 3:
        raise ValueError("se necesitan al menos 3 años agrícolas completos")
    orden = sorted(lluvia, key=lambda a: (lluvia[a], a))
    k = len(orden) // 3
    return {a: "seco" if i < k else "lluvioso" if i >= len(orden) - k else "normal"
            for i, a in enumerate(orden)}


if __name__ == "__main__":
    import csv
    import sys

    with open(f"data/power_{sys.argv[1]}.csv", newline="") as fh:
        filas = [{"fecha": date.fromisoformat(r["fecha"]),
                  "PRECTOTCORR": float(r["PRECTOTCORR"]) if r["PRECTOTCORR"] else None}
                 for r in csv.DictReader(fh)]
    tipos = clasificar_anios(filas)
    for a, mm in lluvia_por_anio(filas).items():
        print(a, f"{mm:.1f}", tipos[a])

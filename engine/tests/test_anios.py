import csv
from collections import Counter
from datetime import date, timedelta
from pathlib import Path

import pytest

from anios import anio_agricola, clasificar_anios, lluvia_por_anio


def serie(lluvias: dict[int, float], vacios=(), saltar=()):
    """Un año agrícola por clave: todos los días con 0 salvo el 1-jul con la lluvia total."""
    filas = []
    for a, mm in lluvias.items():
        d, fin = date(a, 7, 1), date(a + 1, 7, 1)
        while d < fin:
            if d not in saltar:
                p = mm if d.day == 1 and d.month == 7 else 0.0
                filas.append({"fecha": d, "PRECTOTCORR": None if d in vacios else p})
            d += timedelta(days=1)
    return filas


def test_anio_agricola_bordes():
    assert anio_agricola(date(2002, 6, 30)) == 2001
    assert anio_agricola(date(2002, 7, 1)) == 2002
    assert anio_agricola(date(2001, 12, 31)) == 2001
    assert anio_agricola(date(2002, 1, 1)) == 2001


def test_seis_anios():
    r = clasificar_anios(serie({2001: 500, 2002: 100, 2003: 900, 2004: 300, 2005: 700, 2006: 200}))
    assert r == {2002: "seco", 2006: "seco", 2004: "normal", 2001: "normal",
                 2005: "lluvioso", 2003: "lluvioso"}


def test_sobrantes_van_a_normal():
    r = clasificar_anios(serie({2001: 1, 2002: 2, 2003: 3, 2004: 4, 2005: 5}))
    assert Counter(r.values()) == {"seco": 1, "normal": 3, "lluvioso": 1}


def test_empate_se_desempata_por_anio():
    r = clasificar_anios(serie({2001: 5, 2002: 5, 2003: 5}))
    assert r == {2001: "seco", 2002: "normal", 2003: "lluvioso"}


def test_anio_incompleto_y_con_none_quedan_fuera():
    filas = serie({2001: 1, 2002: 2, 2003: 3, 2004: 4, 2005: 5},
                  vacios={date(2003, 8, 1)}, saltar={date(2004, 9, 1)})
    assert set(lluvia_por_anio(filas)) == {2001, 2002, 2005}


def test_menos_de_3_anios():
    with pytest.raises(ValueError):
        clasificar_anios(serie({2001: 1, 2002: 2}))


def test_la_maica_real():
    ruta = Path(__file__).parent.parent / "data" / "power_la_maica.csv"
    with open(ruta, newline="") as fh:
        filas = [{"fecha": date.fromisoformat(r["fecha"]),
                  "PRECTOTCORR": float(r["PRECTOTCORR"]) if r["PRECTOTCORR"] else None}
                 for r in csv.DictReader(fh)]
    r = clasificar_anios(filas)
    assert sorted(r) == list(range(2001, 2025))
    assert Counter(r.values()) == {"seco": 8, "normal": 8, "lluvioso": 8}

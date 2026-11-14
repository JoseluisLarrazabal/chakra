"""Valores esperados de los ejemplos numéricos de FAO-56 (leídos de la fuente el 14-nov-2026).

Cap. 3: https://www.fao.org/4/x0490e/x0490e07.htm  Cap. 4: https://www.fao.org/4/x0490e/x0490e08.htm
"""
from pytest import approx

import et0

CAP3 = "https://www.fao.org/4/x0490e/x0490e07.htm"
CAP4 = "https://www.fao.org/4/x0490e/x0490e08.htm"


def test_presion_y_gamma_ejemplo_2():  # Ejemplo 2, 1800 m: P = 81.8 kPa, γ = 0.054 (CAP3)
    assert et0.presion(1800) == approx(81.8, abs=0.05)
    assert et0.gamma(1800) == approx(0.054, abs=0.0005)


def test_es_ejemplo_3():  # Ejemplo 3: e°(24.5)=3.075, e°(15)=1.705, es=2.39 kPa (CAP3)
    assert et0.es_sat(24.5) == approx(3.075, abs=0.001)
    assert et0.es_sat(15) == approx(1.705, abs=0.001)
    assert et0.es_media(24.5, 15) == approx(2.39, abs=0.005)


def test_ea_hr_media_ejemplo_5():  # Ejemplo 5, ec. 19: ea = 1.78 kPa con Tmin 18, Tmax 25, HRmedia 68 (CAP3)
    assert et0.ea_desde_hr_media(25, 18, (82 + 54) / 2) == approx(1.78, abs=0.005)


def test_pendiente_ejemplo_18():  # Ejemplo 18: Δ = 0.122 kPa/°C a 16.9 °C (CAP4)
    assert et0.pendiente(16.9) == approx(0.122, abs=0.0005)


def test_ra_ejemplo_8():  # Ejemplo 8: 3 sep (J=246), 20°S: Ra = 32.2 MJ/m²/día (CAP3)
    assert et0.ra(-20, 246) == approx(32.2, abs=0.1)


def test_ra_ejemplo_10():  # Ejemplo 10: 15 may (J=135), 22.90°S: Ra = 25.1 (CAP3)
    assert et0.ra(-22.90, 135) == approx(25.1, abs=0.1)


def test_rso_rns_rnl_rn_ejemplos_10_a_12():  # Rso 18.8, Rns 11.1, Rnl 3.5, Rn 7.6 (CAP3)
    assert et0.rso(0, 25.1) == approx(18.8, abs=0.05)
    # la fuente trunca: 0.77·14.5 = 11.165, impreso 11.1
    assert et0.rns(14.5) == approx(11.1, abs=0.1)
    assert et0.rnl(25.1, 19.1, 2.1, 14.5, 18.8) == approx(3.5, abs=0.05)
    assert et0.rns(14.5) - 3.5 == approx(7.6, abs=0.1)


def test_ejemplo_18_bruselas():  # Ejemplo 18, Uccle 6-jul, 50.80°N, 100 m (CAP4)
    # El ejemplo calcula ea = 1.409 con la ec. 17 (HRmax y HRmin) y Rs con horas de sol: se pasan tal cual.
    assert et0.presion(100) == approx(100.1, abs=0.05)
    assert et0.gamma(100) == approx(0.0666, abs=0.0002)
    assert et0.ra(50.80, 187) == approx(41.09, abs=0.1)
    assert et0.rso(100, 41.09) == approx(30.90, abs=0.05)
    assert et0.rn(22.07, 21.5, 12.3, 1.409, 50.80, 100, 187) == approx(13.28, abs=0.05)
    assert et0.et0(21.5, 12.3, 1.409, 2.078, 22.07, 50.80, 100, 187) == approx(3.9, abs=0.1)

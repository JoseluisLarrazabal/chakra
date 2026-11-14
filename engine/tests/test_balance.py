"""Ejemplos de FAO-56 (leídos de la fuente el 14-nov-2026) y pruebas con datos reales de La Maica."""
from datetime import date, timedelta

import pytest
from pytest import approx

import balance
from datos import leer_cultivos, leer_power, leer_zonas

CAP6 = "https://www.fao.org/4/x0490e/x0490e0b.htm"
CAP8 = "https://www.fao.org/4/x0490e/x0490e0e.htm"
TABLA19 = "https://www.fao.org/4/x0490e/x0490e0c.htm"


def test_kc_ejemplo_28_frijol():  # Ejemplo 28 (CAP6): días 20, 40, 70, 95 -> 0.15, 0.77, 1.19, 0.56
    frijol = {"etapas_dias": {"inicial": 25, "desarrollo": 25, "media": 30, "final": 20, "total": 100},
              "kc": {"inicial": 0.15, "media": 1.19, "final": 0.35}}
    esperado = {20: 0.15, 40: 0.77, 70: 1.19, 95: 0.56}
    for dia, kc in esperado.items():
        assert balance.kc_del_dia(frijol, dia) == approx(kc, abs=0.005)
    assert balance.kc_del_dia(frijol, 100) == approx(0.35)
    assert balance.kc_del_dia(frijol, 0) is None
    assert balance.kc_del_dia(frijol, 101) is None


def test_adt_y_raw_ejemplo_36():  # Ejemplo 36 (CAP8): maíz Zr 1.2 m, p 0.55; limo 170 mm/m -> ADT 204, RAW 112
    maiz = {"raiz_m": {"min": 1.2, "max": 1.2}}
    assert balance.adt(maiz, 170) == approx(204)
    assert 0.55 * balance.adt(maiz, 170) == approx(112, abs=0.5)
    cebolla = {"raiz_m": {"min": 0.4, "max": 0.4}}  # arena franca 90 mm/m -> ADT 36, RAW 11
    assert balance.adt(cebolla, 90) == approx(36)
    assert 0.30 * balance.adt(cebolla, 90) == approx(11, abs=0.5)


def test_adt_por_defecto_es_loam_tabla_19():  # Loam: θFC-θWP 0.13-0.18 (TABLA19) -> 155 mm/m
    assert balance.ADT_FRANCO_MM_POR_M == 155


def test_ks_ejemplo_37_tomate():  # Ejemplo 37 (CAP8): ADT 160, p 0.40, Dr inicial 55, ETc 6 mm/día, 10 días
    esperado = [(1.00, 61.0), (1.00, 67.0), (0.97, 72.8), (0.91, 78.3), (0.85, 83.4),
                (0.80, 88.2), (0.75, 92.6), (0.70, 96.9), (0.66, 100.8), (0.62, 104.5)]
    dr = 55.0
    for k_esperado, dr_esperado in esperado:
        k = balance.ks(dr, 160, 0.40)
        assert k == approx(k_esperado, abs=0.006)
        dr += k * 6.0
        assert dr == approx(dr_esperado, abs=0.3)  # la tabla redondea en cada paso


def test_ks_limites():
    assert balance.ks(0, 100, 0.5) == 1
    assert balance.ks(100, 100, 0.5) == 0


@pytest.fixture(scope="module")
def maica():
    zona, maiz = leer_zonas()["la_maica"], leer_cultivos()["maiz"]
    filas = leer_power("la_maica")
    siembras = [{"cultivo": maiz, "siembra": date(a, 11, 15)} for a in range(2001, 2025)]
    res = balance.simular(filas, siembras, zona["lat"], zona["altitud_m"])
    return maiz, filas, res


def test_humo_maica_maiz_24_campanias(maica):
    maiz, filas, res = maica
    assert len(res) == len(filas)
    camp = balance.falta_por_campania(res)
    assert len(camp) == 24
    assert [c["anio_agricola"] for c in camp] == list(range(2001, 2025))
    assert all(c["falta_mm"] >= 0 and c["etc_mm"] >= c["falta_mm"] for c in camp)
    assert all(0 <= d["et0"] <= 15 for d in res)
    assert all(0 <= d["agotamiento"] <= balance.adt(maiz) for d in res)
    assert {d["cultivo"] for d in res} == {"maiz", None}


def test_solapamiento():
    maiz = leer_cultivos()["maiz"]
    filas = leer_power("la_maica")
    siembras = [{"cultivo": maiz, "siembra": date(2001, 11, 15)},
                {"cultivo": maiz, "siembra": date(2001, 11, 15) + timedelta(days=100)}]
    with pytest.raises(ValueError, match="solapan"):
        balance.simular(filas, siembras, -17.42, 2554)


def test_dato_faltante():
    maiz = leer_cultivos()["maiz"]
    filas = leer_power("la_maica")[:300]
    filas[10] = {**filas[10], "RH2M": None}
    with pytest.raises(ValueError, match=str(filas[10]["fecha"])):
        balance.simular(filas, [{"cultivo": maiz, "siembra": date(2001, 2, 1)}], -17.42, 2554)


def test_cambio_de_cultivo_conserva_fraccion_agotada():
    cultivos = leer_cultivos()
    maiz, papa = cultivos["maiz"], cultivos["papa"]
    filas = [{**f, "PRECTOTCORR": 0.0} for f in leer_power("la_maica")[:600]]
    s1 = filas[0]["fecha"] + timedelta(days=100)
    s2 = s1 + timedelta(days=maiz["etapas_dias"]["total"])  # papa empieza justo al terminar el maíz
    siembras = [{"cultivo": maiz, "siembra": s1}, {"cultivo": papa, "siembra": s2}]
    res = balance.simular(filas, siembras, -17.42, 2554)
    i = next(n for n, d in enumerate(res) if d["cultivo"] == "papa")
    assert balance.adt(maiz) != balance.adt(papa)
    antes = res[i - 1]["agotamiento"] / balance.adt(maiz)
    despues = res[i]["agotamiento"] / balance.adt(papa)
    assert antes > 0.3 and despues == approx(antes, abs=0.03)  # un día de ETc mueve la fracción poco

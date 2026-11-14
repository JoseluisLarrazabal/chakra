from datetime import date

from pytest import approx

import datos
from anios import clasificar_anios


def test_corregir_temperatura_suma_y_no_muta():
    fila = {"fecha": date(2001, 1, 1), "T2M_MAX": 20.0, "T2M_MIN": 5.0, "T2M": None, "RH2M": 60.0}
    copia = dict(fila)
    suma = datos.GRADIENTE_C_POR_M * (datos.ALTITUD_CELDA_POWER_M - 2554)
    [out] = datos.corregir_temperatura([fila], 2554)
    assert fila == copia
    assert out["T2M_MAX"] == approx(20 + suma) and out["T2M_MIN"] == approx(5 + suma)
    assert out["T2M"] is None and out["RH2M"] == 60.0 and out["fecha"] == fila["fecha"]
    assert suma == approx(3.71, abs=0.01)


def test_limpiar_lluvia_dos_dias_reales():
    filas = datos.leer_power("la_maica")
    esperado = [(date(2020, 6, 4), 704.44), (date(2020, 6, 5), 108.69)]
    assert datos.lluvia_descartada(filas) == esperado
    limpias = datos.limpiar_lluvia(filas)
    assert [f["fecha"] for f, o in zip(limpias, filas) if f["PRECTOTCORR"] != o["PRECTOTCORR"]] == [
        d for d, _ in esperado]
    assert all(f["PRECTOTCORR"] == 0.0 for f in limpias if f["fecha"] in {d for d, _ in esperado})
    assert max(f["PRECTOTCORR"] for f in limpias) <= datos.LLUVIA_MAX_CREIBLE_MM
    assert next(f for f in filas if f["fecha"] == esperado[0][0])["PRECTOTCORR"] == 704.44  # original intacto


def test_leer_serie_zonas_distintas_misma_lluvia():
    a, b = datos.leer_serie("la_maica"), datos.leer_serie("distrito_13")
    assert a[0]["T2M_MIN"] != b[0]["T2M_MIN"]
    assert [f["PRECTOTCORR"] for f in a] == [f["PRECTOTCORR"] for f in b]


def test_anio_2019_ya_no_es_lluvioso():
    assert clasificar_anios(datos.leer_serie("la_maica"))[2019] != "lluvioso"

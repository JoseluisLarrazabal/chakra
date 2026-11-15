from datetime import date, timedelta

import pytest
from pytest import approx

import validacion as v
from datos import leer_zonas


def test_semanas_lunes_medias_y_extremos():
    dias = {date(2026, 1, 1) + timedelta(days=i): float(i) for i in range(40)}  # 1-ene-2026 es jueves
    s = v.semanas(dias, date(2026, 1, 1), date(2026, 2, 9))
    assert list(s)[0] == date(2026, 1, 5) and all(d.weekday() == 0 for d in s)
    assert s[date(2026, 1, 5)] == approx(7.0)  # días 4..10
    assert date(2026, 2, 9) not in s  # su domingo cae fuera
    assert max(s) == date(2026, 2, 2)


def test_semana_sin_referencia_o_con_hueco():
    dias = {date(2026, 1, 5) + timedelta(days=i): 1.0 for i in range(14)}
    del dias[date(2026, 1, 6)]
    for i in range(7):
        del dias[date(2026, 1, 12) + timedelta(days=i)]
    s = v.semanas(dias, date(2026, 1, 5), date(2026, 1, 18))
    assert s == {date(2026, 1, 5): 1.0}


def test_ajustar_escala():
    modelo = [10.0, 14.0, 12.0, 20.0]
    out = v.ajustar(modelo, [0.1, 0.5, 0.2, 0.9])
    assert sum(out) / 4 == approx(sum(modelo) / 4) and v.pstdev(out) == approx(v.pstdev(modelo))
    with pytest.raises(ValueError):
        v.ajustar(modelo, [0.3] * 4)


def test_anomalias_restan_la_media_de_la_semana_del_anio():
    s = {date(2023, 1, 2): 1.0, date(2024, 1, 1): 3.0, date(2023, 3, 6): 5.0}
    a = v.anomalias(s)
    assert a[date(2023, 1, 2)] == -1.0 and a[date(2024, 1, 1)] == 1.0 and a[date(2023, 3, 6)] == 0.0


def test_fuente_smap_con_tmp_path(tmp_path):
    assert v.fuente_referencia("la_maica", tmp_path)[0] == "GWETROOT"
    (tmp_path / "smap_la_maica.csv").write_text("fecha,valor\n2025-01-01,0.31\n", encoding="utf-8")
    assert v.fuente_referencia("la_maica", tmp_path) == ("SMAP", {date(2025, 1, 1): 0.31})


def test_humedad_modelo():
    assert v.humedad_modelo(0, 100) == approx(25.0)
    assert v.humedad_modelo(100, 100) == approx(9.5)


@pytest.mark.parametrize("zona_id", list(leer_zonas()))
def test_forma_y_archivos_al_dia(zona_id):
    d = v.generar(zona_id)
    assert set(d) == {"zona", "ultimoDato", "esDatoDeEjemplo", "fuenteValidacion", "periodo", "serie"}
    assert d["fuenteValidacion"] in {"GWETROOT", "SMAP"} and set(d["periodo"]) == {"desde", "hasta"}
    assert d["periodo"]["desde"] == d["serie"][0]["fecha"] and d["periodo"]["hasta"] == d["serie"][-1]["fecha"]
    assert all(set(x) == {"fecha", "modelo", "satelite"} for x in d["serie"])
    ruta = v.SALIDA / f"confianza_{zona_id}.json"
    assert ruta.read_text(encoding="utf-8") == v.serializar(d)

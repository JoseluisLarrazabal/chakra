from datetime import date, timedelta

import pytest

import chakras as c
from datos import leer_cultivos, leer_zonas


def filas(n, cambios=None):
    base = {"T2M_MAX": 20.0, "T2M_MIN": 5.0, "RH2M": 60.0, "WS2M": 2.0,
            "ALLSKY_SFC_SW_DWN": 20.0, "PRECTOTCORR": 0.0}
    return [{"fecha": date(2026, 1, 1) + timedelta(days=i), **base, **(cambios or {}).get(i, {})} for i in range(n)]


def test_nivel_agua_bordes():
    assert c.nivel_agua(30.1, 1, 30) == "alto"
    assert c.nivel_agua(30, 1, 30) == "medio"
    assert c.nivel_agua(23.1, 1, 30) == "medio"   # 23.1 + 7 > 30
    assert c.nivel_agua(23, 1, 30) == "bajo"      # 23 + 7 = 30, no supera


def test_etapa_por_dia():
    maiz = leer_cultivos()["maiz"]  # 30/50/60/40
    assert [c.etapa(maiz, d) for d in (1, 30, 31, 80, 81, 140, 141, 180)] == [
        "chk.etapa.siembra", "chk.etapa.siembra", "chk.etapa.brote", "chk.etapa.brote",
        "chk.etapa.flor", "chk.etapa.flor", "chk.etapa.madura", "chk.etapa.madura"]


def test_reciente_rellena_radiacion_y_corta_vacios_finales():
    nulos = {k: None for k in c.OBLIGATORIAS}
    f = filas(6, {1: {"ALLSKY_SFC_SW_DWN": 17.0}, 2: {"ALLSKY_SFC_SW_DWN": None},
                  3: {"ALLSKY_SFC_SW_DWN": None}, 4: nulos, 5: nulos})
    out = c.preparar_reciente(f)
    assert [x["ALLSKY_SFC_SW_DWN"] for x in out] == [20.0, 17.0, 17.0, 17.0]
    assert f[2]["ALLSKY_SFC_SW_DWN"] is None  # no muta


def test_reciente_hueco_intermedio():
    f = filas(5, {2: {"RH2M": None}})
    with pytest.raises(ValueError, match="2026-01-03"):
        c.preparar_reciente(f)


def test_balance_permite_ciclo_en_curso():
    import balance
    maiz = leer_cultivos()["maiz"]
    f = filas(20)
    with pytest.raises(ValueError):
        balance.simular(f, [{"cultivo": maiz, "siembra": f[0]["fecha"]}], -17.4, 2554)
    assert len(balance.simular(f, [{"cultivo": maiz, "siembra": f[0]["fecha"]}], -17.4, 2554,
                               permitir_incompletos=True)) == 20


@pytest.mark.parametrize("zona_id", list(leer_zonas()))
def test_forma_del_json(zona_id):
    d = c.generar(zona_id)
    assert set(d) == {"zona", "ultimoDato", "esDatoDeEjemplo", "filas", "columnas", "chakras"}
    assert len(d["chakras"]) == 12 and [x["numero"] for x in d["chakras"]] == list(range(1, 13))
    obligatorias = {"id", "numero", "fila", "columna", "cultivo", "etapaClave", "nivel", "motivo",
                    "accionClave", "porQueClave", "fuentes"}
    for x in d["chakras"]:
        assert obligatorias <= set(x) <= obligatorias | {"valor"}
        assert {x["etapaClave"], x["accionClave"], x["porQueClave"]} <= set(c.CLAVES_I18N)
        assert x["motivo"] in ("agua", "suelo")
    assert any(x["nivel"] == "sin_dato" for x in d["chakras"])


@pytest.mark.parametrize("zona_id", list(leer_zonas()))
def test_archivos_commiteados_estan_al_dia(zona_id):
    ruta = c.SALIDA / f"chakras_{zona_id}.json"
    assert ruta.read_text(encoding="utf-8") == c.serializar(c.generar(zona_id))


def test_cultivo_desconocido_lanza_con_el_id():
    ch = {"id": "c7", "fila": 0, "columna": 0, "cultivo": "maiz_", "siembra": None}
    with pytest.raises(ValueError, match="c7"):
        c.estado(ch, filas(3), leer_zonas()["la_maica"], leer_cultivos())


def test_sin_datos_recientes():
    nulos = {k: None for k in c.OBLIGATORIAS}
    with pytest.raises(ValueError, match="--descargar"):
        c.preparar_reciente(filas(2, {0: nulos, 1: nulos}))

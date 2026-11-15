import json

import pytest

import comparador as c
from datos import leer_cultivos, leer_zonas

ROTACIONES = json.loads((c.BASE / "rotaciones.json").read_text(encoding="utf-8"))["rotaciones"]


def tramos_de(letra):
    rot = next(r for r in ROTACIONES if r["letra"] == letra)
    et = c.meses_con_cultivo(rot["siembras"], leer_cultivos())
    return et, c.tramos(et, c.orden_meses(et, rot["siembras"][0]["cultivo"]))


def test_meses_y_tramos_a():
    et, t = tramos_de("A")
    assert t == [{"cultivo": "maiz", "mesDesde": 11, "mesHasta": 4},
                 {"cultivo": "sin_cultivo", "mesDesde": 5, "mesHasta": 10}]
    assert et.count("sin_cultivo") == 6


def test_meses_y_tramos_b_y_c():
    et, t = tramos_de("B")  # maíz 15-nov (180 d), haba 20-may (100 d: 12 días de mayo no alcanzan)
    assert [(x["cultivo"], x["mesDesde"], x["mesHasta"]) for x in t] == [
        ("maiz", 11, 4), ("sin_cultivo", 5, 5), ("haba", 6, 8), ("sin_cultivo", 9, 10)]
    et, t = tramos_de("C")
    assert [(x["cultivo"], x["mesDesde"], x["mesHasta"]) for x in t] == [
        ("papa", 11, 3), ("sin_cultivo", 4, 6), ("arveja", 7, 9), ("sin_cultivo", 10, 10)]
    assert et.count("sin_cultivo") == 4


def test_niveles_en_los_bordes():
    assert [c.nivel_agua(f, 100) for f in (19.9, 20, 40, 40.1)] == ["bajo", "medio", "medio", "alto"]
    assert [c.nivel_suelo(n) for n in (0, 1, 2, 3, 4, 6)] == ["bajo", "bajo", "medio", "medio", "alto", "alto"]
    assert [c.nivel_helada(f) for f in (0.0, 0.099, 0.10, 0.50, 0.51)] == [
        "bajo", "bajo", "medio", "medio", "alto"]


def test_a_decena():
    assert [c.a_decena(x) for x in (4.9, 5, 14.9, 15, 119.4)] == [0, 10, 10, 20, 120]


def test_posiciones_orden_y_desempates():
    assert c.puntaje("alto", "bajo", "medio") == 5
    assert c.posiciones({"A": (5, 100), "B": (3, 900), "C": (4, 1)}) == {"B": 1, "C": 2, "A": 3}
    assert c.posiciones({"A": (4, 200), "B": (4, 100), "C": (4, 100)}) == {"B": 1, "C": 2, "A": 3}


def test_claves_de_texto():
    assert c.clave_peor(1, "alto", "alto", "alto", "est.v") == "est.v.mejor"
    assert c.clave_peor(2, "medio", "alto", "alto", "est.pq") == "est.pq.helada"
    assert c.clave_peor(2, "alto", "alto", "alto", "est.v") == "est.v.agua"
    assert c.clave_peor(3, "bajo", "bajo", "bajo", "est.v") == "est.v.pareja"
    assert c.clave_beneficio({"maiz", "haba"}, 9) == "est.ben.leguminosa"
    assert c.clave_beneficio({"maiz"}, 1) == "est.ben.cubierto"
    assert c.clave_beneficio({"maiz"}, 2) == "est.ben.simple"


@pytest.mark.parametrize("zona_id", list(leer_zonas()))
def test_forma_del_json(zona_id):
    d = c.generar(zona_id)
    assert set(d) == {"zona", "ultimoDato", "esDatoDeEjemplo", "prioridades", "estrategias"}
    assert d["esDatoDeEjemplo"] is False and d["prioridades"] == ["agua", "suelo"]
    assert sorted(e["posicion"] for e in d["estrategias"]) == [1, 2, 3]
    claves = {"id", "letra", "esActual", "posicion", "cultivos", "riesgosMes", "agua", "helada",
              "suelo", "evidencia", "textos", "sinDatoClave"}
    emitidas = set()
    for e in d["estrategias"]:
        assert set(e) == claves and set(e["agua"]) == {"seco", "normal", "lluvioso"}
        assert set(e["riesgosMes"]) == {"helada", "faltaAguaSeco"}
        assert set(e["textos"]) == {"veredicto", "porQue", "beneficio", "noSabemos", "tecnico"}
        emitidas |= set(e["textos"].values()) | {e["sinDatoClave"], e["helada"]["notaClave"]}
        for ev in e["evidencia"]:
            emitidas |= {ev["textoClave"], ev["fuenteDetalleClave"]}
    assert emitidas <= set(c.CLAVES_I18N)


@pytest.mark.parametrize("zona_id", list(leer_zonas()))
def test_archivos_commiteados_estan_al_dia(zona_id):
    ruta = c.SALIDA / f"estrategias_{zona_id}.json"
    assert ruta.read_text(encoding="utf-8") == c.serializar(c.generar(zona_id))

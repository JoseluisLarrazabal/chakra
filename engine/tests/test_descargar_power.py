from descargar_power import VARIABLES, construir_url, filas_desde_respuesta

RESP = {
    "header": {"fill_value": -999.0},
    "properties": {"parameter": {
        "T2M": {"20010103": 3.5, "20010101": -999, "20010102": -999.0},
        "RH2M": {"20010102": 40.1, "20010101": 50.0},
    }},
}


def test_fill_value_vacio():
    filas = filas_desde_respuesta(RESP)
    assert filas[0][VARIABLES.index("T2M") + 1] == ""
    assert filas[1][VARIABLES.index("T2M") + 1] == ""


def test_fechas_iso_ordenadas():
    assert [f[0] for f in filas_desde_respuesta(RESP)] == ["2001-01-01", "2001-01-02", "2001-01-03"]


def test_orden_columnas_y_ausentes():
    filas = filas_desde_respuesta(RESP)
    assert all(len(f) == 1 + len(VARIABLES) for f in filas)
    assert filas[1][VARIABLES.index("T2M") + 1:VARIABLES.index("T2M") + 2] == [""]
    assert filas[1][VARIABLES.index("RH2M") + 1] == "40.1"
    assert filas[2][VARIABLES.index("RH2M") + 1] == ""  # ausente
    assert filas[2][VARIABLES.index("T2M") + 1] == "3.5"


def test_construir_url():
    u = construir_url(-17.4, -66.2, "20010101", "20251231")
    assert "community=AG" in u and "start=20010101" in u and "end=20251231" in u
    assert all(v in u for v in VARIABLES)

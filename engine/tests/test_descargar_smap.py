import pytest

import descargar_smap as s

ZONAS = [{"id": "a", "lat": -17.4, "lon": -66.2}, {"id": "b", "lat": -17.3, "lon": -66.1}]


def test_cuerpo_tarea():
    c = s.cuerpo_tarea(ZONAS)
    p = c["params"]
    assert c["task_type"] == "point"
    assert p["dates"] == [{"startDate": "06-27-2022", "endDate": "07-06-2025"}]
    assert p["layers"] == [{"product": "SPL3SMP_E.006", "layer": s.CAPA}]
    assert p["coordinates"][1] == {"id": "b", "latitude": -17.3, "longitude": -66.1}


# Muestra escrita a mano (no es una respuesta real de AppEEARS): columnas supuestas ID, Date y la capa.
MUESTRA = f"""ID,Latitude,Longitude,Date,SPL3SMP_E_006_{s.CAPA},SPL3SMP_E_006_{s.CAPA}_error
a,-17.4,-66.2,2022-06-27,0.21,0.04
a,-17.4,-66.2,2022-06-28,-9999,-9999
b,-17.3,-66.1,2022-06-27,0.18,0.04
b,-17.3,-66.1,2022-06-28,,
"""


def test_filas_por_zona_descarta_relleno_y_vacios():
    assert s.filas_por_zona(MUESTRA) == {"a": [("2022-06-27", 0.21)], "b": [("2022-06-27", 0.18)]}


def test_fila_truncada_se_trata_como_vacia():
    csv_corto = f"ID,Date,{s.CAPA}\na,2022-06-27,0.2\na,2022-06-28"
    assert s.filas_por_zona(csv_corto) == {"a": [("2022-06-27", 0.2)]}


def test_zonas_sin_datos():
    assert s.zonas_sin_datos({"a": [("2022-06-27", 0.2)], "b": []}, ["a", "b", "c"]) == ["b", "c"]


def test_csv_sin_la_capa():
    with pytest.raises(ValueError):
        s.filas_por_zona("ID,Date,otra\na,2022-06-27,1\n")


def test_escribir(tmp_path):
    s.escribir({"a": [("2022-06-28", 0.3), ("2022-06-27", 0.2)]}, tmp_path)
    assert (tmp_path / "smap_a.csv").read_text() == "fecha,valor\n2022-06-27,0.2\n2022-06-28,0.3\n"


def test_sin_netrc(tmp_path):
    falso = tmp_path / "netrc"
    falso.write_text("machine otro.host login u password p\n")
    with pytest.raises(SystemExit) as e:
        s.credenciales(falso)
    assert "netrc" in str(e.value)
    with pytest.raises(SystemExit):
        s.credenciales(tmp_path / "no_existe")


def test_con_netrc(tmp_path):
    f = tmp_path / "netrc"
    f.write_text("machine urs.earthdata.nasa.gov login u password p\n")
    f.chmod(0o600)
    assert s.credenciales(f) == ("u", "p")

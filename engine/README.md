# Motor: descarga de NASA POWER

`descargar_power.py` baja los datos diarios de NASA POWER (API temporal diaria, comunidad AG)
del 2001-01-01 al 2025-12-31 para las zonas de `zonas.json` y deja un CSV por zona en
`data/power_<id>.csv`. El motor usa esos CSV como datos históricos precalculados.

No necesita cuenta ni dependencias: solo Python 3 con biblioteca estándar.

## Uso

Desde `engine/`:

```
python descargar_power.py
```

## Variables

| Variable | Unidad |
|---|---|
| T2M_MAX | °C |
| T2M_MIN | °C |
| T2M | °C |
| RH2M | % |
| WS2M | m/s |
| ALLSKY_SFC_SW_DWN | MJ/m²/día |
| PRECTOTCORR | mm/día |
| GWETROOT | fracción 0–1 |

Un valor vacío significa dato faltante (-999 en POWER).

Las 3 zonas caen en la misma celda de POWER (elevación 3126.04 m), así que sus series son idénticas.

Documentación de la API: https://power.larc.nasa.gov/docs/services/api/temporal/daily/

## Pruebas

```
python -m pip install pytest
pytest
```

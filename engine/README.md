# Motor: datos NASA POWER, ET0 y balance de agua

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

## Motor: ET0 y balance

Solo biblioteca estándar. `datos.py` lee los CSV, `et0.py` calcula la ET0 diaria y `balance.py`
simula el agua en la zona de raíces. Desde `engine/`:

```
python balance.py la_maica maiz        # falta de agua por año agrícola (mes de siembra de cultivos.json)
python balance.py la_maica haba 3      # si el cultivo no tiene mes, se pasa como tercer argumento
```

Ecuaciones (FAO-56, Allen et al. 1998; cada prueba cita su ejemplo y su URL):

| Qué | Ecuación | Capítulo |
|---|---|---|
| ET0 Penman-Monteith diaria, G = 0 | 6 | 4 |
| Presión, constante psicrométrica | 7, 8 | 3 |
| es, pendiente Δ, ea con HR media | 11, 12, 13, 19 | 3 |
| Ra, Rso, Rns, Rnl, Rn | 21-25, 37, 38, 39, 40 | 3 |
| Curva de Kc de cuatro tramos | 65, 66 | 6 |
| ADT (82), RAW (83), Ks (84), balance Dr (85) | 82-85 | 8 |
| Suelo desnudo: Kc = Kc inicial | texto del capítulo 11 | 11 |

Datos de POWER: `ALLSKY_SFC_SW_DWN` se usa como Rs, `WS2M` como u2 y `RH2M` como HR media.

### Límites declarados

- Sin riego: solo lluvia. Escorrentía = 0; lo que pasa de capacidad de campo se pierde.
- Profundidad de raíz constante en todo el ciclo (promedio de mín y máx de `cultivos.json`).
- Agua disponible del suelo por defecto: 155 mm/m (textura franca, punto medio de la tabla 19).
  **Por revisar: textura del suelo no medida.** Se puede pasar `adt_mm_por_m` a `simular`.
- Kc sin ajuste por clima (falta la humedad mínima, que POWER no da; ec. 62 de FAO-56).
- `p` sin ajuste por ETc (ec. de la nota 2 de la tabla 22).
- ea con la ec. 19 (HR media), la menos recomendada por FAO-56: POWER no da HR máxima ni mínima.
- Suelo desnudo: Kc = Kc inicial del cultivo siguiente (tabla 12, del propio `cultivos.json`),
  con ADT y `p` de ese cultivo (o del anterior si no hay siguiente). No se aplica el método del
  capítulo 6 (figs. 29-30, según el intervalo entre lluvias), ni el Kc dual del capítulo 11.
  El Ks evita secar el suelo más allá del punto de marchitez.
- Al cambiar de cultivo cambia la ADT y se conserva la fracción de agua agotada (humedad uniforme).
- Estado inicial: agotamiento 0 el primer día de la serie.
- Sin corrección de temperatura por altitud: las series de POWER son de una celda de 3126 m y
  las zonas están más abajo (otro issue).
- `simular` supone días consecutivos y exige que cada ciclo quede completo dentro de la serie.

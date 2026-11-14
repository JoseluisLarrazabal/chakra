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

Las 3 zonas caen en la misma celda de POWER (elevación 3126.04 m), así que los CSV crudos son idénticos; `leer_serie` les corrige la temperatura por zona (ver «Correcciones a los datos de POWER»).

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
- Temperatura corregida por altitud con el gradiente estándar (ver «Correcciones a los datos de POWER»).
- `simular` supone días consecutivos y exige que cada ciclo quede completo dentro de la serie.

## Correcciones a los datos de POWER

`datos.leer_serie(zona_id)` es la entrada del motor: lee el CSV, limpia la lluvia y corrige la
temperatura. Las funciones no mutan las filas de entrada.

- **Temperatura por altitud** (`corregir_temperatura`): a `T2M_MAX`, `T2M_MIN` y `T2M` se les suma
  0.00649 °C/m × (3126.04 m − altitud de la zona). El gradiente es el de la troposfera estándar,
  `T = 15.04 − 0.00649·h` (NASA Glenn, https://www.grc.nasa.gov/www/k-12/airplane/atmosmet.html).
  La altitud de la celda sale de la API de POWER (`geometry.coordinates[2]` = 3126.04 m). Suma:
  La Maica +3.71 °C, Distrito 9 +3.65 °C, Distrito 13 +1.57 °C.
- **Lluvia no creíble** (`limpiar_lluvia`): `PRECTOTCORR` mayor a 100 mm/día pasa a 0. Son dos días
  de la fuente, en época seca: 2020-06-04 (704.44 mm) y 2020-06-05 (108.69 mm); el siguiente
  máximo en 25 años es 41.08 mm. `lluvia_descartada` los lista.

Límites: en noches de helada el fondo del valle puede enfriarse más de lo que dice el gradiente
(inversión térmica), así que la helada puede salir subestimada. Humedad, viento, radiación y
lluvia no se corrigen: son iguales en las tres zonas.

## Comparador

`python comparador.py` simula, para cada zona, las tres rotaciones de `rotaciones.json` con el
balance 2001-2025 (`leer_serie`) y escribe `web/src/data/estrategias_<zona>.json` con la forma de
`RespuestaEstrategias` (`web/src/types.ts`). El motor manda códigos y números; los textos son
claves i18n (lista completa en `CLAVES_I18N`).

**Todo lo de esta sección son reglas de la herramienta, sin fuente, por revisar con un técnico.**
Las fechas del maíz y la papa (15-nov) salen de la ventana de `cultivos.json`; las del segundo
cultivo (haba 20-may, arveja 1-abr) son un supuesto del equipo.

- **Simulación:** una corrida continua por rotación con todas las siembras que caben completas en
  la serie. Cada ciclo pertenece al año agrícola (julio-junio) de su siembra. Cuentan los años
  agrícolas con todos los ciclos de la rotación completos y clasificados por `clasificar_anios`.
- **Agua** (por tipo de año): `faltaAguaMm` = media de la falta anual (suma de los ciclos),
  redondeada a la decena. `nivel` por (suma de falta)/(suma de ETc): < 0.20 bajo, 0.20-0.40 medio,
  > 0.40 alto.
- **Meses con cultivo:** un mes es del cultivo si este ocupa al menos 15 días de él (año de 365
  días). Los demás son `sin_cultivo`. Los tramos son rachas contiguas, leídas en círculo desde el
  primer cultivo de la rotación.
- **Suelo:** meses sin cultivo; 0-1 bajo, 2-3 medio, 4 o más alto.
- **Helada:** día de helada = `T2M_MIN` ≤ 0 °C (helada meteorológica a 2 m, no el umbral de daño de
  cada cultivo). Fracción de años con al menos un día de helada en cada mes con cultivo;
  `riesgosMes.helada` = meses con fracción ≥ 0.20; nivel con la fracción máxima: < 0.10 bajo,
  0.10-0.50 medio, > 0.50 alto. Se usa la temperatura **sin corregir por altitud** (la de la celda,
  3126 m): el gradiente no vale en noches de helada (el aire frío se acumula en el fondo del valle) y
  con la corrección las zonas bajas darían 0.1 días de helada al año, una falsa tranquilidad. Es una
  estimación prudente y no distingue entre zonas.
- **Falta de agua por mes** (`riesgosMes.faltaAguaSeco`): meses con cultivo cuya falta mensual media
  en los años secos es ≥ 20 mm (solo días dentro de un ciclo; el mes es el calendario).
- **Posición:** puntaje = 2·n(agua en año seco) + n(suelo) + n(helada), con bajo 0, medio 1, alto 2.
  Menor puntaje es mejor; empate: menor falta de agua en año seco, luego la letra. No hay datos de
  ingreso, así que `prioridades` es `["agua", "suelo"]`.
- **Textos:** el veredicto y el porqué son `mejor` en la posición 1; si no, el indicador de nivel más
  alto entre agua (año seco), helada y suelo, o `pareja` si los tres son bajos. El beneficio es
  `leguminosa` con haba o arveja, `cubierto` con 0-1 meses sin cultivo y `simple` en otro caso.

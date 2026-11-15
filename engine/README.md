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
cultivo: la arveja (1-jul, con riego) sale del calendario de la FAO para América Latina (mes, sin día; ver `cultivos.json`) y el haba (20-may) es un supuesto del equipo, sin fuente.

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

## Estado de hoy por chakra

`python chakras.py` escribe `web/src/data/chakras_<zona>.json` (`RespuestaChakras`) con 12 chakras
(3 × 4) de `chakras_demo.json`: **son de demostración, no de un agricultor real; el clima sí es
real**. `python chakras.py --descargar` antes baja POWER del 2026-01-01 a hoy a
`data/power_<zona>_2026.csv` (necesita red); sin la bandera usa los CSV ya bajados.

Reglas de la herramienta, sin fuente, por revisar con un técnico (salvo AFA, FAO-56 ec. 83):

- **Serie reciente** (`leer_serie_reciente`): histórico + 2026, cortada en el último día con
  temperaturas, humedad, viento y lluvia. Un día con solo la radiación faltante toma la del día
  anterior con dato (límite: subestima o sobrestima la ET0 ese día). Cualquier otro hueco: `ValueError`.
  Luego las mismas correcciones que `leer_serie`.
- **Simulación:** una corrida de `simular` desde 2025-07-01 con la única siembra de la chakra, con
  `permitir_incompletos=True` (ciclo en curso). «Hoy» es el último dato. Un ciclo ya terminado o con
  siembra posterior a hoy cuenta como sin cultivo.
- **Etapa:** la de FAO-56 del día del ciclo (inicial `siembra`, desarrollo `brote`, media `flor`,
  final `madura`); sin cultivo, `descanso`.
- **Agua:** AFA = p × ADT. `alto` si el agotamiento de hoy > AFA (`valor` = agotamiento en mm,
  entero); `medio` si agotamiento + 7 × ETc de hoy > AFA; `bajo` en otro caso.
- **Sin cultivo:** `medio` de septiembre a diciembre, `bajo` el resto. Sin fuentes satelitales.
- **Sin dato:** cultivo sin fecha de siembra.

Límites: el motor no sabe si el agricultor ya regó (cuenta solo la lluvia). No emite el motivo
`helada`: haría falta un pronóstico. Los últimos días de POWER vienen vacíos, así que «hoy» va
unos días atrás de la fecha real.

## Validación

`python validacion.py` compara la humedad del suelo del modelo con una referencia y escribe
`web/src/data/confianza_<zona>.json` (`RespuestaConfianza`). Imprime por zona las semanas, la
correlación semanal y la correlación de las anomalías (a cada valor se le resta la media de su
semana del año en el periodo; no va en el JSON). Decisiones del equipo, sin fuente.

- **Referencia:** `GWETROOT` de POWER (fracción de saturación de la zona de raíces, estimada por un
  modelo de la NASA). Si existe `data/smap_<zona>.csv` (`fecha,valor`) se usa ese y la fuente pasa a
  `SMAP`.
- **Modelo:** rotación A (la actual), una corrida continua con `leer_serie`. Humedad volumétrica en
  %: 100 × (θFC − (agotamiento/ADT) × (θFC − θWP)), con θFC = 0.25 (punto medio de «Loam», rango
  0.20-0.30, FAO-56 tabla 19) y θWP = θFC − 0.155 = 0.095 (rango de la tabla 0.07-0.17).
- **Semanas:** bloques lunes a domingo con los 7 días dentro del periodo; valor = media de los días
  con dato. Periodo: los tres últimos años agrícolas completos de la serie.
- **Escala:** la referencia se lleva a la media y la desviación del modelo con un ajuste lineal, así
  se compara cuándo sube y baja el agua, no su nivel.

Límites: con SMAP (lo que usa `main`) se compara una medición de satélite de la capa de arriba del
suelo, unos 5 cm, en un píxel de unos 9 km, contra el agua que el modelo calcula en la zona de
raíces; la descarga no filtra por la bandera de calidad. Con `GWETROOT` es una comparación entre dos
modelos, sin medición, y la celda mide unos 50 km. En los dos casos el ajuste de escala quita el
sesgo, así que no se evalúa el nivel absoluto. Una parte de la coincidencia viene de la estación de
lluvias: con SMAP la correlación de las anomalías es 0,63 a 0,65 y la semanal 0,68 a 0,69. El modelo
supone la rotación A sin riego en toda la zona. Las tres zonas dan casi lo mismo: comparten la
lluvia de POWER; no se comprobó si comparten el píxel de SMAP.

## SMAP

`descargar_smap.py` baja la humedad de suelo de SMAP para las tres zonas con el servicio AppEEARS
(extracción por puntos, sin bajar los granulos globales de 621 MB) y escribe `data/smap_<zona>.csv`
(`fecha,valor`, m³/m³), que `validacion.py` usa en lugar de GWETROOT. Solo biblioteca estándar.
Desde `engine/`:

```
python descargar_smap.py enviar   # envía la tarea (2022-06-27 a 2025-07-06) y guarda su id en data/.smap_tarea
python descargar_smap.py estado   # pending, processing, done o error; puede tardar de minutos a horas
python descargar_smap.py bajar    # con la tarea en done: escribe los CSV e imprime días con dato y rango
```

Necesita cuenta de NASA Earthdata y una línea en `~/.netrc` (fuera del repo, permisos 600):

```
machine urs.earthdata.nasa.gov login USUARIO password CLAVE
```

- **Producto:** `SPL3SMP_E.006` (SMAP Enhanced L3 Radiometer Global Daily 9 km EASE-Grid Soil
  Moisture), capa `Soil_Moisture_Retrieval_Data_AM_soil_moisture` (pasada de la mañana). Cita:
  O'Neill, P. et al., NSIDC DAAC, https://doi.org/10.5067/M20OXIZHY3RJ. API:
  https://appeears.earthdatacloud.nasa.gov/api/
- Se descartan los valores de relleno (-9999). **No se filtra por la bandera de calidad**
  (`Soil_Moisture_Retrieval_Data_AM_retrieval_qual_flag`): la documentación de AppEEARS no explica
  cómo leerla.

Límites: SMAP mide los primeros 5 cm del suelo y el modelo calcula la zona de raíces. La celda es de
unos 9 km (el radiómetro mide a unos 36 km nativos). Hay días sin pasada, y quedan sin fila.

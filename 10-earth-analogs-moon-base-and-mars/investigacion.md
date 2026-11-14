# Investigación de viabilidad — Identify Earth Locations that Analog the Permanent Moon Base Locations and Mars

> Niveles declarados en la página oficial: Beginner / Intermediate / Advanced (los tres). Etiquetas: Earth Science, Planets & Moons, Software, Space Exploration. La pestaña "Resources" está **vacía** en la página oficial; NASA no entrega datasets ni método. El reto es abierto y pide "identificar y caracterizar **nuevos** análogos terrestres" (no repetir Atacama/Haughton/Death Valley).

## 1. Qué hay que entregar realmente
**Texto del reto (parafraseado):** elegir sitios de aterrizaje y bases lunares depende de topografía, geología, ambiente y recursos. Los análogos terrestres (Atacama, Haughton Crater, Death Valley) permiten probar equipos y métodos antes de volar, pero no están bien caracterizados. Usar datos abiertos de Tierra, Luna y Marte de NASA y otras agencias para identificar y caracterizar nuevos análogos terrestres (desiertos, zonas polares, terrenos volcánicos y áridos, cuevas).

**MVP defendible en 30 h:** un "buscador de análogos" para **un** objetivo (p. ej. polo sur lunar tipo Shackleton/Haworth, o un sitio marciano tipo Jezero) y **una región acotada de la Tierra** (Altiplano/Andes centrales: Bolivia–Chile–Argentina). Pipeline: 3–4 variables comparables (pendiente, rugosidad, elevación/presión relativa, temperatura/aridez, quizá albedo/mineralogía básica) → índice de similitud por celda → mapa de calor + ranking top-N + ficha por sitio (por qué se parece, en qué difiere, logística). Incluir una tabla de validación: el método debe "recuperar" análogos conocidos (Atacama/Devon Island) como prueba de cordura.

**Versión ideal:** cobertura global, más variables (mineralogía CRISM vs. espectros ASTER, regolito, radiación, térmica diaria, hielo subsuperficial), distancia estadística multivariada (Mahalanobis) con pesos justificados, accesibilidad logística (rutas, altitud), clasificación por objetivo (polar lunar, tubos de lava, lagos antiguos), validación con literatura.

**Qué esperan ver los jueces (inferencia):** metodología defendible (qué significa "similar"), resultados no triviales (algo nuevo, no solo Atacama), mapa interactivo claro, y honestidad sobre limitaciones. Es un reto de ciencia de datos; la UX pesa menos que en los otros dos.

## 2. Datos
| Dataset | Formato | Tamaño aprox. | Acceso | Cobertura Cochabamba / Bolivia | Verificado? |
|---|---|---|---|---|---|
| Copernicus DEM GLO-30 (30 m) | GeoTIFF COG por tile 1°×1° | **27.4 MB por tile** (medido en S20 W068) | AWS Open Data, bucket público sin login: `copernicus-dem-30m.s3.amazonaws.com` | Global, incluye Bolivia | Sí (HEAD 200) |
| Copernicus DEM GLO-90 (90 m) | COG | **3.3 MB por tile** (S20 W068) | `copernicus-dem-90m.s3.amazonaws.com` | Global | Sí (HEAD 200) |
| SRTM 30 m | GeoTIFF/HGT | ~25 MB por tile (no medido) | Earthdata (login) / OpenTopography / vía bibliotecas | -60° a +60°, cubre Bolivia | Parcial (conocimiento general; no medido) |
| LOLA LDEM polar sur (`ldem_80s_80m` 115 MB; `ldem_85s_20m` 460 MB; `ldem_80s_20m` 1.85 GB) | PDS IMG + LBL | ver tamaños | PDS Geosciences, descarga HTTP | N/A | Sí (listado de directorio) |
| LOLA global DEM 128 ppd (~237 m/px) y sombreado | GeoTIFF | shade 128 ppd: **1.06 GB**; DEM global: ver abajo | USGS Astropedia `planetarymaps.usgs.gov/mosaic/` | N/A | Sí para el shade 128 ppd (HEAD) |
| MOLA DEM global 463 m (Marte) | GeoTIFF | **2.13 GB** | USGS Astropedia, sin login | N/A | Sí (HEAD: 2 125 771 142 B) |
| THEMIS IR día 100 m (Marte) | GeoTIFF | **22.8 GB** | USGS Astropedia | N/A | Sí (HEAD) — **inviable en el evento** |
| HiRISE DTM / ortoimágenes | PDS IMG / JP2 | cientos MB–GB por producto (no verificado) | PDS / HiRISE site | N/A | No verificado |
| Clima Tierra: WorldClim v2 / ERA5 / MODIS LST | GeoTIFF / NetCDF | WorldClim 2.5′ ≈ decenas de MB (no medido); ERA5 grande por API | WorldClim descarga libre; ERA5 requiere cuenta CDS | Cubre Bolivia | No verificado (conocimiento general) |
| Mineralogía Tierra: ASTER GDEM / mapas de minerales (USGS); lito vía GLiM/Macrostrat | varios | variable | variable | Parcial | No verificado |
| Mars Trek / Moon Trek (tiles WMTS para visualizar) | PNG/JPG tiles | bajo demanda | Sin clave; un tile de Mars Trek MOLA descargó 200 (74 KB) | N/A | Sí (Mars) |

**Preprocesamiento y costo:** (1) elegir un sistema de coordenadas común y resolución común (p. ej. 250–500 m; la Tierra se submuestrea porque MOLA es 463 m y LOLA global ~237 m), 3–5 h; (2) calcular pendiente y rugosidad (ventanas 3×3 / 9×9) con `rasterio`/`richdem`/`gdal_dem`, 2–3 h; (3) extraer perfiles estadísticos de los sitios "objetivo" (Marte/Luna) y construir distribución de referencia, 3 h; (4) calcular la distancia/similitud para cada celda en la Tierra y mosaicar tiles Copernicus de la región, 4–6 h. Para una región del tamaño Andes centrales (~12×10 tiles de 1°), ≈3 GB a 30 m; hay que submuestrear a 90 m (GLO-90, ~40 MB total) para ser realista. **Pre-descargar todo antes del evento.**

## 3. Stack y atajos
- Python: `rasterio`, `xarray/rioxarray`, `richdem` o `gdal_dem` (slope/rugosidad), `scikit-learn` (estandarización, Mahalanobis / k-NN / clustering), `geopandas`. Mapa: `leafmap`/`folium` o MapLibre + GeoTIFF como COG/tiles.
- Búsqueda de análogos estilo "terrain matching": vector de rasgos por ventana (hist. de pendiente, relieve local, rugosidad, elevación) y comparar con vectores de los sitios objetivo; alternativas con redes siamesas existen (ver precedente) pero no caben en 30 h.
- Precedentes (verificados como existentes por búsqueda, contenido no profundizado): Qaidam Basin (arXiv 2501.08584, red siamesa para análogos de sitios de aterrizaje en Marte); metodología "Analog Conjunctive Method" con GIS/JMARS (Kuwait); criterios ESA CAFE (prioridad: mérito científico, luego costo/acceso/infraestructura); MarsOz (selección de sitio análogo, Australia). No encontré repo reutilizable (no verificado).
- Atajo clave: usar la tabla de análogos conocidos (Atacama, Devon Island/Haughton, Río Tinto, Islandia, Death Valley, Dry Valleys, Uyuni) como "ground truth" de validación, en vez de inventar la verdad.

## 4. Conocimiento de dominio requerido
Imprescindible sin ser geólogo: (1) un análogo siempre lo es **respecto de una variable concreta** (pendiente/terreno para rovers; química y salmueras para astrobiología; frío/polar para ISRU de hielo; vacío y regolito, que **no existen en la Tierra**), así que el método debe declarar "análogo geomorfológico" vs "geoquímico" vs "operacional"; (2) la Luna polar es sobre todo hielo/ROI de iluminación y regolito, algo que ningún sitio terrestre replica (cierta similitud solo en el relieve); (3) escalas: resolución de LOLA/MOLA vs DEM Tierra, y que submuestrear cambia la pendiente; (4) problemas estadísticos: correlación entre variables, normalización, pesos arbitrarios. Curva de aprendizaje: 8–12 h para el fullstack para cuadrar el método y no decir tonterías de geología; ayudaría leer 2–3 papers (Qaidam, CAFE). El riesgo de "hacer el ridículo" es mayor que en los otros dos retos porque es un reto científico.

## 5. Riesgos
- Definición de similitud débil/arbitraria (pesos sin justificación): **alta**, impacto alto → validar con análogos conocidos y exponer sensibilidad de pesos.
- Resultado trivial (siempre sale Atacama): **alta**, impacto medio → acotar región (Andes) y mostrar *dónde y por qué* difiere.
- Volumen de datos y resolución (THEMIS 22.8 GB, MOLA 2.1 GB, Copernicus por tiles): **media**, impacto alto → usar GLO-90, MOLA recortado, todo pre-descargado.
- Mineralogía: datos heterogéneos y de acceso complejo (CRISM, ASTER, lito): **alta**, impacto medio → dejarla fuera del MVP o usar un proxy simple (clase litológica), y decirlo.
- Alcance explosivo (3 objetivos × variables): **alta**, impacto alto → fijar 1 objetivo y 1 región.
- Wifi en el evento: **media**, impacto alto → mitigado con pre-descarga.
- Carga de explicación científica en pitch: **media**, impacto medio.

## 6. Estimación de esfuerzo del MVP
| Tarea | Horas-persona | Quién |
|---|---|---|
| Leer 2–3 papers, definir variables y objetivo (qué sitio lunar/marciano) | 4 | Fullstack + Otro 1 |
| Descarga/preparación de datos (Copernicus, MOLA/LOLA recortados, clima) antes del evento | 5 | Fullstack |
| Cálculo de pendiente/rugosidad, alineado y remuestreo | 5 | Fullstack |
| Índice de similitud (estandarización, distancia, ranking) + validación con análogos conocidos | 10 | Fullstack |
| Tabla de análogos conocidos con coordenadas y fuentes (incl. Bolivia) | 4 | Otro 1 |
| Mapa interactivo + fichas por sitio | 12 | Fullstack (+ Otro 2) |
| Redacción del enfoque, limitaciones, ángulo Bolivia (Uyuni, Licancabur) | 5 | Otro 1 |
| Diseño visual, gráficos finales, assets | 5 | Otro 2 |
| Pitch, guion, demo | 8 | Otro 1 + Otro 2 |
| QA, revisión de números, README | 4 | Otro 2 |
| Integración y despliegue | 3 | Fullstack |
| **Total** | **≈65 h-persona** (fullstack ≈40) | |

**¿Cabe en 30 h con 3 personas?** **Justo**, y con riesgo científico alto. Recortes: un solo objetivo planetario, una región de la Tierra, 3–4 variables, sin mineralogía, sin ML; validación con 4–5 análogos conocidos. Sin recortes: **no**.

## 7. Puntajes de dificultad (1 = fácil, 5 = muy difícil)
- Esfuerzo/tiempo MVP: **4** — ~65 h-persona con trabajo científico del fullstack y método abierto.
- Acceso y manejo de datos: **4** — DEM fáciles, pero datos heterogéneos de 3 cuerpos, GB y resoluciones distintas.
- Complejidad técnica: **3** — geoprocesamiento raster estándar; lo difícil es el método, no el código.
- Conocimiento de dominio: **4** — hay que defender qué es un buen análogo ante geólogos/planetólogos.
- Riesgo/incertidumbre: **4** — sin "respuesta correcta" y fácil de criticar.
- Encaje con el perfil del equipo (1 = encaja perfecto): **3** — raster/GIS es nuevo para el fullstack; sin ciencia de datos en los otros dos.

## 8. Potencial competitivo (1–5)
Único de los tres con un **ángulo local real**: Bolivia tiene el Salar de Uyuni (la página NASA Earth Observatory lo describe como análogo marciano; comparado con Aureum Chaos; salmueras y arcillas), Licancabur y sus lagos de altura (Laguna Verde/Blanca; trabajo de Cabrol y Grin de NASA Ames como análogo de paleolagos marcianos, 2002–2003), y un paper estudiantil GLEX 2017 propone Uyuni para un hábitat simulado marciano. **No verificado:** literatura específica de Laguna Colorada (no la encontré), y la evaluación de análogos *lunares* en Bolivia (no encontré nada; el ángulo lunar es débil, el marciano/astrobiológico es fuerte). Un mapa que descubra análogos *nuevos* del altiplano boliviano, bien validado, es muy diferenciador y emotivo para el jurado local; el wow de demo es moderado (mapa de calor + ranking), salvo que se haga una vista 3D comparativa con MOLA/HiRISE lado a lado. Riesgo: si el método parece ad-hoc se cae. **Potencial: 4/5.**

## 9. Veredicto en 3 líneas
Reto abierto y científico: el mayor riesgo es de rigor (definir "similar"), no de ingeniería. Tiene el mejor ángulo local (Uyuni/Licancabur/altiplano) pero cabe justo y exige recortes duros (un objetivo, una región, sin mineralogía). Recomendable solo si el equipo aporta a alguien que respalde la parte geológica.

## Fuentes
- https://www.spaceappschallenge.org/2026/challenges/identify-earth-locations-that-analog-the-permanent-moon-base-locations-and-mars/ (texto extraído; Resources vacío)
- https://copernicus-dem-30m.s3.amazonaws.com/ y https://copernicus-dem-90m.s3.amazonaws.com/ (HEAD de tile S20 W068)
- https://planetarymaps.usgs.gov/mosaic/ (HEAD: Mars_MGS_MOLA_DEM_mosaic_global_463m.tif, Mars_MO_THEMIS-IR-Day_mosaic_global_100m_v12.tif, Lunar_LRO_LOLA_Shade_Global_128ppd_v04.tif)
- https://pds-geosciences.wustl.edu/lro/lro-l-lola-3-rdr-v1/lrolol_1xxx/data/lola_gdr/polar/img/
- https://trek.nasa.gov/tiles/Mars/EQ/Mars_MGS_MOLA_ClrShade_merge_global_463m/1.0.0/WMTSCapabilities.xml
- https://arxiv.org/pdf/2501.08584 (Qaidam Basin, análogos con deep learning)
- https://www.marssociety.org.au/sites/default/files/library/marsoz_final_site_selection.pdf
- https://nebula.esa.int/sites/default/files/neb_tec_study/1115/C4000104716ExS.pdf (ESA CAFE)
- https://science.nasa.gov/earth/earth-observatory/bolivian-salt-flats-151813
- https://www.nasa.gov/general/lincancabur-chile/ ; https://ntrs.nasa.gov/citations/20030110696 ; https://ntrs.nasa.gov/citations/20030111008
- https://iafastro.directory/iac/paper/id/36826/abstract-pdf/GLEX-2017,5,1,12,x36826.brief.pdf

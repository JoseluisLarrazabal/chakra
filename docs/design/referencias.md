# Referencias de diseño y requisitos oficiales (NASA Space Apps 2026)

Verificado con navegador Playwright el 2026-11-14. Todo lo marcado "no verificado" no se abrió.

## 1. Resources oficiales del reto

Fuente: https://www.spaceappschallenge.org/2026/challenges/adapting-farms-with-nasa-data/?tab=resources (título del reto: "Field Shift: Adapting Farms with NASA Data"; dificultad Intermediate/Advanced; temas Arts & Multimedia, Earth Science, Software). La página dice que "más recursos pueden añadirse antes del hackathon". Aviso de la página: NASA no avala sitios no gubernamentales de EE. UU.

**Segunda lectura, 2026-11-14 ~12:20 hora local:** la página sigue con 24 recursos en «NASA Data
& Resources» y 2 en «Space Agency Partner Resources», los mismos nombres y URLs que las tablas de
abajo. No hay recursos nuevos. La página enlaza además «Space Apps Connect»
(https://github.com/nasa/spaceapps), que no es un dataset. No se abrió el contenido de cada
recurso: solo se transcribió la lista. Conviene volver a mirar antes de entregar.

### NASA Data & Resources
| Recurso | URL | Descripción (resumen fiel) |
|---|---|---|
| SMAP | https://www.earthdata.nasa.gov/data/platforms/space-based-platforms/smap | Humedad de suelo superficial global y estado congelado/descongelado, cada 2–3 días. Estrés por sequía, infiltración. |
| GPM & IMERG | https://gpm.nasa.gov/data | Tasa y acumulado de precipitación global. Fiabilidad de lluvia, tormentas, erosión. Capas IMERG de Worldview descargables como imagen. |
| Landsat | https://earthexplorer.usgs.gov/ | Reflectancia, NDVI, índices de vegetación, 30 m. |
| MODIS | https://lpdaac.usgs.gov/products/ | Igual, 250–1000 m (junto con VIIRS). Vigor de cultivo, transiciones estacionales. |
| VIIRS | https://search.earthdata.nasa.gov/search?q=VIIRS | Ídem MODIS. |
| NASA POWER | https://power.larc.nasa.gov/ | Datos solares, meteorológicos y climatología agrícola: temperatura, humedad, radiación; uso de agua, heladas. |
| SRTM | https://www.earthdata.nasa.gov/data/instruments/srtm | Elevación global: pendiente, escorrentía, erosión. |
| ECOSTRESS | https://ecostress.jpl.nasa.gov/data | Temperatura superficial (LST) y evapotranspiración (ET) de alta resolución; puntos calientes de estrés. |
| USDA Ag Data Commons | https://www.nal.usda.gov/services/agdatacommons | Datasets agrícolas abiertos (suelos, cultivos, clima, fenología, agua). |
| Web Soil Survey (WSS) | https://websoilsurvey.nrcs.usda.gov/app/ | Datos oficiales de suelos de EE. UU. (NRCS): materia orgánica, textura, infiltración, drenaje. |
| Cropland Data Layer (CropScape) | https://nassgeodata.gmu.edu/CropScape/ | Clasificación anual de cultivos EE. UU., 30 m. |
| PRISM Climate Data | https://prism.oregonstate.edu/ | Clima EE. UU. (Oregon State): precipitación, temperatura, fechas de helada, normales 30 años. |
| USDA NRCS SSURGO/STATSGO2 | https://www.nrcs.usda.gov/resources/data-and-reports/soils | Atributos de suelo a escala de campo/regional: textura, MO, drenaje, grupo hidrológico, retención de agua. |
| NAIP | https://naip-usdaonline.hub.arcgis.com/ | Imagen aérea ~1 m de EE. UU. en temporada de cultivo. |
| USGS NLCD | https://www.usgs.gov/centers/eros/science/national-land-cover-database | Cobertura/uso del suelo 30 m, varias décadas. |
| NLDAS/GLDAS | https://www.earthdata.nasa.gov/ | Series sub-diarias de temperatura, precipitación, humedad de suelo, ET, radiación (buscar "NLDAS"/"GLDAS" en Earthdata Search). |
| FAO GAEZ | https://gaez.fao.org/ | Aptitud agroclimática global para decenas de cultivos, restricciones de suelo, potencial de rendimiento. |
| CoCoRaHS | https://www.cocorahs.org/Maps | Precipitación diaria colaborativa (Norteamérica); validar IMERG. |
| USGS NWIS | https://waterdata.usgs.gov/nwis | Aguas subterráneas, caudales, calidad del agua. |
| USDA AMS Market News | https://www.ams.usda.gov/market-news | Precios y demanda de commodities (viabilidad de mercado). |
| USDA NASS QuickStats | https://quickstats.nass.usda.gov/ | Estadísticas agrícolas por condado/estado: rendimientos, superficie. |
| OpenET | https://openetdata.org/ | ET a escala de campo, oeste de EE. UU. |
| USFS LANDFIRE | https://www.landfire.gov/ | Vegetación, combustibles, características del paisaje (EE. UU.). |
| GEDI | https://gedi.umd.edu/data | Estructura de bosque por láser: altura de dosel, LAI, biomasa (L4). Mejor con vegetación alta. |

### Space Agency Partner Resources (ESA)
| Recurso | URL | Descripción |
|---|---|---|
| Copernicus Sentinel-2 | https://dataspace.copernicus.eu/ | Multiespectral 10–20 m, alta revisita; NDVI/EVI, suelo desnudo, estrés. |
| ERA5 (ECMWF) | https://cds.climate.copernicus.eu/datasets/reanalysis-era5-single-levels?tab=overview | Reanálisis horario global: temperatura, precipitación, viento, humedad, temperatura de suelo, radiación. |

Nota de alcance del reto (pestaña Details, misma URL base sin `?tab`): herramienta de apoyo a decisiones; "puede" comparar **al menos tres estrategias de rotación, incluida la existente**, explicando por qué se sugiere, qué evidencia la respalda, beneficios, vacíos de información y riesgos que requieren revisión local; "apoya, no reemplaza" el juicio del agricultor. Varios datasets de Resources son solo de EE. UU. (CDL, WSS, SSURGO, PRISM, NAIP, NLCD, NLDAS, CoCoRaHS, OpenET, LANDFIRE).

## 2. Criterios de juzgamiento 2026

Fuente: https://www.spaceappschallenge.org/resources/judging-awards-guide (publicada 13-nov-2026). Cada criterio se puntúa de 1 a 5 en todos los niveles (local, universal, ejecutivo). Texto textual del criterio y del "5":

- **Impact**: "This project makes an impact by addressing either a minor or major problem, which influences the quality and quantity of its overall effect. The extent to which it inspires or helps others varies, ranging from a broad audience to a select few." 5 = "exceptional impact, addressing a significant problem with proposed solutions. Its reach is extensive, inspiring, benefits a large audience, or could change the world."
- **Creativity**: "This project demonstrates originality and innovation. It introduces a novel concept that has not been attempted before or presents an improvement upon existing ideas in a meaningful way." 5 = "remarkable creativity, introducing a groundbreaking approach ... challenges conventional methods".
- **Validity**: "This project presents a proposed solution that is grounded in scientific principles and demonstrates technical, functional, or logical feasibility. It is designed to effectively achieve its intended purpose and has the potential to function in real-world applications. The completeness ... may be fully developed or still require significant refinement. Additionally, the usability and user-friendliness of the project influence its practicality and accessibility." 5 = "scientifically sound and technically feasible ... highly usable and user-friendly".
- **Relevance**: "This project fully and directly addresses the challenge for which it was submitted ... It meaningfully integrates NASA data, utilizing it as a core component of the proposed solution rather than a superficial addition." 5 = "NASA data is integral to the project's success".
- **Presentation**: "The team effectively communicated their project, clearly conveying the challenge, their proposed solution, and its significance. The storytelling was engaging and well-structured ... Judges evaluate the demo and full project to compute this score." 5 = "well-structured and compelling presentation ... polished, structured, and highly effective".

La guía pide dar igual atención a Presentation (storytelling, diseño).

Fases y fechas: nominados globales 3-dic-2026; finalistas globales y menciones honoríficas 17-dic-2026; ganadores globales 26-ene-2027. Diez premios globales: Best Use of Science, Best Use of Data, Best Use of Technology, Galactic Impact, Best Mission Concept, Most Inspirational, Best Storytelling, Global Connection, Art & Technology, Local Impact.

Elegibilidad (resumen): responder a un reto oficial; todos los miembros registrados en el mismo Local Event y listados en la pestaña Members; Local Event mínimo 1 persona, Universal mínimo 2; máximo 6 miembros; campos obligatorios completos; demo; inglés; casilla de T&C; casilla de trabajo original con todos los recursos externos (código, texto, imágenes aun open source) listados en References, sin material con copyright sin permiso (música, imágenes); revisión de restricción de financiamiento China.

## 3. Requisitos de entrega

Fuente: https://www.spaceappschallenge.org/resources/project-submission-guide/ (13-nov-2026).

- **Plazo**: apertura sábado 14-nov 09:00; cierre **domingo 15-nov-2026 23:59, hora local del Local Event** (Universal: hora local del Team Owner). Hay que pulsar "Submit for Judging"; lo guardado o enviado después no es elegible. Se puede reeditar y reenviar hasta el cierre; cuenta solo el último guardado. Comprobar con el Local Lead los horarios del juzgamiento local.
- **Acceso**: pestaña "Project" en la página del equipo (visible desde el inicio del hackathon). Hay botón "Save Progress" y un "Lock" de edición (otro miembro puede quitarlo y sobrescribir).
- **Campos del formulario**: Project Name · High-Level Project Summary · Link to Project Demo · Link to Final Project · Detailed Project Description (qué hace, cómo funciona, beneficios, objetivo, herramientas/lenguajes/hardware/software) · Use of Super Intelligence (SI) · NASA Data · Space Agency Partner Data and Other References. Más casillas de T&C y "Confirm All Work is Original".
- **Nombre del proyecto**: solo pregunta "What is the name of your project?". Para el demo en video se aconseja título corto que indique qué problema resuelve o qué gana la gente, más tagline. No hay otro requisito de nombre en la guía.
- **Demo (obligatorio)**: video de **30 s o menos** o presentación de **hasta 7 slides** (incluye título e intro). Alojada en sitio externo (YouTube, Drive, GitHub, OneDrive, Dropbox) con enlace público sin login/permiso/registro; no se sube a la web. **Quien exceda 30 s o 7 slides no es elegible para Global Judging.** Debe mostrar imagen del proyecto, experiencia de usuario y cómo los datos NASA/agencias socias lo hacen posible; las slides deben incluir nombre del equipo, nombres de miembros y reto elegido. Guion sugerido de video: 0:00 presentación, 0:02 reto, 0:05 nombre+tagline, 0:10 idea, 0:20–0:30 futuro.
- **Idioma**: todo en **inglés** (formulario y materiales enlazados). Excepción: en video del demo se puede hablar otro idioma **con subtítulos en inglés obligatorios**. Las slides deben estar en inglés.
- **Final Project**: enlace público sin login. Sitio nuevo: se recomienda solicitar Web Filter Classification (FortiGuard, Company Name "N/A") para que los jueces no queden bloqueados. Imágenes subibles al formulario: JPG, PNG, GIF hasta 10 MB; no videos ni documentos.
- **Uso de IA ("Super Intelligence (SI)")**: permitido como herramienta; **no** para idear la solución del reto. No usar ni modificar branding NASA (logos, banderas, identificadores de misión). Hay que indicar dónde/cómo se usó: imágenes y video con **marca de agua visible** de generación por IA; audio, código y datos con reconocimiento en texto descriptivo y metadatos. La respuesta del campo SI no la ven los jueces, pero sí los indicadores dentro del proyecto.
- **NASA Data**: detallar qué datos NASA se usaron; **para ser elegible a un premio global hay que usar al menos un dato/recurso NASA**.
- **Menores**: demo y proyecto no pueden incluir imágenes, video, audio ni semejanza de menores de 18 años.
- **Certificado**: se descarga del perfil tras enviar el proyecto (solo PDF).

## 4. Referencias de interfaz

Capturas en `docs/design/referencias/`. Estado: ver columna "Verificado".

| Nombre | URL | Captura | Patrón observado | Verificado |
|---|---|---|---|---|
| FAO Crop Calendar | https://cropcalendar.apps.fao.org | `referencias/fao-cropcalendar-1.png` (home), `referencias/fao-cropcalendar-2.png` (búsqueda Bolivia: maíz, papa, quinua) | Home: cabecera azul, collage de fotos de cultivos como banda hero con una barra flotante de dos selectores (país con ícono globo, cultivos con ícono hoja, chips de selección) + botones Search / Clear. Selección de hasta 3 países; los cultivos no disponibles para el país quedan deshabilitados (en gris). Bolivia aparece en la lista de países; en Bolivia están habilitados Banana, Barley, Bean, Carrot, Cassava, Corn, Grape, Lettuce, Oats, Onion, Peanut, Potato, Quinoa, Rice, Sorghum, Soybean, Sugarcane, Tomato, Wheat bread. URL con estado: `#/home?id=BO&crops=0338,0283,0292`. Resultados agrupados por zona agroecológica y por cultivo (según el texto de ayuda); grilla de meses en la nota debajo de la tabla. | Sí (home y resultados Bolivia) |
| FAO WaPOR | https://data.apps.fao.org/wapor | `referencias/fao-wapor-1.png` (solo pantalla de carga) | No se pudo observar la UI: tras ~30 s la app seguía en la pantalla de carga azul con logo FAO y brújula, con 10 errores de consola. Capas, leyenda y selector de tiempo NO verificados. | No verificado |
| GEOGLAM Crop Monitor | https://www.cropmonitor.org (clasificación en https://www.cropmonitor.org/amis-classification-system) | `referencias/geoglam-1.png` (página de clasificación AMIS, no el mapa) | Texto verificado: condición en 4 clases (Exceptional, Favourable, Watch, Poor) más Out-of-Season y No data, relativas al promedio de 5 años y ligadas a la etapa fenológica (Watch en siembra-vegetativo; Exceptional/Poor en llenado-cosecha). Cuando la condición no es Favourable se añade una o más causas (drivers): Wet, Dry, Hot, Cold, Extreme Events (con texto del tipo). Es el patrón "condición + causa" para marcar en mapa. El mapa interactivo está en https://cropmonitortools.org/tools/cmet/ (enlace visto, NO abierto); no vi cómo dibujan los marcadores sobre el mapa. | Parcial (texto sí, mapa no) |
| OneSoil | https://onesoil.ai/en (agricultores: https://onesoil.ai/en/solutions/farmers) | `referencias/onesoil-1.png` (home 1440), `referencias/onesoil-2.png` (agricultores, página completa), `referencias/onesoil-3-390.png` (home a 390 px) | Marketing: hero tipográfico con acento verde, tres tarjetas de entrada por audiencia (para quien cultiva / quien ayuda / analítica global). Texto confirma funciones "productivity zones" y mapas de aplicación variable (VRA), NDVI, clima y humedad, modo offline; flujo "Add fields on the map. No data upload needed". NO abrí la app de mapa, así que el dibujo de zonas discretas no está observado; la captura a 390 px se tomó pero no la revisé visualmente. | Parcial |
| Figma Community: Agricultural Dashboard UI (pedro iago) | https://www.figma.com/community/file/1575218139313783523/agricultural-dashboard-ui | `referencias/figma-agri-dashboard-1.png` (resultados de búsqueda "agriculture dashboard", 76 archivos, todos los vistos Free; sin login) | Miniatura: dashboard móvil/escritorio en portugués con tarjeta de progreso de cosecha, clima (28 C), acciones rápidas y alertas. Solo miniatura, archivo no abierto. | Parcial (miniatura) |
| Figma: Smart Agricultural Dashboard (Abhijna N) | https://www.figma.com/community/file/1631259282095455478/smart-agricultural-dashboard | misma captura | Sidebar verde oscuro, tarjeta hero de cultivo (trigo, 45 días), KPIs de temperatura/humedad de suelo/salud del cultivo, estado de riego y gráfico de humedad 24 h. Free. | Parcial (miniatura) |
| Figma: Smart Agriculture Dashboard Design (Berkant Kabasakal) | https://www.figma.com/community/file/1598888642843276336/smart-agriculture-dashboard-design | misma captura | Tema oscuro; vista de campo satelital segmentada en zonas de color con acciones de riego por zona, anillo de estrés (78%) y panel de "AI insights". Relevante para zonas discretas. Free. | Parcial (miniatura) |
| Figma: Projeto AgroData Insight (Lucas Gabriel Xavier) | https://www.figma.com/community/file/1419177218726411736/projeto-agrodata-insight-plataforma-de-gestao-agricola | misma captura | Tema oscuro con mapas coropléticos y anillo de distribución, en portugués. Free, 481 usos. | Parcial (miniatura) |
| Figma: Carbon Measurement of Soil IoT Mobile App Dashboard (Spanish) (Marcos) | https://www.figma.com/community/file/1386383170032428009/carbon-measurement-of-soil-iot-mobile-app-dashboard-spanish | sin captura propia | En español, móvil, Free, 769 usos según el listado. Solo vi nombre y métricas del listado. | Parcial (solo listado) |
| Figma: búsqueda "crop calendar" | https://www.figma.com/community/search?query=crop%20calendar&resource_type=files&editor_type=all&price=all&sort_by=relevancy | `referencias/figma-crop-calendar-1.png` | Resultados genéricos de calendarios (dropdowns, drag&drop); ninguno de calendario agrícola en los primeros. No se buscaron "irrigation dashboard" ni "farm management app". | Parcial |

Patrón verificado de la FAO Crop Calendar (`fao-cropcalendar-2.png`, Bolivia, "Last updated on: 19/03/2025"): cada zona agroecológica (Altiplano o Puna; Interandinos valleys) es un bloque con título enlazable; cuadrícula de 12 columnas de meses (January-December) y una fila por cultivo (nombre, foto circular, enlace "Crop info"). Cada fila tiene dos carriles: arriba barra **verde = Sowing/Planting period**, abajo barra **azul oscuro = Harvesting period**; la leyenda con dos swatches se repite en cada bloque. Las barras son de mes entero (granularidad mensual) y se envuelven en el año (maíz en Interandinos: siembra nov-feb). Botones Export / Export all y selector de zona. Ejemplo observado: papa en Altiplano, siembra sep-nov, cosecha feb-abr; quinua, siembra ago-oct, cosecha abr-jun.

## 5. Qué no se pudo abrir y por qué

- **FAO WaPOR**: la app no pasó de la pantalla de carga en ~30 s (10 errores de consola). Sin datos de capas, leyenda ni selector de tiempo.
- **GEOGLAM Crop Monitor, mapa interactivo** (https://cropmonitortools.org/tools/cmet/): no abierto. Se verificó solo el texto de clasificación. Hubo errores de red intermitentes (ERR_NETWORK_CHANGED, DNS) y un redireccionamiento de `/crop-conditions` a `/amis-classification-system`.
- **OneSoil app/mapa**: no abierto (probable registro); solo marketing. Zonas discretas no observadas. Captura de 390 px sin revisar visualmente.
- **Figma Community**: solo se vieron resultados de búsqueda y miniaturas sin login; ningún archivo se abrió. Búsquedas "irrigation dashboard" y "farm management app" no realizadas. "crop calendar" no devolvió calendarios agrícolas.
- **Pestaña Resources/Details**: leídas completas. Detalle de cada recurso resumido; el texto íntegro está en la URL del reto.
- WebFetch no se usó (certificados); todo se leyó con Playwright. El MCP puppeteer no conectó (timeout); se usaron capturas de Playwright.
- No se inició sesión en ningún sitio ni se escribieron nombres de personas, equipo o proyecto en búsquedas.

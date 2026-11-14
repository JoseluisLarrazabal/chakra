# Investigación de viabilidad — Planet X and SPHEREx

> Nota de método (2026-10-08): la página oficial (slug `planet-x-and-spherex`) es una SPA; la leí por su API GraphQL pública. Solo hay el **resumen**; `resourcesTabContent` está **vacío**. Enunciado completo y recursos oficiales saldrían el 28 oct (astrobiology.com, no verificado en fuente NASA). Los datos de IRSA los verifiqué **directamente contra los servicios** (TAP/SIA/HEAD) el 2026-10-08.

## 1. Qué hay que entregar realmente
**Texto oficial:** desde 2025 SPHEREx mapea todo el cielo cada 6 meses en 102 bandas del infrarrojo cercano, con imágenes de >1.000 millones de objetos. Cometas, asteroides, estrellas, enanas marrones y hasta planetas nuevos se revelan por **cambiar de posición entre imágenes**, pero nadie puede revisar todo a mano. "Crear una **herramienta web pública para mostrar imágenes del cielo de SPHEREx**, facilitando que cualquiera vea **cómo cambian en el tiempo**." Skills: Astrophysics, Planets & Moons, Software.

Importante: el entregable explícito es **un visor web (visualización + comparación temporal)**, **no** un detector automático de objetos en movimiento. La detección es la parte "ideal", no la mínima.

- **MVP defendible en 30 h:** web app donde el usuario elige un punto del cielo (Aladin Lite con el HiPS de SPHEREx de CDS, o caja RA/Dec/nombre vía Sesame/SIMBAD) → el backend consulta IRSA (TAP/SIA2) → lista las N imágenes que cubren ese punto, ordenadas por fecha → descarga recortes (cutouts) y los **alinea (reproyecta) a una rejilla común** → "**blink comparator**"/deslizador temporal con control de banda → resaltar lo que cambió (diferencia entre épocas). Capa extra barata y de alto impacto: **superponer posiciones predichas de asteroides/cometas conocidos** (JPL Horizons/SBDB, API abierta, la probé: devuelve JSON/efemérides) para mostrar "aquí hay algo moviéndose".
- **Versión ideal:** detección automática de fuentes que se mueven (diferenciación de imágenes + clustering por trayectoria), clasificación de candidatos (asteroide vs. artefacto vs. estrella variable), vista de espectro (102 bandas), y una "galería de descubrimientos" tipo Backyard Worlds.
- **Qué esperan jueces:** (1) funciona con datos **reales** de SPHEREx en vivo, (2) un público no experto entiende en 10 s qué se mueve, (3) rigor: explicar por qué las imágenes difieren (cambia banda, no solo el tiempo), (4) un ejemplo "wow" (un asteroide/cometa conocido seguido entre épocas; hay producto IRSA del cometa 3I/ATLAS, no abierto por mí).

## 2. Datos
| Dataset | Formato | Tamaño aprox. | Acceso | Verificado? |
|---|---|---|---|---|
| SPHEREx Quick Release spectral images (QR2: oct 2025→, QR3: desde sep 2026), nivel 2 | FITS multi-extensión (IMAGE, FLAGS, VARIANCE, ZODI, PSF, WCS-WAVE), 2040×2040 px | **~71,6 MB por imagen-detector** (HEAD: content-length 71.634.240) | Público, sin login. Weekly. Directorio `irsa.ipac.caltech.edu/ibe/data/spherex/{qr2,qr3}/level2/`, SIA2, TAP, S3 | **Sí** (HEAD real; docs IRSA) |
| Tabla ObsCore `spherex.obscore` (índice de todos los productos) | Vía TAP (CSV/VOTable) | consulta de metadatos: KB–MB | `irsa.ipac.caltech.edu/TAP/sync` sin login | **Sí** (ejecuté consultas) |
| Volumen total en ObsCore | — | qr2 = 1.097.080 filas, qr2_deep = 270.250, qr3 = 105.796, qr3_deep = 25.667 (una fila por detector/exposición); TB en total | — | **Sí** (conteos medidos hoy) |
| Cobertura temporal de un punto (ej. RA 152,60 Dec +50,18) | — | **330 imágenes** que contienen ese punto, MJD 60790→61174 (~385 días) | TAP `contains(point(..),s_region)=1` | **Sí** |
| Cutouts IBE (`<url_fits>?center=ra,dec&size=deg`) | FITS pequeño | KB (esperado) | Mismo host, sin login | **No funcionó hoy:** HTTP **503** repetido, incluido el ejemplo de la documentación (a las ~horas de la prueba). Podría ser caída transitoria; **no verificado** que funcione el día del evento |
| Bucket S3 `nasa-irsa-spherex` (us-east-1) | FITS | TB | `--no-sign-request`, sin cuenta | Verificado en docs AWS (no descargué) |
| HiPS SPHEREx de CDS (D1 0,75-1,1 µm; D2; D3; "color") | Teselas PNG (y FITS D2/D3) | Se cargan por tesela (KB-MB) | `alasky.cds.unistra.fr/SPHEREx/...` abierto | Parcial (HEAD 200; props leídas por búsqueda). Es el **mapa promedio**, no las imágenes individuales por época |
| JPL SBDB / Horizons API (asteroides/cometas conocidos) | JSON / texto | KB | Abierto, sin clave | **Sí** (probé Ceres y efemérides) |
| Wavelength/PSF/variance | extensiones del propio FITS | incluido | — | Sí (docs) |

**CORS:** las respuestas HEAD de TAP/SIA y de SBDB no incluyeron cabecera `Access-Control-Allow-Origin` → asumí que el navegador no puede llamarlas directamente; hace falta **proxy backend** (trivial para el fullstack, pero es obligatorio).
**Tamaños/wifi:** una imagen completa son 71 MB: **no** descargar decenas en el evento. Estrategias: (a) cutouts (si el servicio responde), (b) `astropy.nddata.Cutout2D` sobre URL remota/S3 (lectura por rangos; IRSA lo documenta como posible, **no probado por mí**), (c) **pre-descargar antes del evento** un puñado de campos de demo (p. ej. 5 campos × 20 imágenes ≈ 7 GB) y servir desde caché local — el plan B recomendado.
**Preprocesamiento:** extraer IMAGE + WCS del FITS, enmascarar con FLAGS, restar/normalizar fondo (zodiacal ya viene en ZODI, **la IMAGE no está restada**), reproyección (`reproject`) a rejilla común, normalizar escala/stretch (asinh) para visualizar. ≈ 8-12 h incluyendo depuración de WCS.

## 3. Stack y atajos
- **Python (backend):** `astroquery.ipac.irsa` (`Irsa.query_sia(..., collection='spherex_qr2')`), `pyvo` (TAP), `astropy` (fits, WCS, `Cutout2D`), `reproject` (alineación), `numpy`, `Pillow`/`matplotlib` para PNG/WebP por frame. FastAPI. Paquete **`spherex_source_discovery_tool`** de IRSA (Python; extrae fuentes con SExtractor y espectros; **no** detecta móviles según el tutorial) — útil solo como referencia de código de acceso.
- **Frontend:** React/Next + **Aladin Lite v3** (HiPS, WCS, overlays de catálogos; JS, sin backend) para el mapa; para ver el FITS en cliente: JS9 o `fitsjs`; más simple = backend sirve PNG/WebP ya alineados y el cliente hace el blink (canvas/CSS). Visor de espectro con plotly/ECharts.
- **Tutoriales listos:** `caltech-ipac.github.io/irsa-tutorials/spherex-intro/` (acceso, extensiones, WCS espectral con `key="W"`, `sip=None`, retry loop y `remote_timeout=120`) y `spherex-source-discovery-tool-demo`. Son el principal atajo: copiar el patrón de acceso.
- **Herramientas IRSA existentes** (rivales de referencia): SPHEREx Data Explorer (`irsa.ipac.caltech.edu/applications/spherex`), LVF Image Cutout Tool, Spectrophotometry Tool, Custom Mosaic Tool (planeada may 2026). Existen, así que el valor del equipo debe ser **UX pública y simplicidad** para no expertos, no "otro visor de FITS".
- **Precedente conceptual fuerte:** *Backyard Worlds: Planet 9* (Zooniverse, WISE): "flipbooks" animados de imágenes difundidas para ver movers/dipoles; confusores = restos de resta, rayos cósmicos, ghosts. El reto es esencialmente "Backyard Worlds para SPHEREx". Reusar la idea (flipbook + guía de campo de artefactos) es legítimo.
- **MPC / búsquedas de móviles:** el sitio de IRSA menciona una *Moving Object Search Tool*, pero la página oficial de herramientas SPHEREx **no la lista** (no verificado que exista para SPHEREx).

## 4. Conocimiento de dominio requerido
Hay que entender, sí o sí:
- **LVF (Linear Variable Filter):** cada detector tiene un filtro cuya longitud de onda **varía a lo largo del array**. Una imagen NO es "una foto en un color": cada fila de píxeles corresponde a un λ distinto. Dos imágenes del mismo punto en épocas distintas suelen tener **λ distintos** en ese píxel → la estrella cambia de brillo por la banda, no por el tiempo. Para "ver cambio en el tiempo" hay que **comparar mismo λ (em_min/em_max similares)** o presentarlo honestamente. Esta es *la* trampa conceptual.
- **WCS y reproyección:** cada imagen tiene su orientación/escala (6,15"/pix, campo de 3,485° por detector — medidos en ObsCore); sin reproyectar, el blink "salta".
- **Movimiento:** un asteroide del cinturón principal se mueve del orden de ~0,25°/día (conocimiento general, no verificado aquí) → entre imágenes separadas por horas/días son decenas–cientos de píxeles; dentro de una exposición de 113,6 s (medida) son <1 px, o sea, no hay estelas. Los TNO/Planet X se mueven mucho menos (arcsec/día) y son débiles: **detectarlos con SPHEREx en un hackathon no es realista**. Sensibilidad por imagen: no verificado.
- Unidades (MJy/sr), flags de calidad, zodiacal, MJD, JD→fecha; Planet X/Planet Nine = hipótesis, no confirmada (no prometer descubrir uno).
Curva de aprendizaje: 10-14 h para el fullstack (FITS/WCS/IRSA); el no-experto debe ser capaz de contar la historia sin decir cosas falsas sobre "Planeta X".

## 5. Riesgos
| Riesgo | Prob. | Impacto |
|---|---|---|
| Servicios IRSA caídos/lentos o cutout 503 (ya observé 503 hoy en el cutout) | **Alta** | Alto → plan B: pre-descarga y caché |
| Wifi del evento + 71 MB por imagen | Alta | Alto (mitigable pre-descargando) |
| Confundir variación por λ con variación temporal → resultados espurios | Alta | Alto (credibilidad ante jueces astrofísicos) |
| WCS/reproyección compleja (SIP, WCS espectral alterno) rompe el alineado | Media | Alto |
| Visor "ya existe" (IRSA Data Explorer) → baja diferenciación | Media | Medio |
| Falsos positivos de "movers" (rayos cósmicos, hot pixels, restos de resta) si se intenta detección | Alta (si se intenta) | Medio |
| Nadie del equipo con experiencia astronómica para depurar sesgos de datos | Alta | Medio |
| Enunciado del 28 oct cambia el alcance | Media | Medio |

## 6. Estimación de esfuerzo del MVP
| Tarea | Horas-persona | Quién |
|---|---|---|
| Aprender IRSA/FITS/WCS (tutoriales), definir campos de demo | 8 | Fullstack 6 / otro 2 (lectura) |
| Pre-descarga y caché de 3-5 campos de demo (hacerlo antes del evento si se permite) | 4 | Fullstack |
| Backend: consulta TAP/SIA, selección por banda, cutout/Cutout2D, reproyección, stretch, PNG | 14 | Fullstack |
| Frontend: Aladin Lite + selector + blink/timeline + control de banda + comparar épocas | 14 | Fullstack 10 / diseño otro 4 |
| Capa de objetos conocidos (Horizons/SBDB overlay) | 6 | Fullstack |
| Explicador "¿por qué cambia?" (λ vs. tiempo), guía de artefactos, textos | 6 | Otros |
| Diseño visual público/educativo | 6 | Otro |
| QA con casos reales (cometa/asteroide conocido), bugs de alineación | 5 | Todos |
| Pitch, video, slides | 8 | Otro |
| **Total** | **~71 h-persona** | |

¿Cabe en 30 h con 3 personas? **Justo.** Capacidad útil ≈ 90 h-persona nominal, pero ~70 % del camino crítico (backend astro + alineado) recae en una sola persona (el fullstack), que en 30 h puede dar ~25-28 h de código; queda corto. Recortes viables: (1) sin overlay Horizons, (2) sin diferencias automáticas (solo blink), (3) campos de demo fijos pre-cacheados (no consulta libre en vivo), (4) sin espectros. Con esos recortes → cabe.

## 7. Puntajes de dificultad (1 = fácil, 5 = muy difícil)
- Esfuerzo/tiempo MVP: **4** — backend astro + alineado + UI temporal; ~70 h-persona con el camino crítico en una persona.
- Acceso y manejo de datos: **4** — APIs abiertas y buenas, pero 71 MB/imagen, wifi, cutout 503 observado, TB de datos.
- Complejidad técnica: **4** — FITS multi-extensión, WCS espectral/SIP, reproyección, CORS/proxy; detección de móviles sería 5.
- Conocimiento de dominio: **4** — LVF/λ vs. tiempo y astrometría; errores conceptuales visibles ante los jueces.
- Riesgo/incertidumbre: **4** — dependencia de servicios externos, wifi, enunciado final el 28 oct.
- Encaje con el perfil del equipo (1 = encaja perfecto): **3** — web/backend sí; astronomía no; los 2 no expertos aportan diseño/divulgación pero no ayudan en el cuello (datos).

## 8. Potencial competitivo (1–5, aparte de la dificultad)
**4/5.** Alto "wow" visual (cielo real, animaciones de objetos moviéndose), tema muy comunicable ("buscar el Planeta X"), y es un reto donde la calidad técnica sí se nota; es probable que haya pocos equipos que lo completen con datos reales. Riesgos de diferenciación: IRSA ya tiene visores; ganar requiere simplicidad pública + narrativa + rigor (banda vs. tiempo). Ángulo local Cochabamba/Bolivia: **no hay uno real** en los datos (SPHEREx es un satélite). Lo único defendible es divulgación: Bolivia tiene cielo oscuro de altura y observatorios de aficionados/astrónomos (no verificado; no cito sitios concretos), y la herramienta podría ser educativa en español. Eso es contexto, no un ángulo científico — decirlo así. Factor wow en demo: alto si el "mover" aparece sobre el cielo real.

## 9. Veredicto en 3 líneas
Reto más duro del grupo: datos reales abiertos y bien documentados, pero pesados (71 MB/imagen), con servicios externos frágiles (cutout 503 hoy) y una trampa conceptual (cambio por λ vs. tiempo).
Cabe **justo** en 30 h solo con recortes drásticos y con campos de demo pre-descargados; la detección automática de móviles/TNO no es realista.
Techo competitivo alto (4/5) si se entrega un visor público real y honesto; mal reto si el equipo quiere dormir tranquilo.

## Fuentes
- https://www.spaceappschallenge.org/2026/challenges/planet-x-and-spherex/ (vía https://api.spaceappschallenge.org/graphql)
- https://irsa.ipac.caltech.edu/data/SPHEREx/docs/overview_qr.html
- https://caltech-ipac.github.io/spherex-archive-documentation/spherex-data-access/
- https://caltech-ipac.github.io/spherex-archive-documentation/spherex-data-products/
- https://caltech-ipac.github.io/irsa-tutorials/spherex-intro/
- https://caltech-ipac.github.io/irsa-tutorials/spherex-source-discovery-tool-demo/
- https://registry.opendata.aws/spherex-qr/
- https://irsa.ipac.caltech.edu/TAP/sync (consultas ObsCore ejecutadas hoy), https://irsa.ipac.caltech.edu/SIA, https://irsa.ipac.caltech.edu/ibe/cutouts.html
- https://irsa.ipac.caltech.edu/ibe/data/spherex/qr2/level2/2025W17_4B/l2b-v20-2025-241/1/level2_2025W17_4B_0062_1D1_spx_l2b-v20-2025-241.fits (HEAD: 71.634.240 bytes)
- https://spherex.caltech.edu/page/data-tools
- https://irsa.ipac.caltech.edu/onlinehelp/spherex/spherex/visualization.html
- https://alasky.cds.unistra.fr/SPHEREx/D1/properties y /color/properties
- https://ssd-api.jpl.nasa.gov/sbdb.api , https://ssd.jpl.nasa.gov/api/horizons.api (probadas)
- https://en.wikipedia.org/wiki/Backyard_Worlds , https://svs.gsfc.nasa.gov/12498
- https://www.ipac.caltech.edu/news/388
- https://astrobiology.com/2026/09/04/registration-is-now-open-for-the-2026-nasa-space-apps-challenge/

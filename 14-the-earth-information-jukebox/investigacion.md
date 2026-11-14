# Investigación de viabilidad — The Earth Information Jukebox

> Nota de método: texto oficial leído vía la API de la web de Space Apps (la página es JS); la pestaña **Resources está vacía** y no hay enfoque local GAMC para este reto. El enunciado es corto y deliberadamente abierto.

## 1. Qué hay que entregar realmente
**Texto oficial:** NASA EIC produce visualizaciones de la Tierra; presentar la ciencia solo en imágenes limita quién puede acceder. Construir un **"Earth Jukebox"**: una **interfaz, script o aplicación** que **empareje fotogramas visuales del EIC con sonificaciones dinámicas generadas en tiempo real**, para que la ciencia sea accesible, atractiva y multisensorial ("traducir vista en sonido").

- **MVP defendible en 30 h:** web app con un reproductor de 3–5 "pistas" (p. ej. nivel del mar, incendios, CO₂/NO₂, hielo, vegetación), donde para cada una se muestra la visualización (mapa/animación) y un motor de audio en el navegador sintetiza sonido **a partir de los datos subyacentes** a medida que avanza el tiempo (pitch ↔ valor, volumen/ritmo ↔ tasa de cambio, timbre ↔ región), con controles de reproducción, leyenda sonora y descripción textual accesible.
- **Versión ideal:** sonificación espacial (panning por longitud, barrido sobre el mapa), múltiples variables a la vez como "instrumentos", modo para personas con baja visión (lector de pantalla + audio + descripción generada), exportación, y evaluación con usuarios.
- **Qué esperan ver los jueces (inferido):** que el sonido **codifique datos reales** (no música decorativa sobre un video), que sea comprensible sin explicar demasiado, accesibilidad real, y que el "tiempo real" sea creíble. Un video del EIC con una pista musical loopeada = débil.
- **Ambigüedad clave:** "emparejar fotogramas EIC" no define qué datos usar ni si el audio debe leer la imagen (píxeles) o los datos de origen. Hay que decidirlo y justificarlo.

## 2. Datos
| Dataset | Formato | Tamaño aprox. | Acceso | Cobertura Cochabamba | Verificado? |
|---|---|---|---|---|---|
| Galería EIC en NASA SVS (visualizaciones del hyperwall: "EIC Dashboards", "EIC Videos", "Beauty Pieces", "Daily Visualizations"), ID 40467 | videos/imágenes (descargables en la página de SVS), metadatos JSON en `svs.gsfc.nasa.gov/api/40467` | variable (videos de decenas–cientos de MB en alta resolución; hay versiones pequeñas) | Público, sin login (página y API respondieron) | Global | Sí (galería y API consultadas; tamaños y licencia por pieza no verificados) |
| earth.gov (sitio del EIC, "hogar virtual" del contenido del exhibit) y tableros "Earth Now", "Wildland Fires", "Air Quality" | web/tableros | n/a | Público | Global | Parcial (descripciones; sin API de descarga confirmada para los tableros) |
| **VEDA STAC** (`openveda.cloud/api/stac`) — plataforma NASA open source detrás de varios tableros del EIC; 247 colecciones | COG (assets `cog_default`) + metadatos temporales STAC | Cada COG de cientos de KB a pocos MB | Público, sin login | Algunas globales (NO₂ mensual 2016–2022, CO₂ medio/diferencia 2015+, MODIS Terra NDVI 16 días desde 2000, ICESat-2 espesor de hielo marino mensual, ECCO altura del mar 1992–2017, LIS precipitación global); otras de casos locales de EE. UU. | Sí (listado STAC, URL real S3/COG) |
| US GHG Center STAC (`earth.gov/ghgcenter/api/stac/`) | COG/NetCDF | pequeño-mediano | Público | Global en varios productos | Sí (catálogo responde) |
| Series de tiempo derivadas (valor medio por región/mes) | JSON/CSV propio | KB | Se genera con `rasterio`/`titiler` | — | — |

**Preprocesamiento:** elegir 3–5 variables, extraer series (global o por región) a JSON (KB), normalizar y mapear a parámetros de audio. Si se quiere "sonificar el mapa" (barrido por filas/columnas o por latitud), leer COGs recortados y reducir a una malla pequeña (p. ej. 64×32). Costo: **4–8 h** para el pipeline, ligero. Con pre-descarga mínima, el wifi casi no importa (todo cabe en pocos MB).

## 3. Stack y atajos
- Audio: **Web Audio API** nativa o **Tone.js** (npm `tone` 15.1.22, verificado) — osciladores, sintes, secuenciador (`Transport`), efectos, panning espacial. Alternativas: Strudel/Pizzicato (no verificado).
- Datos: `rasterio` + `numpy` para series; o leer COG en el navegador con `geotiff` (npm 3.0.5, verificado) o `deck.gl`; para hacerlo sencillo: precalcular JSON.
- Visual: MapLibre GL + capa raster/COG (VEDA expone tiles vía titiler; no verificado el endpoint exacto) o video del SVS sincronizado con `currentTime` → sonificación guiada por el mismo reloj.
- Precedentes/reusables: **Astronify** (STScI, PyPI 0.11, verificado; pensado para series astronómicas pero el patrón "serie → pitch" es reutilizable), **Space Jam** de NASA Chandra/Code.org (tutoriales de sonificación, de la búsqueda), proyectos Space Apps 2015 "Can You Hear Me Now?" (reproducción de sonidos NASA, no sonificación de datos) y 2023 "Immersed in the sounds of space" (Warsaw University of Technology) (de la búsqueda). Sonificación de datos de la Tierra con alcance alto: poco explotada vs. astronomía (sonificaciones de Chandra son conocidas, no verificado en detalle aquí).
- Atajo: sonificación por mapeo directo (pitch por valor con escala pentatónica para evitar disonancia, tempo por derivada) con una función de 30–50 líneas; la dificultad real es diseño sonoro y UX, no código.

## 4. Conocimiento de dominio requerido
- Ciencia de la variable elegida (qué significa "CO₂ sube", "hielo marino baja") suficiente para narrar; poco rigor estadístico requerido (a diferencia del reto 01).
- Principios de sonificación: mapeo de pitch/volumen/ritmo, perceptual scaling (los octavos son logarítmicos), no sobrecargar canales, quita la ambigüedad con una leyenda sonora; accesibilidad (WCAG, lectores de pantalla, no depender solo de color/sonido).
- Diseño sonoro básico (escala, timbre): lo puede aportar alguien con oído musical; **no hace falta ser experto**, pero la calidad percibida depende mucho de esto.
- **Curva de aprendizaje:** baja para el fullstack (1–3 h con Tone.js); la parte difícil es el criterio estético.

## 5. Riesgos
| Riesgo | Prob. | Impacto |
|---|---|---|
| Sonido que "suena mal" o confuso → demo débil; en una sala con ruido y parlantes/auriculares pobres | Media-alta | Alto (el reto *es* el audio) |
| Ambigüedad del reto: "emparejar con fotogramas EIC" sin criterio → jueces no ven cumplido el requisito | Media | Alto |
| Licencias / términos de uso de las visualizaciones SVS/EIC (en general medios NASA son de uso público, pero cada pieza tiene sus créditos; no verificado por pieza) | Baja-media | Medio |
| Competencia por "efecto wow" de otros equipos con IA generativa de música | Media | Medio |
| Sin ángulo local GAMC: no suma al ranking local por enfoque | Alta | Bajo-medio (el reto es de nivel Fácil–Intermedio, para un equipo con foco en victoria local puede ser menos relevante) |
| Wifi del evento si se usan videos grandes (mitigable con archivos locales) | Media | Bajo |

## 6. Estimación de esfuerzo del MVP
| Tarea | h-persona | Quién |
|---|---|---|
| Elegir 3–5 variables/visualizaciones EIC, validar acceso (SVS/VEDA), extraer series | 5 | Fullstack |
| Motor de sonificación (mapeos, escalas, secuenciador en Tone.js, reproducción sincronizada con el visual) | 8 | Fullstack |
| UI: reproductor tipo "jukebox", mapa/video, controles, modo accesible | 8 | Fullstack + Persona B |
| Diseño visual/identidad "jukebox" | 4 | Persona B |
| Diseño sonoro y guion (escalas, timbres, qué comunica cada pista), prueba con usuarios | 5 | Persona C |
| Textos de contexto científico por pista, descripción accesible | 3 | Persona C |
| Pitch/demo ensayada, video | 4 | B + C |
| QA (navegadores, volumen, móviles), despliegue, README | 3 | C |
| **Total** | **~40** | |

**¿Cabe en 30 h con 3 personas? Sí**, con holgura relativa: es el de menor riesgo técnico. Recortes si falta tiempo: 3 pistas en lugar de 5, sin sonificación espacial, sin modo accesible completo.

## 7. Puntajes de dificultad (1 = fácil, 5 = muy difícil)
- Esfuerzo/tiempo MVP: **2** — ~40 h-persona, código ligero y datos chicos.
- Acceso y manejo de datos: **2** — VEDA/SVS públicos sin login y livianos; solo la ambigüedad de "qué frames" estorba.
- Complejidad técnica: **2** — Web Audio/Tone.js + mapeo de datos; sin teledetección pesada.
- Conocimiento de dominio: **2** — ciencia de la variable elegida + nociones de sonificación; sin estadística exigente.
- Riesgo/incertidumbre: **3** — reto abierto, calidad sonora subjetiva y demo dependiente del entorno.
- Encaje con el perfil del equipo (1 = encaja perfecto): **2** — encaja con un fullstack (Web Audio) y los otros dos pueden aportar sonido/diseño/pitch, útil si alguien tiene oído musical.

## 8. Potencial competitivo (1–5)
El "wow" en demo es alto **si el sonido es bueno**: es un reto sensorial que se defiende en 1 minuto. Diferenciación posible: accesibilidad real (usuarios con baja visión) y mapear datos *espaciales* (barrido por el mapa). Impacto local en Cochabamba: **no hay ángulo oficial GAMC**; se podría añadir un caso local (p. ej. sonificar focos de calor FIRMS o NO₂/aerosoles sobre Bolivia en la temporada de quemas), pero eso se aleja del texto "fotogramas EIC" y requeriría justificar la conexión. Competencia: reto Fácil–Intermedio atrae a muchos equipos con propuestas similares (video + música); ganar exige pulido sonoro y rigor del mapeo. **Potencial: 3/5.**

## 9. Veredicto en 3 líneas
Reto de menor riesgo técnico y de menor esfuerzo (~40 h-persona), cabe cómodamente en 30 h y encaja con el fullstack más dos perfiles creativos. Su techo competitivo depende del pulido sonoro y la accesibilidad, no de la ingeniería; no tiene enfoque local GAMC.
Riesgo principal: sonido poco convincente o ambigüedad sobre qué significa "emparejar fotogramas EIC con sonificación en tiempo real".

## Fuentes
- https://www.spaceappschallenge.org/2026/challenges/the-earth-information-jukebox/ (contenido vía https://api.spaceappschallenge.org/graphql)
- https://svs.gsfc.nasa.gov/gallery/earth-information-center y https://svs.gsfc.nasa.gov/api/40467 (galería EIC)
- https://earth.gov/about y https://www.nasa.gov/news-release/nasa-holds-ribbon-cutting-for-new-earth-information-center (EIC: nueve áreas, socios, hyperwall)
- https://openveda.cloud/api/stac/ (VEDA STAC, 247 colecciones)
- https://earth.gov/ghgcenter/api/stac/ (US GHG Center STAC)
- https://www.npmjs.com/package/tone (Tone.js) y https://pypi.org/project/astronify/ (Astronify) — versiones verificadas por registry
- Búsquedas: precedentes de sonificación (Devpost "Cosmic Sonification", Space Apps 2015 "Can You Hear Me Now", Warsaw UT 2023: https://eng.pw.edu.pl/News/An-app-that-allows-you-to-hear-images-from-space)

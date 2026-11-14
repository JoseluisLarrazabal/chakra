# Investigación de viabilidad — Abandoned but not Forgotten: Storytelling about NASA's Discarded Equipment on the Moon and Mars

Fecha de la investigación: 2026-10-08. Nota de método: la página oficial del reto es una SPA (Next.js) y el fetch normal falla por certificado; el texto oficial se obtuvo consultando la API GraphQL pública que usa la propia página (campos `detailsContent` y `resourcesTabContent`). **La pestaña Resources del reto devuelve vacío en la API (no verificado en el sitio renderizado: puede que se publique más material antes del evento).**

## 1. Qué hay que entregar realmente
Texto oficial (resumido fielmente): desde los años 60 NASA dejó hardware en la Luna, Marte y el espacio profundo (rovers e instrumentos que terminaron su misión, sondas que siguen alejándose). El reto es **contar la historia de "algo o todo" ese equipo para introducir a estudiantes (school-age space enthusiasts) al hardware y a la ciencia que hizo posible**. Skills etiquetadas por la organización: Astrophysics, Planets & Moons, Space Exploration. Dificultad en el listado local: Fácil–Intermedio.

No hay requisito técnico explícito: es un reto de **comunicación/educación**. Eso mueve el listón hacia contenido, narrativa y diseño, no hacia ingeniería.

- **MVP defendible en 30 h:** un sitio web de scrollytelling en español (y EN) con 8–12 objetos curados (p. ej. etapas de descenso Apollo, LRV, Surveyor, Luna-impactos NASA/otros solo como contexto, Viking 1/2, Spirit, Opportunity, Ingenuity, Voyager/Pioneer como "deep space") con: para qué sirvió, qué ciencia hizo, estado actual, coordenadas, imagen real (LROC/NASA), y un mapa/globo con los puntos. Una "línea de tiempo + mapa" es suficiente.
- **Versión ideal:** globo 3D lunar y marciano navegable con teselas reales (NASA Trek), cámara que vuela a cada sitio, comparación "antes/después" con imágenes LROC, modo quiz, audio narrado, ficha por objeto con modelo 3D NASA.
- **Qué esperan los jueces (inferido, no verificado contra rúbrica 2026):** relevancia para el reto, creatividad, precisión científica, impacto/usabilidad para el público objetivo, calidad de la presentación. En un reto de storytelling el juicio será sobre **la historia y el pulido**, no sobre el código.

## 2. Datos
| Dataset / Fuente de contenido | Formato | Tamaño aprox. | Acceso | Verificado? |
|---|---|---|---|---|
| NSSDCA – Lunar artifact impacts (tabla de objetos que impactaron la Luna, con fecha, coordenadas, "imaged by LRO") `nssdc.gsfc.nasa.gov/planetary/lunar/lunar_artifact_impacts.html` | HTML (tabla) | decenas de filas | Libre, sin cuenta; hay que scrapear/transcribir | Parcial: la URL existe y lista impactos tempranos (Luna 2…, Ranger, Surveyor, Apollo S-IVB/ascent stages con lat/lon). No pude leer la página completa; la URL `lunar_artifacts.html` que probé dio 404 |
| Coordenadas de etapas Apollo (ascenso/S-IVB) | tabla HTML (tercero: apollomaniacs.com) | ~20 filas | Libre | Parcial: ejemplos extraídos (Apollo 12 ascent 3.94S 21.20W; Apollo 14 3.42S 19.67W; Apollo 15 26.36N 0.25E; Apollo 17 19.96N 30.50E). Apollo 11 y 16 "sitio desconocido". Verificar contra NSSDCA antes de publicar |
| LROC (Lunar Reconnaissance Orbiter Camera) imágenes de sitios Apollo/Surveyor/Luna (ASU) | JPG/TIFF/mosaicos | MB por imagen; NAC ≈ 0.5–1.5 m/px | Libre; NASA imagery generalmente dominio público (revisar crédito ASU/NASA/GSFC) | Parcial: ASU/NASA confirman LROC imaginó 5 de 6 sitios Apollo en jul 2009 (~1.2 m/px; la etapa de descenso ocupa ~4 px y se ve por su sombra). Hay imágenes posteriores de mayor resolución (no verificado en detalle) |
| NASA SVS "Apollo Landing Sites, with Shadows" (svs.gsfc.nasa.gov/3620) | imágenes/video | MB | Libre | Sí (aparece en búsqueda; contenido no auditado) |
| NASA Moon Trek / Mars Trek (trek.nasa.gov) – teselas WMTS/WMS de globo | teselas imagen / servicios OGC | GB en total, se consumen bajo demanda | Libre | No verificado (conocimiento previo). Con wifi mediocre: **cachear localmente** las teselas necesarias |
| Contenido de Mars: Viking 1/2 (1976), Spirit/Opportunity (MER), Ingenuity (fin de misión ene 2024), Perseverance (hardware dejado: pieza de aterrizaje, paracaídas, backshell) | páginas NASA/JPL, PDS | KB–MB | Libre | No verificado (conocimiento previo; confirmar cada dato con página oficial) |
| Modelos 3D NASA (nasa3d.arc.nasa.gov / science.nasa.gov/3d-resources) | glTF/GLB/STL | 1–50 MB c/u | Libre | No verificado el estado actual del repositorio |

**Preprocesamiento / curaduría:** el 90 % del coste es **curar contenido** (elegir 8–12 objetos, escribir fichas precisas en lenguaje de estudiante, verificar cada dato, conseguir 1–2 imágenes con crédito por objeto). Estimado 15–25 h-persona de investigación y escritura. El tratamiento geoespacial es trivial (lat/lon a un mapa).

## 3. Stack y atajos
- **Scrollytelling:** React/Next o Astro + **scrollama** / GSAP ScrollTrigger / Framer Motion. Para el fullstack senior es terreno conocido.
- **Mapa/globo:** MapLibre GL (mapa plano con proyección globo) o **CesiumJS** (globo 3D; la Luna requiere configuración de elipsoide y proveedor de imágenes propio) o **three.js + textura LROC/LOLA** (esfera con textura equirectangular y marcadores; lo más barato y controlable). Recomendación: three.js/react-three-fiber con una textura lunar de baja resolución (2–8k) + puntos clicables; fallback mapa 2D.
- **Assets:** NASA imagery es en general libre de derechos de autor (excepto cuando se acredita a terceros; revisar guía de uso de medios NASA). Modelos 3D NASA para LRV / lander / Voyager.
- **Audio/narración:** opcional; TTS local para evitar depender de red.
- **Precedentes:** Space Apps ha tenido retos de storytelling/visualización (p. ej. 2023 "Moonquake Map" ganó mejor uso de ciencia; no es el mismo tipo). Proyectos como "Eyes on the Solar System" (NASA/JPL) y "Apollo in Real Time" (apolloinrealtime.org) son la vara de comparación (existencia conocida, no verificada hoy). Qué reutilizar: texturas Trek, datos NSSDCA, modelos 3D NASA.
- **Offline-first:** empaquetar todos los assets en el build (el wifi del evento puede fallar).

## 4. Conocimiento de dominio requerido
Poco, pero **la precisión importa**: distinguir lo que NASA *dejó* (etapas de descenso, LRV, instrumentos ALSEP, retrorreflectores, banderas) de lo que *impactó* (etapas de ascenso, S-IVB, sondas Ranger/LCROSS) de lo que está *funcionando* (retrorreflectores LRRR, que siguen en uso: no verificado hoy) y de lo que *sigue viajando* (Voyager, Pioneer). Evitar errores típicos: "las banderas siguen en pie" (varias se ven en LROC, otras no; no verificado), Ingenuity no está "perdido": completó misión tras daño en rotor (ene 2024). Curva de aprendizaje: 3–5 h de lectura. No requiere teledetección ni astrofísica. Cuidado con el caso sensible "no confundir con lunar landing hoax": tono neutro.

## 5. Riesgos
- **Resultado genérico / ya visto** — probabilidad **alta**, impacto **alto**. "Mapa de basura espacial lunar" y "viaje por las misiones Apollo" son ideas obvias; muchos equipos harán una timeline.
- **Datos incorrectos publicados** (coordenadas, fechas, estados) — media, alto (credibilidad científica).
- **Globo 3D que consume el tiempo** (shaders, texturas, rendimiento en el portátil del evento) — media, medio. Mitigar: three.js simple, 2D de respaldo.
- **Wifi del evento** (teselas/imágenes remotas) — media, medio. Mitigar: assets locales.
- **Derechos de imagen** (ASU/terceros) — baja, medio.
- **Falta de pulido de escritura/diseño** si no hay quien escriba bien para estudiantes — media, alto: es lo que el jurado verá.

## 6. Estimación de esfuerzo del MVP
| Tarea | Quién | Horas-persona |
|---|---|---|
| Definir historia/ángulo, lista de 8–12 objetos, guion | Equipo (2 no técnicos + fullstack 1 h) | 5 |
| Investigar y redactar fichas verificadas (es/en) | 2 no técnicos | 14 |
| Reunir imágenes/crédito/modelos 3D, optimizar | 1 no técnico | 5 |
| Estructura web, scrollytelling, diseño responsivo | Fullstack | 12 |
| Globo/mapa interactivo con marcadores | Fullstack | 10 |
| Diseño visual (identidad, tipografía, ilustraciones) | 1 no técnico (diseño) | 8 |
| Contenido interactivo extra (quiz, "¿qué sobrevive?") | Fullstack + 1 | 6 |
| QA, contenido en 2 idiomas, accesibilidad | 1 no técnico | 5 |
| Video/pitch y demo | Equipo | 8 |
| Colchón (integración, bugs) | Todos | 7 |
| **Total** | | **≈ 80 h** |

¿Cabe en 30 h con 3 personas (≈ 90 h brutas, ≈ 70 h útiles tras dormir/pausas)? **Sí, justo.** Recortes: sin quiz, sin 3D real (mapa 2D + fotos), 8 objetos en vez de 12, un solo idioma (español) con inglés solo en pitch.

## 7. Puntajes de dificultad (1 = fácil, 5 = muy difícil)
- Esfuerzo/tiempo MVP: **2** — mucho contenido y diseño, poco código nuevo.
- Acceso y manejo de datos: **2** — datos libres y pequeños; solo curar y verificar (NSSDCA, LROC).
- Complejidad técnica: **2** — scrollytelling y marcadores; el globo 3D la sube a 3 si se intenta.
- Conocimiento de dominio: **2** — historia espacial divulgativa, exige precisión, no experticia.
- Riesgo/incertidumbre: **3** — bajo riesgo técnico, alto riesgo de resultado genérico y de errores factuales.
- Encaje con el perfil del equipo (1 = encaja perfecto): **1** — web senior + dos personas de contenido/diseño/pitch encajan casi perfecto.

## 8. Potencial competitivo (1–5)
**2/5.** Es el tipo de reto "fácil" que atrae a muchos equipos; la mayoría entregará una línea de tiempo o un mapa con fotos. Diferenciarse exige una **voz narrativa fuerte, un concepto de historia (p. ej. "cartas de objetos abandonados que se cuentan a sí mismos", o "arqueología del futuro" con LROC antes/después) y un pulido visual alto**. Impacto local: versión en español para colegios bolivianos es un ángulo **real pero modesto** (hay valor educativo en español; la conexión con Cochabamba/Bolivia es forzada salvo que se incluya el quechua o un módulo con docentes). Factor wow: un vuelo cinematográfico a los sitios con imágenes LROC puede impresionar, pero el wow depende casi del todo de la ejecución visual.

## 9. Veredicto en 3 líneas
Viable con holgura técnica: cabe en 30 h ("justo" por el volumen de contenido), y encaja muy bien con el perfil del equipo.
El riesgo real no es técnico sino de **diferenciación y precisión factual**; si el equipo no tiene a alguien que escriba y diseñe muy bien, termina genérico.
Recomendable solo si se elige un ángulo narrativo propio y se verifica cada dato; como "reto seguro" es de los que menos probabilidad tiene de fallar, pero también de los que menos probabilidad tiene de ganar.

## Fuentes
- Texto oficial vía API: https://api.spaceappschallenge.org/graphql (consulta `pageByPath` sobre https://www.spaceappschallenge.org/2026/challenges/abandoned-but-not-forgotten-storytelling-about-nasas-discarded-equipment-on-the-moon-and-mars/)
- https://nssdc.gsfc.nasa.gov/planetary/lunar/lunar_artifact_impacts.html (existencia/extractos vía búsqueda)
- https://www.apollomaniacs.com/apollo/locations_lm_table_e.htm (tercero, coordenadas)
- https://the-moon.us/wiki/Anthropogenic_Sites_on_the_Moon y https://the-moon.us/wiki/Landing-crash_site_images_from_LRO
- https://news.asu.edu/20090717_LROCapollo y https://scienceblog.com/lrocs-first-look-at-the-apollo-landing-sites/
- https://svs.gsfc.nasa.gov/3620/
- https://www.spaceappschallenge.org/2025/awards/global-winners (no leído completo)

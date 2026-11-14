# Plan — NASA Space Apps Challenge Cochabamba 2026: extracción + ranking de dificultad

## Contexto
CTO quiere elegir reto para Space Apps Cochabamba (14–15 nov 2026, FEXCO, ~30 h efectivas, presencial).
Pide: carpeta raíz, 1 subcarpeta por reto con toda la info, investigación de factores de viabilidad, y PDF
en raíz rankeando del más fácil al más difícil.

**Corrección de premisa:** NO todos los retos son "enfocados a Cochabamba". La página lista 14 retos
**globales oficiales de NASA**; solo 4 (#1, #2, #3, #4) tienen "enfoque local" opcional del GAMC
(microclimas urbanos / visualizador distrital, alerta temprana en cuencas, agrotecnología+agua,
armonización de incendios). Los datos locales de esos enfoques figuran como "se publicarán cuando
estén disponibles" — hoy no existen. El ranking lo refleja (dependencia de datos no publicados = riesgo).

**Perfil de equipo para rankear:** 3 personas; CTO fullstack senior. Los otros 2 sin perfil declarado
→ asumir no-expertos en teledetección/astrofísica/Python científico (supuesto explícito en el PDF).

## Estructura de salida
`/home/shadowfreak/Documents/nasa Space apps Challenge cochabamba 2026/`
- `README.md` — índice: evento, reglas, fechas, tabla de retos con link a carpeta, nota de premisa.
- `ranking-dificultad.pdf` — entregable final.
- `docs/plan-ranking.md` — copia de este plan (regla 8) + `docs/ranking-fuente.md` (fuente del PDF).
- `NN-slug/` × 14 (orden de la página), cada una con:
  - `README.md` — datos de la página local (categoría, nivel declarado, enfoque local GAMC si aplica,
    estado de datos locales) + texto **completo** del reto oficial NASA (summary, objectives, background,
    potential considerations, resources con todos los links), en inglés original + resumen en español.
  - `investigacion.md` — factores de viabilidad con evidencia y fuentes (plantilla abajo).

Retos (slug NASA): be-an-earth-system-trend-detective · dancing-with-the-sars · field-shift-adapting-farms-with-nasa-data ·
harmonization-of-modis-and-viirs-hot-spots · abandoned-but-not-forgotten-… · build-a-junior-astronaut-mission-trainer ·
clps-lunar-mission-browser · create-health-monitoring-software-for-astronauts-… · flame-in-freefall-… ·
identify-earth-locations-that-analog-… · interplanetary-survival-guide-martian-map · planet-x-and-spherex ·
space-mission-design-game · the-earth-information-jukebox.

## Plantilla `investigacion.md` (idéntica para los 14, para poder comparar)
1. Qué hay que entregar realmente (MVP mínimo defendible en 30 h vs. versión ideal).
2. Datos: dataset(s) exactos, formato (HDF5/NetCDF/GeoTIFF/FITS/CSV/API), tamaño, acceso (API, Earthdata
   login, cloud COG/STAC, descarga masiva), latencia; cobertura de Cochabamba si aplica. Verificado o "no verificado".
3. Stack/librerías existentes que acortan (p. ej. earthaccess, xarray, rasterio, FIRMS API, astroquery,
   SPICE/skyfield, three.js, Tone.js) y precedentes open-source / ganadores Space Apps similares.
4. Conocimiento de dominio requerido (qué hay que entender para no hacer el ridículo ante jueces).
5. Riesgos: datos pesados vs. wifi del evento, auth, procesamiento, datos locales no publicados, ambigüedad del reto.
6. Estimación horas-persona del MVP desglosada; qué puede hacer el fullstack vs. qué requiere a los otros 2.
7. Puntaje bruto 1–5 por factor (rúbrica abajo) con 1 línea de justificación cada uno.
8. Potencial competitivo (diferenciación, impacto local, "wow" en demo) — aparte de dificultad.

## Rúbrica (deep thinking del chairman, inline — sesión es Opus)
Dificultad ponderada (1=fácil, 5=difícil):
- Esfuerzo/tiempo MVP en 30 h con 3 personas — 25 %
- Acceso y manejo de datos (formato, tamaño, auth, preprocesamiento) — 20 %
- Complejidad técnica (algoritmos, geoespacial, 3D, ML, efemérides) — 20 %
- Conocimiento de dominio científico — 15 %
- Riesgo/incertidumbre (datos no publicados, dependencias externas, red del evento) — 10 %
- Encaje con el perfil (fullstack senior + 2 sin perfil) — 10 % (invertido: buen encaje = baja dificultad)
Potencial competitivo (impacto local Cochabamba, originalidad, demo) — columna aparte, NO entra al orden.

## Ejecución (chairman Opus orquesta; subagentes Sonnet hacen lectura/escritura masiva — regla 1)
1. **Extracción (1 Sonnet, `general-purpose`, model sonnet):** crear carpeta raíz + 14 subcarpetas; `curl` del
   HTML/JS de spaceappschallenge-cbba.com (por si hay modales/detalle por reto no visibles en markdown) +
   WebFetch de las 14 páginas NASA (texto completo, todos los resources). Escribir los 14 `README.md` + `README.md` raíz.
   Prohibido resumir el texto oficial: verbatim.
2. **Investigación (5 Sonnet en paralelo, ~3 retos c/u, agrupados por afinidad):**
   A) Tierra: #1 trend detective, #4 MODIS/VIIRS, #14 jukebox ·
   B) #2 SAR/NISAR, #3 Field Shift, + contexto Cochabamba (datos GAMC/SENAMHI/SIRH, ganadores Space Apps Bolivia previos, criterios de jueces NASA) ·
   C) Luna/Marte: #7 CLPS, #10 análogos, #11 mapa marciano ·
   D) Educativos/juego: #5 abandoned, #6 junior astronaut, #13 mission design game ·
   E) #8 salud astronautas, #9 flame in freefall, #12 SPHEREx.
   Cada uno escribe `investigacion.md` con la plantilla, citando fuentes; marca "no verificado" lo que no comprobó.
   Brief explícito: cero complacencia, no inflar facilidad, verificar tamaños/acceso reales de datos.
3. **Síntesis (chairman):** leer los 14 `investigacion.md`, auditar puntajes (corregir sesgos de subagentes),
   aplicar rúbrica, decidir orden final, escribir `docs/ranking-fuente.md`: resumen ejecutivo, supuestos,
   rúbrica, tabla ranking (puntaje total + por factor + potencial), ficha por reto (por qué ese puesto,
   MVP sugerido, trampa principal), recomendación final honesta.
4. **PDF (1 Sonnet):** generar `ranking-dificultad.pdf` desde `ranking-fuente.md` (skill `anthropic-skills:pdf`;
   HTML+CSS → PDF con weasyprint/chromium headless o reportlab según lo instalado). Tabla legible, tildes OK.
5. **Verificación (chairman):** leer el PDF (Read con pages), contar 14 carpetas con 2 archivos c/u, spot-check
   3 READMEs contra la página NASA, confirmar que el orden del PDF = tabla de `ranking-fuente.md`.

Sin git (Documents no es repo; no se pidió) → no aplican reglas 2–4 de commit/PR. Revisión de código no aplica
(el único código es el script de PDF, en scratchpad, descartable).

## Verificación final
- `find "<raíz>" -maxdepth 2 | sort` → 14 dirs, cada uno `README.md` + `investigacion.md`.
- PDF abre, N páginas, 14 retos en orden ascendente de dificultad, supuestos y fuentes presentes.
- Ningún link roto evidente en resources (spot-check).

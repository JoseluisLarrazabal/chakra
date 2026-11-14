# Contexto Cochabamba / Space Apps 2026 — datos locales, precedentes, jueces y reglas

Investigado el 2026-10-08. Lo que no pude verificar está marcado "(no verificado)".

## (a) Fuentes de datos locales abiertas (probadas con curl el 2026-10-08)

| Fuente | URL | Estado | Utilidad |
|---|---|---|---|
| Portal de Datos Abiertos Bolivia (CKAN) | https://datos.gob.bo (API: `/api/3/action/package_search`) | Funciona (200). Solo **43 datasets**; búsquedas "clima", "precipitacion", "cuenca" = 0 resultados; "cochabamba" = 1 (proyectos de inversión comunitaria rural MDRyT 2011-2015, CSV); "agricola" = 2 (proyectos, no cultivos) | Muy baja para ciencia de datos |
| GeoSINAGER (Defensa Civil, geoportal GeoNode/GeoServer) | https://geosinager.defensacivil.gob.bo | La web responde (200); la API `/api/v2/datasets` devolvió **0 datasets** y el WMS GetCapabilities solo 5 KB sin capas listadas (probablemente requiere login/otro endpoint) | Potencialmente útil (amenazas), **no confirmado accesible** |
| SENAMHI | https://senamhi.gob.bo/index.php (secciones: hidrologia/alertas, hidrologia/boletin-hidrologico, hidrologia/repositorio-pronostico, clima/monitoreo-climatico, meteorologia/pronostico) | Funciona (200). Productos son boletines/pronósticos; **no encontré descarga de series de estaciones ni API pública**. Series históricas = solicitud formal a SENAMHI | Datos de estación probablemente por solicitud (no verificado) |
| INE — Archivo Nacional de Datos (ANDA) | https://anda.ine.gob.bo/index.php ; https://www.ine.gob.bo | Funciona (200). Catálogo con Estadísticas Agrícolas por Campaña, Censo Agropecuario 2013, Encuesta Agropecuaria 2015 (microdatos), meteorología mensual de SENAMHI | Útil para contexto agrícola/demográfico; descarga municipal no confirmada |
| Alcaldía de Cochabamba (GAMC) | https://cochabamba.bo | Responde 200 pero es SPA (requiere JavaScript); no pude listar geoportal/datos abiertos. `www.gamc.gob.bo` pertenece a **otro municipio (Caraparí)**, no usar | No verificado; los datos GAMC del reto (torrenteras, 60 incidentes, cartografía) "se publicarán cuando estén disponibles" según la página del evento — hoy no existen |
| GeoBolivia (`geo.gob.bo`, `geobolivia.gob.bo`) | — | **No resuelve DNS / inaccesible** desde esta máquina | Descartar o reintentar |
| SIRH / MMAyA (`sirh.mmaya.gob.bo`, `sirh.gob.bo`), OAP MDRyT (`oap.minmaya.gob.bo`), `sinager.gob.bo` | — | Inaccesibles (sin respuesta) | Descartar o reintentar |
| OpenStreetMap Cochabamba | https://wiki.openstreetmap.org/wiki/Cochabamba | Comunidad local activa (calles, ríos, etc.) | Mapa base abierto fiable |
| NASA/Global sin login: NASA POWER, SoilGrids REST, CHIRPS | power.larc.nasa.gov, rest.isric.org, data.chc.ucsb.edu | Funcionan | Sustituyen datos locales para clima/suelo |

Conclusión: **no cuenten con datos abiertos municipales/nacionales utilizables el día del evento**; planifiquen con datos globales y, si quieren un enfoque GAMC, contacten a la organización local ya para saber si publicarán los datasets.

## (b) Participantes/ganadores previos de Space Apps en Bolivia/Cochabamba

- **2024 y 2025: no encontré resultados de Bolivia/Cochabamba** (búsqueda web y revisión de las páginas oficiales de nominados/ganadores 2025; ninguna mención de Bolivia/Cochabamba en el texto recuperado — la extracción pudo ser parcial, **no verificado**). Revisar manualmente https://www.spaceappschallenge.org/2025/awards/global-nominees/ y las páginas de 2023/2024.
- Ediciones antiguas (sitios archivados):
  - 2014 Cochabamba: locales Marte (1º, People's Choice, nominado "Best Use of Hardware"), RoboScope (2º, nominado "Best Use of Data"), Spagreem (3º). Fuente: https://2014.spaceappschallenge.org/location/cochabamba/
  - 2015: The Skywalker Project (1º), Space-Craft (2º), FertyBot (People's Choice). Fuente: https://2015.spaceappschallenge.org/location/cochabamba/
  - 2017: 9 equipos, ~67 participantes; 2018: 17 equipos (sede listaba sección de nominados globales; nombres no recuperados). https://2017.spaceappschallenge.org/locations/cochabamba, https://2018.spaceappschallenge.org/locations/cochabamba ; nota de prensa: https://www.lostiempos.com/tendencias/tecnologia/20181004/hackaton-nasa-desafia-crear-soluciones-innovadoras
  - 2021 hubo locales en Bolivia vecinos (Rocha/Salto son Uruguay, no Bolivia).
- Patrón: proyectos locales premiados fueron hardware/robótica y apps; no hay evidencia verificada de un ganador global de Bolivia. Anecdótico: en ediciones globales ganan proyectos con impacto local claro (p. ej. "Landslide Detection Squad", Perth, ganador global en "Local impact").

## (c) Criterios de evaluación y proceso de premios

- **Criterios (5)**: Impact, Creativity, Validity, Relevance, Presentation. Verificado en la guía de envío 2022 (PDF oficial) y reproducido por fuentes de eventos locales; **la guía 2026 aún no está publicada** — según el FAQ oficial saldrá el **13-nov-2026** (Project Submission Guide y Judging & Awards Guide). Definiciones (Sarawak FAQ, tercera fuente): Impact = tamaño del problema y a cuánta gente ayuda; Creativity = novedad vs. mejora incremental; Validity = ¿es científicamente sólida y funcionaría en el mundo real?; Relevance = ¿responde al reto elegido y es técnicamente factible?; Presentation = ¿cuenta bien el reto, la solución y por qué importa? Una versión de 2024 usa "influence" en lugar de "impact" (no verificado). Criterios cambian entre años (2014: impact, creativity, product, sustainability, presentation).
- **Proceso**: cada evento local (y el Universal Event) juzga y elige los **Global Nominees**; luego expertos de NASA y agencias socias seleccionan **Global Finalists y Honorable Mentions**, y de ahí los **Global Winners**. Calendario 2026 (FAQ oficial): hackathon 14-15 nov; Global Nominees/Finalists/Honorable Mentions anunciados en **dic-2026**; Global Winners en **ene-2027**. Se envía por la página del equipo en spaceappschallenge.org, "según la hora de cierre de tu evento local". En 2025: >1 290 nominados (fuente: página oficial/otra), 10 ganadores globales (secundaria, no verificado). Todos los participantes que envían reciben certificado.
- **Elegibilidad** (tradición histórica, 2014): proyectos "Create your own challenge" no pasan a juicio global; el código debía ser público (no verificado para 2026; confirmar en la guía del 13-nov).

## (d) Reglas sobre trabajo previo al hackathon

- **El FAQ oficial 2026 dice textualmente:** *"Teams are not allowed to begin working on the challenges prior to the hackathon."* (sección "What are the challenges?"). Los resúmenes salen 17-sep, los challenge statements completos el **28-oct**, y se puede formar equipo antes (Team Formation Guide 17-sep).
- Interpretación (no verificada con la organización): es seguro **hacer antes** lo que no es "trabajar el reto": crear cuentas (Space Apps, Earthdata/ASF), formar equipo, instalar y probar entornos/librerías genéricas, repasar documentación, acordar roles, plantillas de proyecto vacías. **Lo arriesgado**: llegar con código, pipelines, datos procesados o prototipo específicos del reto. Que no haya sanción documentada no significa que sea legal; los jueces locales pueden preguntar. Recomendación: **escribir a la Local Lead de Cochabamba** (contacto en la página del evento) y pedir confirmación por escrito sobre qué se permite (cuentas, kits de utilidades, reutilización de código propio genérico).
- Términos y condiciones: https://www.spaceappschallenge.org/legal/ (no leídos completos en esta sesión).
- Menores de 18: requieren registro/acompañamiento de tutor (FAQ). Sin límite de tamaño de equipo encontrado en el FAQ (no verificado en Team Formation Guide).

## Fuentes

- https://www.spaceappschallenge.org/resources/participant-faqs/
- https://www.spaceappschallenge.org/2025/awards/ y /global-nominees/, /global-winners/, /global-finalists/
- https://spaceapps-prod.s3.amazonaws.com/media/documents/Space_Apps_2022_Project_Submission_Guide.pdf (vía resultados de búsqueda)
- https://spaceappssarawak.com/faqs/
- https://datos.gob.bo ; https://geosinager.defensacivil.gob.bo ; https://senamhi.gob.bo/index.php ; https://anda.ine.gob.bo ; https://cochabamba.bo
- https://2014.spaceappschallenge.org/location/cochabamba/ ; https://2015.spaceappschallenge.org/location/cochabamba/ ; https://2017.spaceappschallenge.org/locations/cochabamba ; https://2018.spaceappschallenge.org/locations/cochabamba
- https://archive.gaiaresources.com.au/landslide-detection-squad-wins-nasa-space-apps-challenge/index.html

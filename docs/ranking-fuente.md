# NASA Space Apps Challenge Cochabamba 2026 — Ranking de dificultad de los 14 retos

**Del más fácil al más difícil de implementar, para nuestro equipo y nuestras condiciones.**
Fecha del análisis: 8 de octubre de 2026 · Evento: 14–15 de noviembre de 2026, FEXCO (Pabellón Kanata), Cochabamba.

---

## 1. Resumen ejecutivo

- **Más fáciles:** The Earth Information Jukebox (14), Abandoned but not Forgotten (05) y Health Monitoring for Astronauts (08). Se pueden terminar casi seguro, pero son los que más equipos van a elegir y los que menos se distinguen. Lo difícil ahí es el contenido y el diseño, no el código.
- **Más difíciles:** Dancing with the SARs (02) y Planet X & SPHEREx (12). Son datos científicos pesados (HDF5 de 2–13 GB por escena, FITS de ~72 MB por imagen), dependen de servicios externos y del wifi del evento, y la regla oficial prohíbe trabajar el reto antes del hackathon.
- **Mejor relación dificultad/potencial para este equipo:** **Harmonization of MODIS and VIIRS Hot Spots (04)**. Es de dificultad media (6.º puesto) y tiene el mayor potencial competitivo junto con 10 y 12. Tiene enfoque local oficial del GAMC, datos tabulares (CSV de FIRMS) que encajan con un fullstack, y un problema real de Cochabamba (incendios en el Tunari, chaqueos de agosto a octubre).
- **Alternativa sin depender de datos locales:** Interplanetary Survival Guide: Martian Map (11). Es el más fácil de repartir entre 3 personas y luce mucho en la demo.
- **Advertencia principal:** a hoy NASA solo publicó el **resumen** de cada reto. El enunciado completo y los recursos salen el **28 de octubre de 2026**. Este ranking hay que **revisarlo ese día**: si NASA agrega requisitos o datasets obligatorios, el orden puede cambiar.

## 2. Supuestos (si alguno es falso, el ranking cambia)

1. **Equipo de 3.** Uno es fullstack senior: web, backend, TS/JS y Python general, sin especialidad en teledetección, GIS, astrofísica ni ML. De los otros dos no se declaró perfil; se asume que no son expertos técnicos y que cubren diseño, contenido, investigación guiada, QA y pitch.
2. **~30 h de reloj** (sáb 09:00 → dom 15:00). Descontando sueño y presentaciones, quedan unas **22–24 h productivas por persona**: unas 70 h-persona en total. El factor limitante real es que **un solo integrante escribe código serio**: cualquier reto cuyo camino crítico de código pase de ~22 h no cabe sin recortes.
3. **Wifi del evento mediocre.** No se puede contar con descargar varios GB en vivo.
4. **Regla oficial (FAQ 2026):** *"Teams are not allowed to begin working on the challenges prior to the hackathon."* Formar equipo, crear cuentas (Earthdata, FIRMS MAP_KEY) e instalar herramientas genéricas es seguro. Llegar con código, pipelines o datos procesados del reto no lo es. **Hay que confirmarlo por escrito con la Local Lead.**
5. **Premisa corregida:** de los 14 retos, **solo 4 tienen enfoque local de Cochabamba** (01, 02, 03 y 04, con enfoques opcionales definidos por el GAMC). Los otros 10 son retos globales de NASA sin adaptación local. Además, los datos locales del GAMC figuran como "se publicarán cuando estén disponibles": hoy no existen.

## 3. Metodología

Cada reto lo investigó un agente aparte con una plantilla común: datos reales (formato, tamaño, acceso, verificados con consultas HTTP donde se pudo), herramientas, conocimiento de dominio, riesgos, horas-persona y puntajes 1–5. Después **auditamos y recalibramos los puntajes** con un criterio único. El cambio principal fue el esfuerzo, que ahora se mide por horas-persona *y* por la carga del camino crítico del fullstack. Por eso subieron 07, 08 y 05 y bajó 13.

**Dificultad ponderada (1 = fácil, 5 = muy difícil):**

| Factor | Peso |
|---|---|
| Esfuerzo/tiempo del MVP en 30 h con 3 personas | 25 % |
| Acceso y manejo de datos (formato, tamaño, login, preprocesamiento) | 20 % |
| Complejidad técnica | 20 % |
| Conocimiento de dominio científico | 15 % |
| Riesgo/incertidumbre (datos no publicados, servicios externos, wifi, enunciado incompleto) | 10 % |
| Encaje con el perfil del equipo (1 = encaja perfecto) | 10 % |

El **potencial competitivo** (1–5) va aparte y **no altera el orden**. Mide diferenciación frente a otros equipos, ángulo local real y efecto en la demo.

## 4. Ranking (de más fácil a más difícil)

| # | Reto | Esf. | Datos | Téc. | Dom. | Riesgo | Encaje | **Dificultad** | Potencial | ¿Cabe en 30 h? |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 14 · The Earth Information Jukebox | 2 | 2 | 2 | 2 | 3 | 2 | **2,10** | 3 | Sí |
| 2 | 05 · Abandoned but not Forgotten | 2,5 | 2 | 2 | 2 | 3 | 1 | **2,13** | 2 | Sí (justo en contenido) |
| 3 | 08 · Health Monitoring for Astronauts | 2,5 | 2 | 2 | 3 | 2 | 1 | **2,18** | 2 | Sí |
| 4 | 11 · Interplanetary Survival Guide: Martian Map | 3 | 2 | 3 | 3 | 2,5 | 2 | **2,65** | 3 | Sí |
| 5 | 06 · Junior Astronaut Mission Trainer | 3 | 2 | 3 | 3 | 3 | 2 | **2,70** | 3 | Justo |
| 6 | 04 · Harmonization of MODIS and VIIRS Hot Spots | 3 | 3 | 3 | 3 | 3 | 2 | **2,90** | **4** | Justo |
| 7 | 07 · CLPS Lunar Mission Browser | 3,5 | 2 | 3,5 | 3,5 | 2,5 | 2 | **2,95** | 3 | Justo |
| 8 | 09 · Flame in Freefall (IA + combustión) | 3 | 3 | 3 | 4 | 3 | 2 | **3,05** | 3 | Justo |
| 9 | 03 · Field Shift: Adapting Farms | 3,5 | 2,5 | 3 | 4 | 3 | 2 | **3,08** | 3 | Justo |
| 10 | 13 · Space Mission Design Game | 4 | 3 | 3,5 | 4 | 3,5 | 3 | **3,55** | 3 | Solo con recortes duros |
| 11 | 01 · Be An Earth System Trend Detective | 4 | 3 | 4 | 4 | 3,5 | 3 | **3,65** | 3 | Solo con recortes duros |
| 12 | 10 · Earth Analogs (Luna/Marte) | 4 | 4 | 3 | 4 | 4 | 3 | **3,70** | **4** | Solo con recortes duros |
| 13 | 12 · Planet X and SPHEREx | 4,5 | 4 | 4 | 4 | 4 | 3 | **4,03** | **4** | Solo con recortes duros |
| 14 | 02 · Dancing with the SARs (NISAR) | 5 | 5 | 4 | 4 | 4,5 | 3 | **4,40** | 3 | No, salvo MVP mínimo |

Lectura honesta de la tabla: las diferencias entre los puestos 1–3, 4–5 y 6–9 son **chicas** (≤0,2 puntos) y caen dentro del error de estimación. Hay que leerlas como **cuatro bloques**, no como un orden exacto:
- **Bloque A, bajo riesgo (1–3):** 14, 05, 08.
- **Bloque B, medio-bajo (4–5):** 11, 06.
- **Bloque C, medio (6–9):** 04, 07, 09, 03.
- **Bloque D, alto (10–14):** 13, 01, 10, 12, 02.

## 5. Ficha por reto

### 1. The Earth Information Jukebox (14) — Dificultad 2,10 · Potencial 3
- **Por qué es el más fácil:** los datos (galería del Earth Information Center en SVS y colecciones VEDA) son públicos, livianos y sin login. El núcleo técnico es Web Audio/Tone.js con un mapeo de valor a sonido. Unas ~40 h-persona.
- **MVP sugerido:** 2–3 visualizaciones del EIC (p. ej. temperatura global, CO₂, hielo marino) sonificadas en el navegador, con controles de reproducción y una explicación del mapeo.
- **Trampa principal:** que suene mal. La dificultad real es de diseño sonoro, no de ingeniería. Además, el reto es ambiguo ("emparejar fotogramas EIC con sonificación en tiempo real").
- **Ángulo local:** ninguno oficial. Se podría sonificar la temporada de quemas en Bolivia, pero eso se aleja del enunciado.

### 2. Abandoned but not Forgotten (05) — Dificultad 2,13 · Potencial 2
- **Por qué es fácil:** scrollytelling con datos chicos y libres (NSSDCA, imágenes LROC de sitios Apollo). El perfil del equipo encaja casi perfecto.
- **MVP sugerido:** una historia interactiva con 8–12 objetos (etapas Apollo, rovers, Viking, Ingenuity), mapa lunar y marciano, y fichas verificadas.
- **Trampa principal:** terminar en una línea de tiempo genérica (lo más probable) y cometer errores de datos. Necesita mucha curaduría (~80 h-persona estimadas, casi todas de contenido).
- **Ángulo local:** versión en español para colegios bolivianos; real, pero modesto.

### 3. Health Monitoring for Astronauts (08) — Dificultad 2,18 · Potencial 2
- **Por qué es fácil:** técnicamente es un dashboard con series temporales y reglas. Como no hay datos fisiológicos continuos públicos de astronautas, se simulan; la API de OSDR/GeneLab es abierta para contexto.
- **MVP sugerido:** monitor con baselines personales y alertas accionables pensado para una misión con latencia de comunicación ("¿qué hago ahora sin Tierra?").
- **Trampa principal:** ser "un dashboard CRUD más" entre muchos equipos, y afirmar cosas incorrectas de fisiología espacial.
- **Ángulo local:** la altitud de Cochabamba (~2.550 m) sirve para calibrar SpO₂ y frecuencia cardíaca. Venderlo como "análogo de Marte" sería forzado.

### 4. Interplanetary Survival Guide: Martian Map (11) — Dificultad 2,65 · Potencial 3 (4 si la ruta funciona en vivo)
- **Por qué está bajo:** los mapas de Mars Trek (WMTS) son públicos y sin clave (verificado), el mapa multicapa es terreno del fullstack, y el trabajo se reparte bien entre 3.
- **MVP sugerido:** mapa con 3–4 capas (relieve, pendiente, geología, termal), una ruta sugerida para una caminata segura y su perfil de elevación.
- **Trampa principal:** depender de Mars Trek en vivo con el wifi del evento, y que el DEM global (MOLA, ~463 m/píxel) sea demasiado grueso para rutas a pie. Habría que acotar a un sitio con DTM de alta resolución.
- **Ángulo local:** ninguno.

### 5. Junior Astronaut Mission Trainer (06) — Dificultad 2,70 · Potencial 3
- **Por qué está bajo:** simulación por turnos con datos públicos y pequeños: BVAD de NASA (O₂ 0,92 kg/día, 13,3 MJ/día por tripulante, verificado del PDF) y radiación RAD de Curiosity.
- **MVP sugerido:** un solo planeta, 4 recursos (energía, O₂, agua y comida), 3 eventos (tormenta de polvo, evento solar, falla) y pantalla de "por qué fallaste".
- **Trampa principal:** que el juego sea aburrido. Balance, arte y playtest son lo que siempre se subestima, y la competencia en juegos educativos es alta.
- **Ángulo local:** versión en español para escuelas; real, pero modesto.

### 6. Harmonization of MODIS and VIIRS Hot Spots (04) — Dificultad 2,90 · Potencial 4 · ★ recomendado
- **Por qué está en el medio:** los datos son tabulares (CSV de FIRMS), no rásteres pesados, así que es terreno de un fullstack. Lo delicado es el **método** de armonización: llevar ambos sensores a una grilla común de 1 km, deduplicar y calibrar MODIS (1 km) contra VIIRS (375 m) en el periodo de solape 2012–2026.
- **MVP sugerido:** serie histórica armonizada de focos de calor para el departamento de Cochabamba y el PN Tunari, calendario de temporadas críticas y comparación antes/después que haga desaparecer el "salto" de 2012.
- **Trampa principal:**
  - El archivo histórico de FIRMS se entrega **por email** (asíncrono). Con la regla de no pre-trabajar, el plan B es la API con MAP_KEY (pedir la clave antes es solo crear una cuenta).
  - Suomi NPP deja de entregar productos el **1-nov-2026** (aviso de NASA Earthdata). El histórico sigue disponible y NOAA-20/21 continúan, pero conviene mencionarlo en la presentación.
- **Ángulo local:** **el más fuerte de los 14**. Tiene enfoque oficial del GAMC ("Armonización Satelital para Monitoreo de Incendios") y un problema conocido por el jurado local.

### 7. CLPS Lunar Mission Browser (07) — Dificultad 2,95 · Potencial 3
- **Por qué está en el medio:** JPL Horizons acepta un observador sobre la Luna sin clave (verificado) y los kernels SPICE pesan ~46 MB. Pero hay que entender frames lunares, libración y visibilidad directa con la Tierra, y la carga de código es casi toda del fullstack (~45 h de las ~68 h-persona).
- **MVP sugerido:** 4–6 sitios CLPS con gráfico de elevación del Sol y de la Tierra en el tiempo, horas de luz y ventanas de comunicación directa.
- **Trampa principal:** mostrar un horizonte plano. Sin topografía LOLA (115 MB a 1,85 GB) los jueces lo descartan en los polos. Además, la lista de misiones CLPS cambia seguido.
- **Ángulo local:** ninguno.

### 8. Flame in Freefall (09) — Dificultad 3,05 · Potencial 3
- **Por qué está en el medio:** un RAG sobre NTRS es rutina técnica (la API es abierta y da 550 resultados para la búsqueda base, verificado). Pero el dominio, combustión en microgravedad, es de especialista.
- **MVP sugerido:** dashboard con preguntas y respuestas citadas sobre los experimentos FLEX, ACME, BASS y Saffire, y un resumen estructurado de hallazgos de seguridad.
- **Trampa principal:** "insights" físicamente erróneos por alucinación del LLM, sin nadie en el equipo que los valide. El portal PSI (datos crudos) quedó sin verificar.
- **Ángulo local:** ninguno real.

### 9. Field Shift: Adapting Farms (03) — Dificultad 3,08 · Potencial 3 (4 con agrónomo local)
- **Por qué está en el medio:** NASA POWER y SoilGrids funcionan sin login (verificado). El código es un motor de reglas con un balance hídrico simple. El problema es el **dominio**: recomendar rotaciones de cultivo creíbles requiere agronomía.
- **MVP sugerido:** herramienta para el Valle Alto con 6–8 cultivos, que sugiere rotaciones según el clima de POWER y la humedad de suelo (GWETROOT como proxy).
- **Trampa principal:**
  - La celda de POWER (~50 km) que cubre Cochabamba está a 3.126 m, mientras que el valle está a ~2.550 m.
  - SoilGrids devuelve null en zona urbana.
  - Los datos agrícolas locales (INE/OAP/MDRyT) no se pudieron descargar por municipio.
  - El camino crítico del fullstack es ~30 h.
- **Ángulo local:** real. Tiene enfoque oficial del GAMC ("Agrotecnología y Gestión del Agua").

### 10. Space Mission Design Game (13) — Dificultad 3,55 · Potencial 3
- **Por qué está alto:** acoplar masa, potencia, costo y enlace de comunicaciones de forma creíble es ingeniería de sistemas espaciales. El alcance de "misión completa" no cabe en 30 h (~94 h-persona estimadas sin recortar).
- **MVP sugerido:** un solo tipo de misión (p. ej. orbitador de Marte), ~10 componentes con presupuestos reales (Discovery $450M) y un informe final de la misión.
- **Trampa principal:** que el alcance crezca sin control y que los números no resulten creíbles ante jueces técnicos.
- **Ángulo local:** material en español de ingeniería de misiones; moderado.

### 11. Be An Earth System Trend Detective (01) — Dificultad 3,65 · Potencial 3
- **Por qué está alto:**
  - Exige análisis estadístico de tendencias defendible (Mann-Kendall, pendiente de Sen, significancia) sobre series de ráster.
  - MODIS (1 km) da apenas decenas de píxeles para la mancha urbana: no alcanza para 15 distritos.
  - Landsat tiene nubes y huecos.
- **MVP sugerido:** tendencias de LST y NDVI para Cochabamba con MODIS vía STAC de Planetary Computer (verificado: tile h11v10), mapa de píxeles con tendencia significativa.
- **Trampa principal:** el enfoque local "Microclimas con IA" no es viable hoy: no hay datos de terreno del GAMC, y la red MÓNICA parece medir calidad del aire. Además, los resultados pueden salir "no significativos".
- **Ángulo local:** real (expansión urbana vs. Tunari), pero depende de datos del GAMC no publicados.

### 12. Earth Analogs Moon/Mars (10) — Dificultad 3,70 · Potencial 4
- **Por qué está alto:** es un reto científico abierto, sin respuesta correcta. Hay que **definir "similitud" de forma cuantitativa y defendible** ante geólogos. Los datos son heterogéneos y pesados en 3 cuerpos: MOLA 2,1 GB, THEMIS 22,8 GB.
- **MVP sugerido:** solo Marte y solo el altiplano boliviano. Índice de similitud con pendiente, rugosidad, albedo y clima, y validación contra análogos conocidos.
- **Trampa principal:** que el método parezca improvisado y sea fácil de demoler en preguntas.
- **Ángulo local:** **muy fuerte y real**. NASA Earth Observatory compara el Salar de Uyuni con Aureum Chaos, y NASA Ames (Cabrol) estudió los lagos del Licancabur como análogos de paleolagos marcianos. El ángulo lunar en Bolivia es débil.

### 13. Planet X and SPHEREx (12) — Dificultad 4,03 · Potencial 4
- **Por qué es de los más difíciles:**
  - Cada imagen de SPHEREx pesa ~71,6 MB (verificado en IRSA), en FITS multi-extensión con WCS espectral.
  - El servicio de cutouts dio 503 repetido el día del análisis.
  - Probablemente requiere un proxy backend por CORS.
  - La trampa conceptual: confundir el cambio por longitud de onda (filtro LVF) con el cambio en el tiempo.
- **MVP sugerido:** visor web de 2–3 campos con comparación temporal parpadeante ("blink") de un mismo objeto. Sin detección automática.
- **Trampa principal:** depender de servicios de IRSA inestables y del wifi del evento, sin poder pre-descargar.
- **Ángulo local:** ninguno real.

### 14. Dancing with the SARs (02) — Dificultad 4,40 · Potencial 3
- **Por qué es el más difícil:**
  - Hay datos NISAR reales sobre Cochabamba (verificado en ASF: 21 GCOV, 20 GSLC y 17 GUNW en 2 pistas, provisionales desde jul-2026).
  - Pero cada escena pesa **2–13 GB en HDF5**, sin recorte oficial; HyP3 todavía no procesa NISAR.
  - La física del radar en banda L, con layover y sombra en el Tunari, es de especialista.
  - El camino crítico del fullstack (~40 h) supera el reloj del evento.
- **MVP sugerido:** solo si se insiste. Una pista, 3–5 fechas, cambio por razón de retrodispersión entre dos fechas, sin InSAR.
- **Trampa principal:** pasar la mitad del hackathon descargando y leyendo HDF5 y terminar con un mapa ruidoso mal interpretado.
- **Ángulo local:** real y conmovedor (enfoque GAMC de alerta temprana en cuencas; mazamorra de Tiquipaya de 2018). Pero NISAR no puede validarlo: el evento es anterior al satélite y los 60 incidentes del GAMC no están publicados.

## 6. Recomendación final

1. **Primera opción: 04 (incendios MODIS/VIIRS).** No es el más fácil, pero es el mejor equilibrio:
   - dificultad media;
   - datos tabulares que encajan con el fullstack;
   - enfoque oficial del GAMC;
   - un problema que el jurado local conoce;
   - potencial 4/5.
2. **Segunda opción: 11 (mapa marciano)**, si se prefiere no depender de datos locales. Bajo riesgo, fácil de repartir, demo vistosa.
3. **Evitar** 02 y 12 salvo que se sume al equipo alguien con experiencia en SAR o astronomía.
4. **Evitar también 10, aunque tiene potencial 4,** salvo que alguien respalde la parte geológica.
5. **Los "fáciles" (14, 05, 08)** sirven si el objetivo es terminar con seguridad, no ganar. Para competir hace falta un ángulo propio y un pulido alto.

## 7. Pendientes antes del evento (permitidos por las reglas)

- **28-oct-2026:** leer los enunciados completos y los recursos oficiales. **Volver a correr este ranking.**
- Escribir a la Local Lead de Cochabamba para confirmar por escrito qué se puede preparar antes (cuentas, plantillas vacías, código genérico propio).
- Crear cuentas: NASA Earthdata Login, FIRMS MAP_KEY, Space Apps (sede Cochabamba).
- Revisar si el GAMC publicó los datos locales de los enfoques 01–04.
- Definir el rol de las dos personas no desarrolladoras según el reto elegido (contenido, validación, diseño, pitch).

## 8. Limitaciones de este análisis

- Las páginas oficiales solo muestran el resumen. La pestaña "Resources" está vacía en los 14 retos.
- El sitio spaceappschallenge.org tiene una cadena de certificados TLS que esta máquina no valida. Las descargas se hicieron con `curl -k` (solo lectura de contenido público, pero sin verificación TLS).
- Las horas-persona son estimaciones con margen amplio (±30 %).
- Varias cifras están marcadas "(no verificado)" en cada `investigacion.md`. El detalle y las fuentes están en cada carpeta.
- Criterios de evaluación: Impact, Creativity, Validity, Relevance y Presentation (guía 2022). La guía 2026 sale el 13-nov.
- La afirmación de que los jueces locales favorecerán los enfoques del GAMC es una **inferencia**, no un dato.

## Fuentes principales
- Sitio local: https://spaceappschallenge-cbba.com/#retos
- Retos oficiales: https://www.spaceappschallenge.org/2026/challenges/
- FAQ oficial (regla de trabajo previo): https://www.spaceappschallenge.org/resources/participant-faqs/
- Aviso de fin de Suomi NPP: https://www.earthdata.nasa.gov/data/alerts-outages/content/data-alert-history/21880
- Fuentes detalladas por reto: `NN-*/investigacion.md` y `docs/contexto-cochabamba.md`.

---

## 9. Re-ranking 3-nov-2026 (equipo 3+ devs, enunciados completos)

**Qué cambió desde el 8-oct:**
- El equipo pasó de 1 dev + 2 no-devs a **3 o más devs**. El esfuerzo deja de ser la restricción y el factor "Encaje" pierde peso. El criterio principal pasa a ser **potencial con Validity defendible**.
- NASA publicó los enunciados completos (Objectives, Background, Potential Considerations) de los 14 retos. Los **Resources se publican el 13-nov**. Los slugs cambiaron y el 07 ahora se llama «Lunar Landing Site Navigator».
- Datos locales del GAMC: siguen sin publicarse (revisado el 3-nov).

**Candidatos reevaluados** (potencial 3–4):

| Reto | Qué agrega el enunciado completo | Lectura con 3+ devs |
|---|---|---|
| 04 MODIS/VIIRS | Dos partes: armonizar y luego una web app con región y fechas. Calendario desde los 2000, mes actual vs mediana, CSV. El enfoque GAMC pide Z-score y cartografía del Tunari | **Elegido.** Validity verificable con números (desaparece el salto de 2012). Datos tabulares. Ángulo local fuerte. Riesgo: entregable fácil de clonar |
| 03 Field Shift | Comparar al menos 3 rotaciones (incluida la existente). Fusión multi-resolución de SMAP, ECOSTRESS, GPM, Landsat, MODIS y GEDI. Técnicas SI. No reemplaza al agrónomo | Techo alto, pero Validity frágil sin agrónomo y con parcelas de menos de 1 ha |
| 10 Análogos | Pide sitios poco estudiados y explicar dónde falla la analogía. "Surprise us" | Ángulo Bolivia fuerte (Torotoro, salares). Sin enfoque GAMC. Validez geológica sin experto |
| 11 Martian Map | Al menos 3 tipos de datos, ruta segura, radiación. Ejemplo: Mount Sharp | Viable. Sin ángulo local |
| 12 SPHEREx | Visor RA/Dec con casos de prueba obligatorios (Barnard's Star, WISE 0855, etc.) | Viable con 3+ devs. Servicios IRSA inestables. Sin ángulo local |

**Council (3-nov):** Architect y Skeptic votaron por el 03 recortado; Pragmatist y Critic, por el 04. La recomendación final fue el 04 por Validity. **Decisión del CTO: 04 con giro** (ver `docs/handoff.md`).

**Actualización 3-nov-2026 (tarde):** el FAQ oficial dice «teams are only permitted to work on one challenge». El CTO preguntó por hacer 03 y 04 juntos (no permitido) y **eligió el 03**. La objeción de Validity queda registrada en `docs/handoff.md`, junto al rediseño del 03 para 3 devs.

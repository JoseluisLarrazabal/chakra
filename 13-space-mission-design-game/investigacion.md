# Investigación de viabilidad — Space Mission Design Game

Fecha: 2026-10-08. Texto oficial obtenido vía API GraphQL pública de spaceappschallenge.org (el HTML se renderiza en cliente y el fetch normal falla por certificado). **La pestaña Resources devuelve vacía en la API (no verificado en el sitio renderizado).** Skill etiquetada: Games.

## 1. Qué hay que entregar realmente
Texto oficial: el diseño de una misión exige equilibrar objetivos, diseño de la nave, instrumentos científicos, vehículos de lanzamiento, presupuestos, energía, masa, comunicaciones y restricciones orbitales; para estudiantes esos trade-offs "permanecen abstractos". El reto es **crear un juego interactivo donde los participantes diseñen, gestionen y simulen una misión espacial completa, tomando decisiones de ingeniería, gestionando recursos limitados y evaluando cómo cada decisión afecta el éxito**.

Es el reto con el **alcance más amplio** de mi grupo: "misión completa, del concepto a la operación".
- **MVP defendible en 30 h:** un constructor de misión de una sola pasada, con una estructura tipo "wizard" y una simulación simplificada: (1) elegir objetivo (p. ej. orbitador de Marte, sobrevuelo de asteroide, lander lunar), (2) elegir 3–5 instrumentos de un catálogo (masa, potencia, costo, datos/día), (3) elegir bus/potencia (paneles/RTG) y comunicaciones, (4) elegir lanzador, (5) ver verificación de restricciones (presupuesto, masa vs. capacidad del lanzador, balance de potencia, enlace de datos) y (6) "lanzar" y recibir un resultado con retorno científico y explicación de qué limitó la misión. 12–20 componentes con números plausibles.
- **Versión ideal:** múltiples destinos con ventanas de lanzamiento y delta-v real, fases (lanzamiento, crucero, inserción, operaciones), fallas aleatorias, puntaje científico por instrumento, modo multijugador/aula, visualización de trayectoria.
- **Qué esperan los jueces (inferido):** coherencia técnica creíble, que los trade-offs sean **reales y se sientan** (cambiar un instrumento afecta masa, potencia y datos), y un juego jugable en la demo. La credibilidad de los números es evaluada por jueces con perfil NASA.

## 2. Datos
| Dato / Fuente | Qué aporta | Formato | Acceso | Verificado? |
|---|---|---|---|---|
| Topes de costo de misiones: Discovery **$450M (FY2015, sin lanzador)**; New Frontiers **~$850M (NF4)**, **$900M Fase A–D (NF5, FY22, sin operaciones)**; Psyche **~$960M** (Planetary Society: $677M desarrollo, $113M lanzamiento, $171M operaciones) o **~$1.2B** (CNBC) | escala de presupuestos | texto | Libre | Sí (búsqueda; las fuentes no concilian del todo el caso Psyche) |
| Catálogo de instrumentos reales (masa, potencia, datos): ejemplos de misiones NASA (p. ej. cámaras, espectrómetros) | masa kg, potencia W, tasa de datos | PDFs de misión/papers/Wikipedia | Libre | **No verificado**: habrá que armar un catálogo de 12–20 instrumentos y verificar cada valor; costo alto de curaduría |
| Lanzadores: capacidad a LEO/TLI/TMI/escape, costo | kg a órbita, $ | fichas de fabricantes / NASA LSP | Libre | **No verificado**; valores y precios cambian |
| Delta-v de transferencias (Hohmann a Marte, tabla de delta-v del sistema solar) | m/s | tablas conocidas | Libre | No verificado aquí; ecuación de Tsiolkovsky es estándar |
| Enlace DSN / tasas de datos: MRO ~2–6 Mbps (diseño 6 Mbps; hasta 5.2 Mbps reportados); Voyager 1 ~160 bps (40 bps ingeniería + 160 bps ciencia) | tasa de datos vs distancia | texto | Libre | Parcial: fuentes secundarias (foros/blogs); verificar en NASA/JPL (Descanso) antes de citar |
| Irradiancia solar vs distancia (potencia de paneles ∝ 1/r²; Marte ~43–52 % de la Tierra) | modelo de potencia | texto | Libre | Parcial (fuente secundaria) |
| NASA Mission Design / herramientas (GMAT, Copernicus, poliastro, STK) | simulación de trayectoria real | software | GMAT: libre (NASA open source); poliastro/astropy: Python | No verificado en esta sesión; **demasiado pesado para 30 h** |

**Preprocesamiento / curaduría:** no hay ETL; hay que **diseñar un modelo simplificado y un catálogo propio** con números plausibles y señalar que son aproximados. Costo: 8–12 h para catálogo + ecuaciones. Riesgo de que las cifras queden "bonitas pero no creíbles".

## 3. Stack y atajos
- **Motor:** web con React/TS; lógica en funciones puras (cálculo de masa seca, masa húmeda con ecuación del cohete, balance de potencia con 1/r², presupuesto, enlace con ley del cuadrado inverso). **No** intentar mecánica orbital real (GMAT/poliastro): usar tabla de delta-v por destino.
- **UI:** arrastrar/soltar componentes a un "bus" o tarjetas con barras de masa/potencia/presupuesto; panel de verificación (semáforo). Dibujos SVG para la nave. three.js solo si sobra tiempo para una vista 3D.
- **Referentes de juego:** *Kerbal Space Program* (diseño de cohete + trayectoria; muestra qué tan grande puede ser el alcance), *Space Mission Architect*/juegos de laboratorio de misiones, CubeSat/mission-design tools de NASA (p. ej. "Mission Design" educativos del JPL, existencia no verificada aquí). Concursos de diseño de misión estudiantiles (Caltech Space Challenge 2026: confirmado que existe como evento de 5 días, no es juego).
- **Precedentes Space Apps:** retos de juegos en 2016 (SimSpace) y 2021 (The Trail to Mars) confirmados; no se confirmó un juego de diseño de misión como ganador global reciente.
- **Reuso:** ecuación de Tsiolkovsky, tablas de delta-v conocidas, assets NASA (dominio público).

## 4. Conocimiento de dominio requerido
Necesario y **exigente**: masa seca vs. húmeda y ecuación del cohete (Δv = Isp·g0·ln(m0/mf)); por qué la potencia solar cae con la distancia (1/r²) y qué reemplaza a los paneles en el sistema solar exterior (RTG); presupuesto de enlace y por qué la tasa de datos cae con la distancia; ventanas de lanzamiento y delta-v por destino; fases de una misión; clases de misión (Discovery, New Frontiers) y roles (PI, ciencia vs. ingeniería). Para no hacer el ridículo: no mezclar masa y peso, no proponer un instrumento imposible para el bus, no ignorar la masa del propelente. Curva de aprendizaje: **12–20 h** para alguien sin base; el fullstack puede aprender un modelo simplificado en una tarde, pero **validar los números con un experto** es lo que falta (no hay ninguno asegurado en el equipo).

## 5. Riesgos
- **Alcance gigante** ("misión completa") — probabilidad **alta**, impacto **alto**. Es la trampa del reto.
- **Modelo no creíble / números inventados** — alta, alto ante jueces técnicos.
- **Juego que parece una hoja de cálculo** (poco juego) — alta, alto.
- **Balance de trade-offs no interesantes** (siempre gana la misma estrategia óptima) — media, alto.
- **Catálogo de datos costoso de curar** — alta, medio.
- **Tentación de simular trayectorias reales** (GMAT/poliastro) — media, alto (devora las 30 h).
- **Falta de arte/UX** — media, medio.
- **Competencia** (juegos genéricos de "arma tu cohete") — alta, medio.

## 6. Estimación de esfuerzo del MVP
| Tarea | Quién | Horas-persona |
|---|---|---|
| Diseño del modelo (ecuaciones simplificadas, parámetros, reglas de puntaje) | Fullstack | 8 |
| Curaduría del catálogo (instrumentos, buses, lanzadores, destinos) con verificación | 2 no técnicos guiados + fullstack revisa | 14 |
| Motor de simulación + validación de restricciones + tests | Fullstack | 14 |
| UI del constructor (flujo por pasos, barras, semáforo, resumen) | Fullstack | 16 |
| Escenario de lanzamiento / resultados / retorno científico + explicación | Fullstack + 1 | 8 |
| Diseño visual, arte SVG, textos educativos | 1 no técnico | 10 |
| Playtests y ajuste de balance | Todos | 8 |
| Pitch, video, demo | 2 no técnicos | 8 |
| Colchón (integración, bugs, validación con un experto si se consigue) | Todos | 8 |
| **Total** | | **≈ 94 h** |

¿Cabe en 30 h con 3 personas (~70–75 h útiles)? **No, tal cual; sí con recortes duros:** 1 solo tipo de misión (orbitador planetario), 8–10 componentes en total, sin fallas aleatorias, sin visualización de trayectoria, un destino, resultado en una pantalla final. Aun así queda **justo/ajustado**, y el fullstack es cuello de botella (≈ 45 h de código de las 70 útiles).

## 7. Puntajes de dificultad (1 = fácil, 5 = muy difícil)
- Esfuerzo/tiempo MVP: **4** — alcance "misión completa" excede el presupuesto horario salvo con recortes severos.
- Acceso y manejo de datos: **3** — no hay dataset único; hay que armar y verificar un catálogo de muchas fuentes.
- Complejidad técnica: **4** — acoplar masa, potencia, costo y enlace de forma consistente y legible; sube a 5 si se intenta mecánica orbital.
- Conocimiento de dominio: **4** — ingeniería de sistemas espaciales; un error es visible para jueces técnicos.
- Riesgo/incertidumbre: **4** — alto riesgo de scope creep y de que el balance quede sin gracia.
- Encaje con el perfil del equipo (1 = encaja perfecto): **3** — el fullstack puede construirlo, pero no hay perfil de ingeniería aeroespacial ni game designer; los otros 2 aportan poco al núcleo.

## 8. Potencial competitivo (1–5)
**3/5.** Si se logra un núcleo creíble y divertido, **diferencia bien**: pocos equipos harán un verdadero constructor de misión con trade-offs acoplados (la mayoría elegirá storytelling o juegos de supervivencia). Pero la ejecución es difícil y la competencia que sí lo intente tendrá posiblemente más conocimiento aeroespacial (universidades, aficionados a KSP). Impacto local: versión en español con presupuestos y misiones reales para estudiantes de colegios/universidades bolivianas es un ángulo **moderadamente real** (casi no hay material en español de ingeniería de misiones); el vínculo específico con Cochabamba es **forzado** salvo que se use la agencia espacial boliviana (ABE, existencia conocida, no verificada hoy) como contexto. Factor wow: medio; mejora mucho con una animación de lanzamiento y un informe científico final bien presentado.

## 9. Veredicto en 3 líneas
Reto de mayor alcance y más expuesto a errores técnicos de los tres; en 30 h solo cabe un MVP muy recortado (una clase de misión, ~10 componentes), con el fullstack como cuello de botella.
Los datos no son difíciles de acceder pero sí de curar y validar, y no hay experto aeroespacial asegurado en el equipo.
Solo recomendable si el equipo acepta un alcance minúsculo y bien explicado; si se busca "seguro", elegir 05 o 06.

## Fuentes
- Texto oficial vía API: https://api.spaceappschallenge.org/graphql (`pageByPath` de https://www.spaceappschallenge.org/2026/challenges/space-mission-design-game/)
- Topes de costo y Psyche: https://www.planetary.org/space-policy/psyche-cost ; https://www.planetary.org/articles/20141201-selecting-the-next-creative-discovery-mission ; https://newfrontiers.larc.nasa.gov/NF4/announcements.html ; https://astrobiology.nasa.gov/news/second-community-announcement-advance-notice-regarding-new-frontiers-5-nf5-announcement-of-opportunity/ ; https://www.nbcnewyork.com/news/business/money-report/watch-spacexs-falcon-heavy-rocket-launch-a-1-billion-asteroid-mission-for-nasa/4766137/
- DSN/Voyager/MRO (secundarias): https://techblog.kozminski.edu.pl/2019/12/02/deep-space-communications/ ; https://www.thevenustransit.com/2014/05/dsn-celebrates-fifty.html
- Irradiancia solar Marte: https://spaceodysseyhub.com/mars/resources/solar-energy
- Precedentes de juegos Space Apps: https://2016.spaceappschallenge.org/challenges/mars/simspace/projects/mars-live ; https://2021.spaceappschallenge.org/locations/dhahran/teams
- Caltech Space Challenge 2026 (referencia de diseño de misión): https://spacechallenge.caltech.edu/

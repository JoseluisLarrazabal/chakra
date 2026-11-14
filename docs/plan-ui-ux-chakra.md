# Plan: diseño UI/UX de CHAKRA (NASA Space Apps Cochabamba 2026, reto 03)

## Contexto

Hoy 2026-11-14 arranca el hackathon (~30 h, 3 devs). El handoff (`docs/handoff.md`) define el
producto: comparador de ≥3 rotaciones con balance hídrico FAO-56 sobre datos NASA, calendario,
panel de validación contra SMAP y módulo GAMC con alertas por Telegram. No hay código, ni repo
git, ni identidad visual. Este plan define la línea de marca, las jerarquías y el design system,
y los lleva hasta tokens y componentes en código, para que Dev 3 construya pantallas sin decidir
diseño sobre la marcha.

**Decisiones del CTO (2026-11-14):**

| Tema | Decisión |
|---|---|
| Nombre | **CHAKRA** (queda cerrado el pendiente 7 del handoff) |
| Visibilidad | Todo local: git local sin remoto, sin push ni PR (suspende reglas 3 y 4 en este proyecto) |
| Propuestas visuales | Artifacts privados de claude.ai |
| Stack web | React + Vite + TypeScript + Tailwind + shadcn/ui, más MapLibre GL y Observable Plot |
| Idioma | Español, con selector a quechua e inglés |
| Backlog | Linear, workspace NASA Space Apps Challenge (hoy el MCP apunta a Quivo-Tech: hay que reconectar) |

**Objeciones registradas (una vez, luego se ejecuta):**

1. **Trilingüe.** Tres idiomas triplican el texto y su revisión, y un quechua sin validar por un
   hablante es peor que no tenerlo ante un jurado local. Mitigación dentro del plan: ver «Idiomas».
2. **Sin remoto.** Con todo en esta laptop, los otros 2 devs no pueden integrar código. Un repo
   privado no muestra nada a nadie. No bloquea el diseño; queda como decisión abierta del CTO.
3. **Nombre.** La reserva ya está en el handoff (choque con Chakra UI, lectura sánscrita). Se
   mitiga en la marca: el nombre siempre aparece con su descriptor.

## 1. Línea de marca (base común de las dos propuestas)

La expresión visual (logo, paleta final, tipografía) la elige el CTO en el bake-off. Lo de abajo
es estrategia y no se somete a bake-off.

- **Significado:** *chakra* = parcela cultivada, en quechua. Primera aparición siempre con
  descriptor: «CHAKRA · rotaciones de cultivo con datos de la NASA». En inglés: «Chakra, Quechua
  for a farm plot».
- **Promesa:** antes de sembrar, compare su rotación con otras dos y vea cuál aguanta mejor un
  año seco, con lo que sabemos y lo que no.
- **Pilares:** claro (lenguaje de agricultor) · honesto (muestra vacíos e incertidumbre) · con
  evidencia (cada número lleva fuente) · local (valles de Cochabamba, quechua).
- **Voz:** trato de «usted», frases cortas, un dato por frase, unidad siempre visible. Sin siglas
  en la vista del agricultor: «agua que pide el cultivo» en vez de ETc. Glosario técnico → llano
  en `PRODUCT.md`.
- **Lo que no es:** panel SaaS verde genérico, estética espacial oscura, gradientes púrpura,
  emojis como iconos, tablero de KPIs iguales sin jerarquía.
- **Marca mínima:** wordmark + símbolo que funcione a 16 px (favicon, avatar del bot de Telegram).

## 2. Jerarquías

**Usuarios, en orden de prioridad de diseño:**

1. Agricultor / regante: móvil, al sol, poca práctica digital. Manda sobre toda decisión.
2. Técnico GAMC: escritorio, mapa y alertas.
3. Juez: ve la demo proyectada; necesita encontrar la validación en un clic.

**Arquitectura de información:**

| Ruta | Pantalla | Dispositivo | Qué se ve primero |
|---|---|---|---|
| `/` | Mi chacra: zona → rotación actual → prioridades (3 pasos) | Móvil | Un paso por pantalla |
| `/comparar` | 3 tarjetas de estrategia (la actual + 2) | Móvil | Veredicto de una línea |
| `/calendario` | Año agrícola × cultivo | Móvil | Meses de suelo desnudo |
| `/confianza` | Modelo contra SMAP + límites | Ambos | Una frase: cuánto acierta |
| `/municipio` | Mapa de riesgo por zona, hoy y 7–14 días, alertas | Escritorio | Zonas en riesgo alto |
| Bot Telegram | Plantillas de alerta | Chat | Qué hacer, luego por qué |

Navegación: barra inferior de 4 pestañas en móvil; `/municipio` con barra lateral en escritorio;
selector de idioma en la cabecera.

**Jerarquía dentro de la tarjeta de estrategia** (lo que exige el enunciado):

1. Veredicto y posición según las prioridades del agricultor.
2. Tres indicadores: agua, helada, suelo desnudo. Cada uno con icono + palabra + color.
3. Desplegable: por qué · evidencia (número + fuente) · beneficios · lo que no sabemos ·
   «revisar con técnico local».

**Reglas visuales:**

- Una acción principal por pantalla. Veredicto antes que números, números antes que gráficos.
- El riesgo nunca va solo por color: icono + palabra + patrón.
- Incertidumbre y fuente siempre alcanzables, en segundo nivel.
- En móvil, lista antes que mapa; el mapa es protagonista solo en `/municipio`.
- Texto ≥16 px, contraste 7:1 en la vista del agricultor (mínimo 4,5:1), objetivos táctiles de 44 px.
- Todo dato simulado lleva la etiqueta «dato de ejemplo»; la fecha del último dato siempre visible.
- Escala a la vista: «este dato es de la zona (~10 km), no de su parcela». Estado «sin dato» para
  suelo (SoilGrids devuelve null en zona urbana).
- Recordatorio fijo del enunciado: la herramienta apoya, no reemplaza el criterio del agricultor
  ni del técnico.
- Términos que el enunciado pide explicar (evapotranspiración, helada, balance hídrico): ayuda
  de una frase al tocar la palabra.

## 3. Design system

**Tokens en tres niveles**, como variables CSS (`web/src/styles/tokens.css`) mapeadas al tema de
Tailwind y de shadcn:

1. Primitivos: rampas de color, escala tipográfica (5 pasos), espaciado, radios, sombras, motion.
2. Semánticos: fondo, superficie, texto, borde, marca, acento · riesgo bajo/medio/alto · helada,
   déficit, suelo desnudo, agua, fijación de N · series de datos · incertidumbre.
3. De componente: solo donde un componente se aparta del semántico.

Tema claro único en el producto (uso al sol). Tema oscuro: no se hace.

**Punto de partida del brief compartido** (lookup `ui-ux-pro-max`, ya corrido):

- Estilo: Organic Biophilic + Accessible & Ethical (símbolo además de color, contraste alto).
- Paletas candidatas: agro (`#15803D` / `#A16207` / fondo `#F0FDF4`) y agua (`#0284C7` /
  `#0891B2`). La base no trae paleta de riesgo hídrico: la define cada propuesta.
- Tipografías candidatas: Atkinson Hyperlegible, o Lexend + Source Sans 3.
- Gráficos: calendario como barras de rango por cultivo con franjas de riesgo; balance hídrico
  como línea con banda de confianza; comparación en tarjetas y barras, no radar; coroplético de
  3 niveles discretos solo en escritorio, con leyenda y tabla.

**Componentes (alcance cerrado):** AppShell (pestañas móvil / lateral escritorio) ·
LanguageSwitcher · ZonePicker · RotationBuilder · PrioritySelector · StrategyCard · RiskBadge ·
EvidenceList + SourceChip · GapNotice («no sabemos») · TechReviewCallout · YearTypeToggle
(seco/normal/húmedo) · CropCalendar (Plot) · BalanceChart (Plot) · ValidationStat · RiskMap +
Legend (MapLibre) · AlertList · TelegramPreview · estados vacío / cargando / error / sin conexión.
Stretch: ScenarioSlider.

**Iconos:** un solo set vía MCP `iconify`; verificar que cubra cultivos antes de fijarlo.

**Idiomas:** claves desde el primer componente, sin texto fijo en JSX. Diccionarios
`web/src/i18n/{es,en,qu}.json` y una función `t()` propia (sin dependencia). ES y EN completos.
QU cubre el flujo del agricultor (`/`, `/comparar`, `/calendario`); las claves que falten caen a
español. Toda cadena QU queda marcada «por validar» hasta que la revise un hablante, y la
interfaz lo dice. Las propuestas del bake-off se prueban con los tres idiomas para ver desbordes.

**Documentos (en `docs/design/`):** `PRODUCT.md` (marca, usuarios, voz, glosario) · `DESIGN.md`
(tokens, tipografía, componentes, patrones, dataviz, anti-patrones) · `referencias.md`.
Guía viva: ruta `/styleguide` en la app (sin Storybook), publicada también como Artifact privado.

## 4. Ejecución

Reparto: el chairman decide, redacta `docs/` y revisa; subagentes Sonnet escriben todo el markup
y el código. Sin `/council` y sin subagente `Plan`: el contexto ya está cargado y el reloj corre.

| Fase | Qué | Quién | Tiempo |
|---|---|---|---|
| F0 | `git init` local en rama de trabajo; volcar este plan a `docs/plan-ui-ux-chakra.md`; handoff: decisiones de hoy + plan activo | Chairman | 10 min |
| F1 | `docs/design/PRODUCT.md` con las secciones 1–2 y el brief compartido | Chairman | 20 min |
| F1b | Resources del reto y guías de juzgamiento/entrega 2026 (sitio oficial) + referencias con Playwright: FAO Crop Calendar, WaPOR, Crop Monitor, OneSoil y 3–5 archivos de Figma Community («agriculture dashboard», «crop calendar», «irrigation»). Capturas + patrón en `referencias.md`. Si Figma pide login, se salta | 1 Sonnet, en paralelo a F1 | 15 min |
| F2 | Bake-off: 2 propuestas en paralelo, mismo brief, mismas pantallas | 2 Sonnet | 45–60 min |
| F3 | Revisión del chairman (capturas a 375 y 1440 px, contraste, tres idiomas), publicar 2 Artifacts privados, el CTO elige A, B o híbrido | Chairman + CTO | 15 min |
| F4 | `DESIGN.md` + andamiaje `web/` (Vite, Tailwind, shadcn, tokens, i18n) + componentes base + `/styleguide` | 1–2 Sonnet | 60 min |
| F5 | Pantallas con datos de ejemplo, en este orden: comparar → calendario → confianza → municipio → mi chacra → plantillas del bot → plantilla del pitch | Sonnet, por pantalla | resto |
| F6 | Gate por pantalla y cierre | Chairman | continuo |

**Bake-off (F2), detalle:**

- Cada propuesta es un HTML autocontenido con: hoja de marca (wordmark, símbolo, paleta, tipografía,
  muestra de voz) + comparador móvil en marco de teléfono + calendario móvil + panel municipal de
  escritorio (mapa como SVG estático). Datos de ejemplo rotulados. Selector ES/EN/QU funcional en
  la tarjeta de estrategia.
- **A = taste-skill:** `minimalist-ui` con los dials 3/2/4 (agricultor) y 3/2/7 (municipio).
  `design-taste-frontend` declara que no es para paneles de datos: se usa solo su pre-flight.
- **B = impeccable:** `shape` compacto (respuestas tomadas de `PRODUCT.md`, sin entrevista) →
  `new-work` en modo «Operate», con el mundo visual fijado por el brief.
- Ambos subagentes cargan `artifact-design` y `dataviz` antes de escribir markup.

**Gate (F6), antes de cada commit local:** `web-design-guidelines` + `impeccable audit` +
`/code-review` + `/ponytail-review`; hallazgos a un Sonnet nuevo. Revisor Codex por hook una vez
que exista el repo. Commit en rama, sin push. Handoff al día en cada corte.

## 5. Backlog en Linear

Requisito: el CTO reconecta el MCP (`/mcp` → linear → reautenticar eligiendo el workspace NASA).
Antes de crear nada verifico con `whoami` que el workspace ya no es Quivo-Tech. Mientras tanto el
backlog vive en `docs/backlog-ui.md` con el mismo contenido.

Proyecto **CHAKRA · UI/UX**. Hitos y issues:

- **M0 Fundamentos:** PRODUCT.md · referencias · contrato de datos de la tarjeta de estrategia con Dev 2.
- **M1 Bake-off:** propuesta A · propuesta B · decisión del CTO.
- **M2 Design system:** DESIGN.md · andamiaje web + tokens · i18n ES/EN/QU · componentes base · `/styleguide`.
- **M3 Pantallas:** comparar · calendario · confianza · municipio · mi chacra · plantillas del bot.
- **M4 Cierre:** validación del quechua por un hablante · auditoría de accesibilidad · plantilla del pitch · capturas para la entrega.

Etiquetas: `diseño`, `web`, `contenido`, `dataviz`, `bot`.

## Archivos críticos

- Nuevos: `docs/plan-ui-ux-chakra.md`, `docs/design/{PRODUCT,DESIGN,referencias}.md`,
  `docs/backlog-ui.md`, `web/` (en especial `web/src/styles/tokens.css`,
  `web/src/i18n/{es,en,qu}.json`, `web/src/components/`, `web/src/fixtures/`).
- Se actualiza: `docs/handoff.md` (nombre, stack web, idioma, visibilidad local, plan activo).
- Propuestas del bake-off: en el scratchpad de la sesión y copiadas a `docs/design/propuestas/`.

## Trampas

- El contrato JSON de la tarjeta de estrategia depende de Dev 2. Se acuerda en M0 y las pantallas
  se construyen contra `web/src/fixtures/`; si cambia, cambia el fixture, no el componente.
- MCP `puppeteer` no conectó en esta sesión: las capturas salen de Playwright.
- `web-design-guidelines` necesita red para bajar sus reglas.
- Configuración de Tailwind + shadcn + Vite: verificar con `context7` antes de escribir, no de memoria.
- Las referencias de Figma y de productos **no están verificadas** (el subagente no pudo abrir
  las páginas). F1b las confirma o las descarta.
- **Plazo:** presentaciones el domingo 15-nov a las 15:00 (FEXCO, según `docs/contexto-cochabamba.md`).
  El diseño hasta F4 debe cerrar hoy; F5 no puede comerse el ensayo del pitch.
- **No verificado:** Resources oficiales del 13-nov, guía de juzgamiento 2026 y requisitos de
  entrega (duración de la demo, idioma, slides). El sitio oficial no abre con WebFetch (cadena de
  certificados incompleta); F1b los abre con Playwright y ajusta la plantilla del pitch. Criterios
  conocidos de ediciones previas: Impact, Creativity, Validity, Relevance, Presentation.
- El panel `/confianza` depende de que Dev 1 consiga SMAP real. Si cae al plan B (`GWETROOT` de
  POWER), la pantalla lo declara y cambia el titular; el diseño contempla ambos textos.
- Linear: reintento del 14-nov sigue devolviendo workspace Quivo-Tech. No se crea nada ahí.
- Orden de corte si falta tiempo: plantilla del pitch → mi chacra (queda formulario simple) →
  quechua fuera del comparador → municipio como mock. Nunca se cortan comparar ni confianza.

## Verificación

- Bake-off: cada Artifact abre, se ve bien a 375 y 1440 px, y el selector cambia los tres idiomas
  sin desbordes (capturas de Playwright).
- Tokens: `/styleguide` renderiza todos los componentes; contraste medido ≥4,5:1 en todo texto y
  ≥7:1 en la vista del agricultor.
- Código: `tsc --noEmit` y `vite build` sin errores; ninguna cadena fija en JSX (grep).
- Pantallas: recorrido con Playwright (árbol de accesibilidad + interacción) de zona → rotación →
  comparar → calendario → confianza, en ES, EN y QU.
- Gate: reportes de `web-design-guidelines` e `impeccable audit` sin hallazgos altos abiertos.
- Linear: `whoami` muestra el workspace NASA; el proyecto tiene los 5 hitos y sus issues.

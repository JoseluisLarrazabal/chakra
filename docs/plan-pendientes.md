# Plan: resolver los pendientes uno por uno (Space Apps Cochabamba 2026)

## Contexto
Hoy es 3-nov-2026 y el evento es el 14-nov. El handoff (`docs/handoff.md`) no se actualiza desde el 8-oct. Hay 8 pendientes abiertos. El CTO respondió lo siguiente:
- **Enunciado completo:** leerlo con la extensión de Chrome.
- **03 vs 04:** "reevaluá y redefiní". La elección del reto queda abierta.
- **Equipo:** 3 o más programadores. Antes el supuesto era 1 solo dev, así que cambian la capacidad y el ranking.
- **Perfiles:** el CTO no los especifica. El stack se elige según el problema, con foco en procesamiento de datos y sin complacencia.
- **Local Lead:** se aclaró que es la organizadora local del evento, no quien lidera el equipo. El mensaje va como borrador en Gmail; lo envía el CTO.

Al final de este plan queremos un reto confirmado o redefinido con el motivo por escrito, el alcance y el stack ajustados a 3+ devs, los mensajes salientes listos como borrador, y el handoff y los dos artifacts al día.

## Orden y pasos

### 1. Enunciados completos (Chrome)
- Un subagente Sonnet (`general-purpose`) usa `mcp__claude-in-chrome__*` en una pestaña nueva.
- Recorre las 14 páginas `spaceappschallenge.org/2026/challenges/<slug>/` y extrae, verbatim: Objectives, Background, Potential Considerations y Resources (con todos los links).
- Por qué las 14: con 3+ devs y enunciados nuevos, el ranking se recalcula, y el plan del 8-oct ya decía "re-correr el ranking el 28-oct".
- El subagente reemplaza los bloques "NO OBTENIDO" en cada `NN-*/README.md` y anota la fecha de consulta.
- Si el subagente no tiene acceso a Chrome, lo hago yo con las mismas tools: solo leo y transcribo el texto a un archivo temporal, y un Sonnet lo vuelca a los README.
- Revisión mía: confrontar 3 README contra la página.

### 2. Re-evaluación del reto (chairman Opus, inline)
- Nuevo supuesto de equipo: 3+ devs competentes, unas 72 h o más de código. Cambian los pesos del ranking:
  - el factor "Encaje" pierde peso;
  - "Esfuerzo" se mide contra la capacidad nueva;
  - el potencial pasa a ser el criterio central.
- Aplicar los requisitos y datasets nuevos de los enunciados.
- Re-puntuar a los candidatos con potencial de 3 a 4: **03, 04, 10, 11 y 12**. El resto solo si el enunciado nuevo cambia algo sustancial.
- Para cada candidato: MVP con 3+ devs, stack por necesidad de datos, trampa principal y ángulo GAMC.
- Convocar `/council` (regla 6): es una re-decisión delicada. Sintetizo y presento 2 o 3 opciones con tradeoffs. **Decide el CTO.**
- Cada subagente Sonnet actualiza su parte:
  - `docs/ranking-fuente.md`: sección "Re-ranking 3-nov (3+ devs)";
  - `ranking-dificultad.pdf`: se regenera.

### 3. Redefinir decisión, alcance y stack
- Si sigue el 03: recalcular el alcance con 3+ devs (B probablemente entra) y elegir el método de lluvia efectiva (recomendado USDA-SCS mensual, que FAO documenta en CROPWAT).
- Si cambia a otro reto: escribir una idea nueva en el mismo formato del handoff (MVP, motor, datos, diferenciadores, descartes).
- Stack mapeado por necesidad de datos, sin código (regla del evento). Ejemplos de cómo leerlo:
  - si el reto pesa en ráster o HDF5: Python con `earthaccess`, `xarray` y `rasterio` del lado del backend;
  - si es tabular: TS o Python livianos.
- Escribir el motivo de la elección en el handoff.

### 4. Borrador a la Local Lead (Gmail, sin enviar)
- Herramienta: `mcp__claude_ai_Gmail__create_draft` a space.app.challenge.cochabamba@gmail.com.
- Preguntas del borrador:
  - qué se permite antes del 14-nov: cuentas, plantillas vacías, código genérico propio, consultar a un experto;
  - si el GAMC va a publicar los datos del enfoque elegido;
  - confirmar el registro del equipo.
- Muestro el texto antes de crear el borrador. El envío lo hace el CTO.

### 5. Experto externo (depende del paso 2)
- Si el reto es el 03: un agrónomo de UMSS Ciencias Agrícolas, INIAF o PROINPA.
- Si es el 04: incendios (SERNAP o PN Tunari, Gobernación, bomberos forestales).
- Si es el 10: geología, de la UMSS.
- Entregable: lista de contactos públicos que se puedan verificar (sin inventar) y un borrador del mensaje, condicionado a lo que responda la Local Lead.

### 6. Registro y cuentas (los hace el CTO)
- Checklist con links: portal local, plataforma NASA (sede Cochabamba) y las cuentas que pida el reto final (Earthdata, FIRMS MAP_KEY, OpenTopography, BotFather).
- No creo cuentas en su nombre.

### 7. Cierre
- Volcar este plan a `docs/plan-pendientes.md` y dejar un puntero en el handoff (regla 8).
- Actualizar `docs/handoff.md` con la decisión, el motivo, el alcance, el stack y el estado de cada pendiente (regla 5).
- Re-publicar los dos artifacts (auditoría y memoria) en sus mismas URLs. Un Sonnet edita el HTML.
- Pendientes de fecha fija: la guía de juzgamiento (13-nov) y el nombre del proyecto, que se decide después del paso 2.

## Archivos
- `NN-*/README.md` (los 14): se reemplazan las secciones "NO OBTENIDO".
- `docs/ranking-fuente.md` y `ranking-dificultad.pdf`.
- `docs/handoff.md` y `docs/plan-pendientes.md`.
- En el scratchpad: `auditoria-chakra.html` y `memoria-space-apps.html`.

## Trampas
- Nada de código ni de datos procesados del reto antes del 14-nov. El stack se define en papel.
- Nada sale sin el OK del CTO: el Gmail queda en borrador.
- Si alguna página del enunciado sigue vacía, se registra "sigue sin publicar al 3-nov". No se rellena.
- El re-ranking no debe favorecer al 03 por inercia ni al 04 por haber sido la recomendación anterior. Cada uno se re-puntúa desde los enunciados nuevos.

## Verificación
- Las 14 README sin "NO OBTENIDO", o con la nota explícita de que sigue sin publicar. Spot-check de 3 contra Chrome.
- El ranking nuevo es coherente entre `ranking-fuente.md` y el PDF (leer el PDF con Read).
- El borrador existe en Gmail (`list_drafts`) y no se envió.
- El handoff tiene fecha 3-nov y el estado de cada pendiente.
- Los artifacts se re-publicaron y la calculadora refleja el equipo nuevo.

## Estado (2026-11-03, cierre de la sesión)

- **Paso 1:** hecho. Chrome no estaba conectado, así que se usó Playwright. Los 14 README tienen el enunciado completo; Resources sale el 13-nov.
- **Paso 2:** hecho. Se corrió el council y **el CTO eligió el 04**.
- **Paso 3:** hecho en papel. Handoff reescrito con alcance, stack, diferenciadores y riesgos.
- **Paso 4:** hecho. Correo a la Local Lead enviado por el CTO. Falta el follow-up sobre pedir el archivo FIRMS antes del evento.
- **Paso 5:** el experto deja de bloquear. Queda como contacto opcional con un usuario real (guardaparques/SERNAP).
- **Paso 6:** pendiente del CTO: registro, Earthdata y FIRMS MAP_KEY.
- **Paso 7:** handoff, ranking §9, PDF regenerado (el viejo quedó en `ranking-dificultad-2026-10-08.pdf`) y los 2 artifacts re-publicados.

## Cambio (2026-11-03, tarde)

- El CTO cambió el reto de 04 a **03**. No se pueden hacer los dos (regla oficial de un reto por equipo).
- El handoff se reescribió con el diseño del 03 para 3 devs.
- Las páginas compartidas se actualizan a 03.

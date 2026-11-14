# Backlog UI/UX de CHAKRA

Espejo local del backlog. Se vuelca a Linear (workspace NASA Space Apps Challenge) cuando el MCP
esté reconectado: hoy apunta a Quivo-Tech y ahí no se crea nada. Plan: [plan-ui-ux-chakra.md](plan-ui-ux-chakra.md).

Proyecto: **CHAKRA · UI/UX**. Etiquetas: `diseño`, `web`, `contenido`, `dataviz`, `bot`.
Estado al 2026-11-14.

## M0 Fundamentos

| # | Issue | Etiquetas | Estado |
|---|---|---|---|
| 1 | Escribir `docs/design/PRODUCT.md`: marca, usuarios, voz, arquitectura, reglas | diseño, contenido | Hecho |
| 2 | Leer Resources oficiales del reto y guías de juzgamiento y entrega 2026 | contenido | Hecho |
| 3 | Referencias de interfaz con capturas (`docs/design/referencias.md`) | diseño | Hecho |
| 4 | Acordar con Dev 2 el contrato JSON de la tarjeta de estrategia | web | Pendiente |

## M1 Bake-off

| # | Issue | Etiquetas | Estado |
|---|---|---|---|
| 5 | Propuesta A (taste-skill, `minimalist-ui`) | diseño | Hecho |
| 6 | Propuesta B (impeccable, `shape` → `new-work`) | diseño | Hecho |
| 7 | Revisar a 375 y 1440 px, contraste y tres idiomas; publicar 2 Artifacts privados | diseño | Hecho |
| 8 | Decisión del CTO: A, B o híbrido | diseño | Hecho: B con fondo cálido de A |

## M2 Design system

| # | Issue | Etiquetas | Estado |
|---|---|---|---|
| 9 | `docs/design/DESIGN.md` con tokens, tipografía, componentes, dataviz y anti-patrones | diseño | En curso |
| 10 | Andamiaje `web/`: Vite + React + TypeScript + Tailwind + shadcn, `tokens.css` | web | En curso |
| 11 | Idiomas: `t()` y diccionarios ES, EN, QU; sin texto fijo en JSX | web, contenido | En curso |
| 12 | Componentes base (lista cerrada en el plan, sección 3) | web | En curso |
| 13 | Ruta `/styleguide` con todos los componentes | web | En curso |

## M3 Pantallas (en este orden)

| # | Issue | Etiquetas | Estado |
|---|---|---|---|
| 14 | `/comparar`: 3 tarjetas de estrategia y selector de tipo de año | web | Pendiente |
| 15 | `/calendario`: año agrícola × cultivo con franjas de riesgo | web, dataviz | Pendiente |
| 16 | `/confianza`: modelo contra SMAP, con texto alterno si se usa GWETROOT | web, dataviz | Pendiente |
| 17 | `/municipio`: mapa de riesgo, alertas, pronóstico 7–14 días | web, dataviz | Pendiente |
| 18 | `/`: Mi chacra, 3 pasos (zona, rotación, prioridades) | web | Pendiente |
| 19 | Plantillas de alerta del bot de Telegram en 3 idiomas | bot, contenido | Pendiente |

## M4 Cierre

| # | Issue | Etiquetas | Estado |
|---|---|---|---|
| 20 | Validar el quechua con un hablante | contenido | Pendiente |
| 21 | Auditoría: `web-design-guidelines` + `impeccable audit` | diseño | Pendiente |
| 22 | Plantilla del pitch con los tokens de marca | diseño | Pendiente |
| 23 | Capturas y demo para la entrega | diseño | Pendiente |

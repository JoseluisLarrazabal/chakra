# Reglas para agentes de IA en este repo

CHAKRA: comparador de rotaciones de cultivo con datos de la NASA, para el NASA Space Apps
Challenge 2026. La fecha de entrega (15-nov-2026) ya pasó; el estado está en `docs/handoff.md`. Detalle completo: `docs/flujo-de-trabajo.md`.

## Antes de escribir

1. Lee el issue de Linear que te dieron (proyecto «CHAKRA · Entrega», issues `NAS-<n>`).
2. Lee `docs/handoff.md`, sección «Reanudación».
3. Si tocas interfaz, lee `docs/design/DESIGN.md`.

## Mapa

| Carpeta | Qué es | Comprobación |
|---|---|---|
| `web/` | App: Vite + React + TypeScript + Tailwind 4 | `cd web && npx tsc -b && npm test && npm run build` |
| `engine/` | Motor en Python: datos NASA, balance hídrico FAO-56, validación | `cd engine && pytest` |
| `app/` | Cascarón Expo (Android) que muestra `web/` en un WebView | |
| `docs/` | Plan, handoff, diseño, backlog | |

`web/src/types.ts` es el contrato entre el motor y la app. No lo cambies dentro de otra tarea:
va en un PR aparte que aprueba la otra persona del equipo.

## Git

- Un issue = una rama = un PR. Rama desde `main` al día: `nas-<n>-<pocas-palabras>`.
- Nunca commit directo a `main`. Nunca `push --force` a `main`.
- Commits en español con prefijo (`feat:`, `fix:`, `docs:`, `chore:`, `test:`).
- Sin firmas de IA en commits ni en PR (ni `Co-Authored-By`, ni «Generated with…»).
- Nunca subas claves (`.env`, Earthdata, tokens) ni datos de más de 5 MB.
- PR con: `Closes NAS-<n>`, qué cambia, cómo probarlo, verificado, no verificado.
- Si las comprobaciones pasan, se mergea con squash y se borra la rama. Con comprobaciones en
  rojo no se mergea.

## Al escribir

- Haz solo lo que pide el issue. Sin refactors ni renombres fuera de alcance.
- No inventes valores, coordenadas ni citas: salen de una fuente con enlace, o se escribe
  «sin fuente».
- Todo texto visible va en `web/src/i18n/es.json` y `en.json`, con la misma clave en ambos.
- Usa los tokens y componentes existentes. Texto de 16 px o más, objetivos táctiles de 44 px,
  el riesgo nunca solo por color.
- No añadas dependencias sin aprobación de la persona.
- Lógica nueva (una rama, un cálculo, un parser) lleva al menos una prueba.
- Reporta lo que corriste y lo que no. «No verificado» es válido; «funciona» sin correrlo, no.
- Si te trabas más de 20 minutos en lo mismo, para y dilo.

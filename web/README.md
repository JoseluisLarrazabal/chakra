# CHAKRA web

Vite + React + TypeScript + Tailwind CSS 4 + shadcn/ui. Design system: `../docs/design/DESIGN.md`.

```bash
npm install     # instalar
npm run dev     # servidor local (http://localhost:5173)
npm test        # Vitest: t() y orden de tarjetas
npm run build   # tsc -b + vite build -> dist/
```

Rutas por hash: `#/`, `#/comparar`, `#/calendario`, `#/confianza`, `#/municipio`, `#/styleguide`.
Textos: `src/i18n/{es,en,qu}.json` (el quechua cae a español y está por validar). Fixture: `src/fixtures/estrategias.json`; contrato propuesto en `src/types.ts`.
`components.json` conserva los valores por defecto de `shadcn init` (`iconLibrary: lucide`, estilo `base-nova`); `npx shadcn add <componente>` volverá a instalar esas dependencias, así que cada componente añadido se adapta a los tokens de CHAKRA y al set de iconos de `Icon.tsx` antes de usarse.
Las fuentes Atkinson Hyperlegible vienen de Google Fonts; sin red se usa la fuente del sistema.

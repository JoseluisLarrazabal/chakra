# CHAKRA — design system

Fuente de verdad visual. Extraída de `propuestas/propuesta-b.html` ("Parcela en terrazas"), elegida por el CTO el 2026-11-14.
**Única desviación decidida:** el fondo de pantalla pasa de `#F2F4F6` (gris frío de B) a `#F7F5F0` (cálido, de A). Las tarjetas siguen en blanco. Todo lo demás es de B.
Implementación: `web/src/styles/tokens.css`. Marca y voz: [PRODUCT.md](PRODUCT.md).

## 1. La idea

1. **Parcela en terrazas.** El símbolo y el sistema salen del andén: bandas horizontales en escalón, rayas y puntos como textura de campo.
2. Un morado de maíz muy oscuro es el único color de marca. No hay verde: el cultivo es morado, la ficha es una hoja de campo, no un tablero.
3. El riesgo se lee por forma antes que por color (puntos, rayas, sólido), siempre con icono y palabra.
4. Una familia tipográfica hecha para baja visión, 16 px mínimo, objetivos de 44 px, tema claro (uso al sol).

## 2. Tokens

### Color

| Token | Valor | Uso |
|---|---|---|
| `--ground` | `#F7F5F0` | Fondo de pantalla (barbecho). **Nuevo** |
| `--surface` | `#FFFFFF` | Tarjetas, cabecera, barras (surco) |
| `--ink` | `#14202B` | Texto principal |
| `--ink-2` | `#3A4955` | Texto secundario |
| `--brand` | `#4A1942` | Marca, botón principal, pestaña activa, tarjeta mejor posicionada |
| `--brand-tint` | `#E9DDE6` | Barra de cultivo sembrado |
| `--line` | `#5F6D7A` | Borde de control (componente, 3:1) |
| `--hair` | `#D3DAE0` | Separadores y bordes de tarjeta |
| `--bajo-fg` / `--bajo-bg` / `--bajo-dot` | `#073A55` / `#E3EEF4` / `#C4DCE9` | Riesgo bajo (azul profundo) |
| `--medio-fg` / `--medio-bg` / `--medio-stripe` | `#442800` / `#FBEBCB` / `#F3D79A` | Riesgo medio (ocre oscuro) |
| `--alto-fg` / `--alto-bg` | `#FFFFFF` / `#8F1E13` | Riesgo alto (rojo ladrillo) |
| sin dato | borde punteado `--line` sobre `--surface`, texto `--ink-2` | Estado "sin dato" |
| `--rain` | `#3F5666` | Bandas de falta de agua y de helada, barras de lluvia |
| `--focus` | `#0A5273` | Anillo de foco (3 px, offset 2 px) |

Bandas del calendario: **falta de agua** = rayas horizontales gruesas (5/10 px) en `--rain`; **helada** = cuadrícula fina (2/8 px) en `--rain`; ambas con borde `--rain` de 2 px.
Cultivos: **sembrado** = relleno `--brand-tint`, borde `--brand` 2 px, nombre escrito; **tierra sin cultivo** = borde punteado `--ink`, rayas diagonales `--hair` sobre `--surface`, icono de suelo y recuento.

### Tipografía

- Texto: **Atkinson Hyperlegible Next** (400, 500, 700, 800). Respaldo: Atkinson Hyperlegible, system-ui.
- Mono (solo valores alineados y tokens): **Atkinson Hyperlegible Mono** (400, 600).
- Escala: `--fs-0` 1rem (16, mínimo absoluto) · `--fs-1` 1.125rem · `--fs-2` 1.25rem · `--fs-3` 1.5rem · `--fs-4` 2rem · `--fs-5` 2.75rem. Interlineado 1,45.
- Pesos: 800 títulos y veredictos; 700 etiquetas, botones, indicadores; 500 ayudas; 400 cuerpo.

### Espaciado, radios, táctil

- Espaciado: 4 · 8 · 12 · 16 · 24 · 32 · 48 · 72 px (`--s-1` a `--s-8`).
- Radios: 6 (chips, barras) · 10 (controles) · 16 (tarjetas, paneles).
- Objetivo táctil: `--tap` 44 px, 8 px de separación.

## 3. Escala de riesgo

| Nivel | Color | Patrón | Icono | Palabra | Lectura |
|---|---|---|---|---|---|
| Bajo | `--bajo-fg` sobre `--bajo-bg` | Puntos | check (círculo) | Bajo | Siga con su plan |
| Medio | `--medio-fg` sobre `--medio-bg` | Rayas 45° | warn (triángulo) | Medio | Vigile y prepárese |
| Alto | `--alto-fg` sobre `--alto-bg` | Sólido | stop (octógono) | Alto | Actúe ahora o consulte |
| Sin dato | `--ink-2` sobre `--surface` | Borde punteado | help (círculo ?) | Sin dato | No lo sabemos: pregunte a un técnico |

Cada nivel usa los cuatro canales a la vez. Nunca solo color.

## 4. Componentes

- **AppShell**: cabecera (logo + selector de idioma), contenido, recordatorio fijo, barra inferior de 4 pestañas en móvil; barra lateral en `/municipio` de escritorio.
- **LanguageSwitcher**: ES / EN / QU, `aria-pressed`, 44 px.
- **RiskBadge**: nivel de riesgo con icono + palabra + patrón.
- **SourceChip**: fuente NASA del dato (SMAP, IMERG, POWER); solo texto, nunca logo.
- **GapNotice**: "lo que no sabemos"; con estado sin dato si aplica.
- **TechReviewCallout**: "revise con un técnico local" + el motivo concreto.
- **YearTypeToggle**: seco / normal / lluvioso, grupo de radios de 3 segmentos.
- **StrategyCard**: veredicto, posición, 3 indicadores con ayuda de una frase, desplegable (por qué, evidencia + fuente, beneficios, lo que no sabemos, técnico). La mejor posicionada lleva borde de marca de 3 px.
- **DataStamp**: "dato de ejemplo", fecha del último dato, aviso de escala de zona (~10 km).
- **EmptyState / LoadingState / ErrorState**: estados de pantalla, con texto y `role` adecuado.
- **Icon**: un solo set SVG inline, trazo 2 px, 16/20/24 px.

## 5. Reglas de datos y gráficos

- Veredicto antes que números; números antes que gráficos. Unidad siempre visible (mm, meses).
- Cada número muestra su fuente en el segundo nivel (SMAP, IMERG, POWER).
- Todo dato simulado lleva "dato de ejemplo". La fecha del último dato siempre visible.
- Escala a la vista: "dato de la zona (~10 km), no de su parcela".
- Calendario: barras de rango por cultivo con franjas de riesgo; nombre escrito en cada barra.
- Comparación en tarjetas y barras, no radar. Mapa solo en `/municipio`: 3 niveles discretos, leyenda con texto y tabla alternativa.
- Texto de gráficos ≥ 16 px; sin información solo por color.

## 6. Anti-patrones

- Panel SaaS verde genérico; estética espacial oscura; gradientes púrpura; tablero de tarjetas KPI iguales.
- Emojis como iconos. Logo, bandera o identificadores de misión de NASA (solo la palabra, como texto y fuente).
- Rojo/verde como único canal. Texto menor de 16 px. Objetivos táctiles menores de 44 px.
- `display` que pisa a `[hidden]` (bug de la propuesta): `[hidden]{display:none !important}`.
- `data-lang` en `<body>` combinado con delegación `closest("[data-lang]")` (bug de la propuesta): todo clic entraba por la rama de idioma.
- Fotos o imágenes de menores de 18 años.

## 7. Contraste recalculado sobre `#F7F5F0`

Calculado con la fórmula WCAG de luminancia relativa (script de una línea en Node). Todos los textos que caen sobre el fondo de pantalla; meta 7:1 en la vista del agricultor.

| Texto | Color | Razón sobre `#F7F5F0` | 7:1 |
|---|---|---|---|
| Principal | `#14202B` | 15,16:1 | OK |
| Secundario | `#3A4955` | 8,51:1 | OK |
| Marca (enlaces, posición) | `#4A1942` | 12,77:1 | OK |
| Lluvia / bandas | `#3F5666` | 7,05:1 | OK |
| Riesgo bajo | `#073A55` | 11,04:1 | OK |
| Riesgo medio | `#442800` | 12,44:1 | OK |
| Riesgo alto (texto) | `#8F1E13` | 8,16:1 | OK |
| Foco | `#0A5273` | 7,81:1 | OK |
| Borde de control (componente, 3:1) | `#5F6D7A` | 4,87:1 | OK |

Pares sobre superficies propias (sin cambio respecto a B): blanco sobre `--brand` 13,92:1 · blanco sobre `--alto-bg` 8,89:1 · `--ink-2` sobre blanco 9,28:1.

**Resultado: ningún par baja de 7:1; no se ajustó ningún color de texto.** El fondo cálido es ligeramente más claro que el gris de B, por eso las razones suben.

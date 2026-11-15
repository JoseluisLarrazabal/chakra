# CHAKRA — design system

Fuente de verdad visual. Extraída de `propuestas/propuesta-b.html` ("Parcela en terrazas"), elegida por el CTO el 2026-11-14.
**Desviaciones decididas por el CTO:** (1) el fondo de pantalla pasa de `#F2F4F6` (gris frío de B) a `#F7F5F0` (cálido, de A); (2) desde el 2026-11-14 por la tarde, la escala de riesgo usa semáforo (verde, amarillo, rojo) y la portada muestra las chakras en un campo 3D (sección 8). Las tarjetas siguen en blanco. Todo lo demás es de B.
Implementación: `web/src/styles/tokens.css`. Marca y voz: [PRODUCT.md](PRODUCT.md). Símbolo: [BRAND.md](BRAND.md).

## 1. La idea

1. **Parcela en terrazas.** El símbolo y el sistema salen del andén: bandas horizontales en escalón, rayas y puntos como textura de campo.
2. Un morado de maíz muy oscuro es el único color de marca. El verde, el amarillo y el rojo existen solo como semáforo de la acción requerida, nunca como decoración ni como fondo de pantalla.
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
| `--bajo-fg` / `--bajo-bg` / `--bajo-dot` / `--bajo-solid` | `#0B4F2C` / `#E1F2E4` / `#BFE0C6` / `#17602F` | Verde: siga con su plan. `--bajo-solid` con texto blanco (7,63:1) |
| `--medio-fg` / `--medio-bg` / `--medio-stripe` / `--medio-solid` / `--medio-edge` | `#3A2A00` / `#FFE27A` / `#F5C518` / `#F5C518` / `#8A6A00` | Amarillo: vigile y prepárese. `--medio-solid` con texto `--ink` (10,13:1); `--medio-edge` es su borde, porque el amarillo no se separa del fondo (1,50:1) |
| `--alto-fg` / `--alto-bg` | `#FFFFFF` / `#8F1E13` | Rojo: actúe ahora o consulte |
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

Cada nivel usa los cuatro canales a la vez. Nunca solo color: el verde `#17602F` y el rojo `#8F1E13` tienen casi la misma luminosidad (1,16:1) y una persona con daltonismo rojo-verde no los separa. En el campo 3D se suma un quinto canal, la altura.

## 4. Componentes

- **AppShell**: cabecera (`Logo` + nombre + selector de idioma, 55 px de alto más 1 px de borde), `<main class="page-in">` con el contenido y, al final del contenido (no fijo), el recordatorio; barra inferior `sticky` de 4 pestañas en móvil; barra lateral en `/municipio` de escritorio.
- **LanguageSwitcher**: ES / EN / QU, `aria-pressed`, 44 px.
- **RiskBadge**: nivel de riesgo con icono + palabra + patrón.
- **SourceChip**: fuente NASA del dato (SMAP, IMERG, POWER); solo texto, nunca logo.
- **GapNotice**: "lo que no sabemos"; con estado sin dato si aplica.
- **TechReviewCallout**: "revise con un técnico local" + el motivo concreto.
- **YearTypeToggle**: seco / normal / lluvioso, grupo de radios de 3 segmentos.
- **StrategyCard**: veredicto, posición, 3 indicadores con ayuda de una frase, desplegable (por qué, evidencia + fuente, beneficios, lo que no sabemos, técnico). La principal (variante `principal`) lleva borde de marca de 2 px (`border-2 border-brand`); las demás (variante `compacta`) son un `Plegable`.
- **DataStamp**: zona (si hay más de una, un `<select>` nativo sin caja: texto en negrita con subrayado punteado y una flecha chica, 44 px de alto, nombre accesible «Elegir zona»), "dato de ejemplo", fecha del último dato, escala corta (~10 km) que despliega el aviso completo. Va justo bajo el `h1` en las cuatro pantallas.
- **AsistenteIA**: botón flotante de 48 px (fondo `--surface`, borde `--brand`) con la mascota; abre un panel inferior (`role="dialog"`) con cabecera (mascota, nombre «Chakarero», «Asistente de IA», etiqueta «Experimental», cerrar), aviso fijo de que responde una IA y puede equivocarse, preguntas sugeridas, conversación y campo. El nombre y la mascota los pidió el CTO el 2026-11-15 (NAS-68). El aviso y la etiqueta no se quitan: el personaje no convierte al asistente en consejero.
- **Mascota**: gato granjero en pixel art (sombrero de paja, overol azul, rastrillo). La imagen la dio el CTO el 2026-11-15 y está generada con ChatGPT (declarado en el README, «Use of AI»). Es `web/src/assets/chakarero.png`, 53 × 63 px con fondo transparente y nueve colores fijos, sacada del original con un script que no está en el repo. `Mascota.tsx` la pinta con `<img>`: `size` es el alto y el ancho sigue la proporción. Decorativa (`alt=""`, `aria-hidden`). Sus colores no son tokens. Se muestra reducida (32 a 40 px de alto) con el suavizado del navegador, no con `pixelated`. Va siempre sobre `--surface`.
- **EmptyState / LoadingState / ErrorState**: estados de pantalla, con texto y `role` adecuado.
- **Icon**: un solo set SVG inline, trazo 2 px, 16/20/24 px (`sm`/`md`/`lg`). `Logo` (mismo archivo) es el símbolo de marca (sección 13).
- **Plegable / Colapso**: ver sección 11.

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
| Verde (bajo) | `#0B4F2C` | 8,89:1 | OK |
| Amarillo (medio), texto | `#3A2A00` | 12,76:1 | OK |
| Riesgo alto (texto) | `#8F1E13` | 8,16:1 | OK |
| Foco | `#0A5273` | 7,81:1 | OK |
| Borde de control (componente, 3:1) | `#5F6D7A` | 4,87:1 | OK |

Pares sobre superficies propias (sin cambio respecto a B): blanco sobre `--brand` 13,92:1 · blanco sobre `--alto-bg` 8,89:1 · `--ink-2` sobre blanco 9,28:1.

**Resultado: ningún par baja de 7:1; no se ajustó ningún color de texto.** El fondo cálido es ligeramente más claro que el gris de B, por eso las razones suben.

Pares del semáforo (recalculados el 2026-11-14 con el mismo script): `--bajo-fg` sobre `--bajo-bg` 8,31:1 · `--medio-fg` sobre `--medio-bg` 10,86:1 · blanco sobre `--bajo-solid` 7,63:1 · `--ink` sobre `--medio-solid` 10,13:1 · `--bajo-solid` sobre el fondo 7,01:1 · `--medio-edge` sobre el fondo 4,65:1.

## 8. Campo de chakras (vista 3D)

Decisión del CTO del 2026-11-14: la portada muestra las chakras «como las butacas de un cine», con la acción requerida a la vista en verde, amarillo y rojo.

- **Qué es cada bloque:** una chakra del agricultor con lo que tiene sembrado. El clima es el de la zona (~10 km); el color cambia de una chakra a otra por el cultivo y su etapa, no porque haya un dato por parcela. La pantalla lo dice.
- **Técnica:** vista isométrica con transformaciones CSS 3D sobre botones reales del DOM. Sin WebGL ni librerías 3D: los bloques siguen siendo botones con nombre accesible, foco y teclado, y funciona en teléfonos modestos.
- **Canales por bloque:** color de semáforo, altura (verde bajo, amarillo medio, rojo alto), patrón (puntos, rayas, sólido), icono (check, triángulo, octógono) y palabra en el panel de detalle.
- **Orden en móvil:** primero el resumen en palabras («2 piden actuar ahora»), después el campo, después el detalle de la chakra tocada. El detalle nunca depende de pasar el cursor.
- **Cambiar de zona desde el campo** (CTO, 2026-11-15, NAS-66): deslizar el dedo en horizontal sobre el campo pasa a la zona siguiente (dedo a la izquierda) o a la anterior, y de la última vuelve a la primera. Cuenta como gesto con 48 px o más de recorrido y al menos 1,5 veces más horizontal que vertical (`web/src/lib/zonas.ts`). El campo no sigue al dedo: el nuevo entra desde el lado (`.zona-next`, `.zona-prev`). Un gesto nunca elige además una chakra.
- **Fila de control bajo el campo:** flecha «zona anterior», un punto por zona (el actual es más ancho y de color de marca; decorativos), nombre de la zona, flecha «zona siguiente». Es la vía para teclado y lector de pantalla, y lo que deja descubrir el gesto. El cambio se anuncia con `role="status"`. Solo sale si hay más de una zona.
- **Al cambiar de zona** la ficha vuelve a la chakra más urgente de la zona nueva y se quita el filtro por nivel. La zona es de toda la app: cambia también en Comparar, Calendario y Confianza.
- **Límite conocido del gesto:** `.chk-wrap` es un contenedor con desplazamiento horizontal de reserva; con el gesto activo lleva `touch-action: pan-y`, así que una rejilla más ancha que la pantalla no se podría desplazar con el dedo. Hoy todas las zonas son de 3 x 4 y caben.
- **Límites:** bloque tocable de 44 px o más en pantalla; sin desborde a 320 px; el movimiento respeta `prefers-reduced-motion`; sin sombras ni brillos decorativos.

## 9. Movimiento

Corto, con propósito, nada en bucle. Fuente: `tokens.css` e `index.css`.

- `--dur-1` 120ms (pulsar) · `--dur-2` 200ms (entradas, plegables) · `--dur-3` 320ms (sin uso hoy) · `--ease-out` `cubic-bezier(.2,.8,.2,1)`.
- `.page-in`: sube 8 px y funde, `--dur-2`. Solo en el `<main>` de `AppShell` (se remonta por ruta).
- `.fade-in`: solo opacidad, `--dur-2`. Para lo que aparece o cambia dentro de la pantalla (detalle de la chakra elegida, rotación elegida, aviso de escala de `DataStamp`, bloque de agua al cambiar el tipo de año).
- `.zona-next` / `.zona-prev`: el campo entra 24 px desde la derecha o la izquierda y funde, `--dur-2`. Solo al cambiar de zona con el gesto o las flechas; desde el `<select>` no se anima.
- `.mascota-salta`: la mascota de la cabecera del asistente sube 1,5 px y baja, a pasos, cada 500 ms. Solo mientras se espera una respuesta; el estado lo dice el texto «Pensando…», no la mascota.
- `.press`: `scale(.97)` al pulsar (`:active:not(:disabled)`), `--dur-1`. En todo botón y enlace de acción.
- Reduce-motion: `@media (prefers-reduced-motion: reduce)` en `index.css` pone `animation-duration` y `transition-duration` en `.01ms`, retardos en 0, una sola iteración y `scroll-behavior: auto`, sobre `*, *::before, *::after` con `!important`. Los valores de arriba solo existen en `no-preference`.
- Plegable: el alto anima `grid-template-rows` de `0fr` a `1fr` en `--dur-2` (`pantallas.css`); `visibility` se retrasa `--dur-2` al cerrar.
- Excepciones que hay hoy: `.chev` (0.18s) y `.seg-opt` (0.15s) usan valores sueltos, no tokens; `.spin` (`LoadingState`, 1s, infinito) y `.mascota-salta` son los únicos bucles, y los dos solo duran lo que dura una espera. Lo nuevo usa los tokens.

## 10. Jerarquía de pantalla: una respuesta primero, el detalle plegado

Todas: `h1` (`text-fs-3 font-extrabold`) → `DataStamp` → la respuesta → detalle. `AppShell` pone antes la cabecera y, en `/`, la descripción de marca; y después el recordatorio y la barra de pestañas.

- **Mis chakras** (`MisChakras`). Respuesta: la frase de resumen (`text-fs-2`) y el campo 3D. Orden: frase, `ChakraField`, fila para cambiar de zona, contadores por nivel (filtro, `aria-pressed`), tarjeta de la chakra elegida (la más urgente de entrada) con acción y enlace a Comparar. Plegado: leyenda (`<details>`).
- **Comparar** (`Comparar`). Respuesta: el veredicto de la estrategia mejor posicionada. Orden: `YearTypeToggle`, `StrategyCard` principal (abierta), etiqueta «otras», `StrategyCard` compactas. Plegado: el detalle de cada tarjeta y cada compacta entera.
- **Calendario** (`Calendario`). Respuesta: cuánta tierra queda sin cultivo por rotación y el calendario de la elegida. Orden: lista de rotaciones (botones `aria-pressed` con `RiskBadge`), nota de año seco, `Rotacion` (rejilla de 12 meses + lista `sr-only`), leyenda. Plegado: leyenda (`Plegable`). La lista para lector de pantalla sale de los tramos reales (`tramosSembrados`), no de `segmentosAnio`, porque estos se parten en el corte de julio.
- **Confianza** (`Confianza`). Respuesta: el titular «aciertos de cada 10». Orden: titular, gráfico (con tabla en `<details>`), aviso de fuente alternativa si aplica, «los números» y «lo que no sabemos» (`Plegable`), `TechReviewCallout`. Plegado: números, límites y tabla.

Pantalla nueva: `<>` con `h1` + `DataStamp` + una tarjeta de respuesta (`rounded-r-3 border border-hair bg-surface p-4`, `h2` en `text-fs-2 font-extrabold`) + detalle en `Plegable`. Estados vacío, de carga y de error: `EmptyState`/`LoadingState`/`ErrorState`. Aviso de datos: `TechReviewCallout`, `GapNotice`, `SourceChip`, `RiskBadge`. Solo clases de tokens (`bg-surface`, `text-ink-2`, `rounded-r-3`, `text-fs-1`, `min-h-tap`), textos con `<Tr k="..." />`. Sin ancho propio: el `<main>` ya limita (`max-w-2xl`) y separa (`gap-4 p-3`).

## 11. Plegables: cuál usar

- **`Plegable`** (`components/Plegable.tsx`): `h2` con botón (`aria-expanded`, `aria-controls`), alto animado, cuerpo cerrado con `visibility: hidden` (sin foco ni lectura). Uso real: `StrategyCard` compacta (Comparar), leyenda de Calendario, «los números» y «lo que no sabemos» en Confianza.
- **`Colapso`** (mismo archivo): solo el cuerpo animado, para un botón propio fuera de un `h2`. Uso real: ayuda de cada indicador y detalle de `StrategyCard`.
- **`<details>` nativo**: leyenda de la portada (`MisChakras`) y tabla de datos del gráfico en Confianza. Sin animación, el `<summary>` no es encabezado. Se usa para contenido auxiliar sin título propio.
- **Regla**: `Plegable` por defecto (entra en el índice de encabezados y anima); `<details>` solo para auxiliar sin título (leyenda, tabla). Hoy la leyenda de la portada es `<details>` y la de Calendario `Plegable`: no hay una regla única detrás; lo nuevo sigue esta.
- `.plg-inner` lleva `padding: 6px; margin: -6px`: el `overflow: hidden` necesario para animar el alto recortaría el anillo de foco (3 px + 2 px de offset) de lo que hay dentro; el margen negativo compensa y el alto no cambia.

## 12. Estado elegido y pulsado

Dos bugs ya arreglados (NAS-59):

- **Un fondo condicional no se suma a uno fijo.** `bg-surface` + `bg-brand-tint` en la misma lista: con igual especificidad gana el orden del CSS generado, no el del `className`. El fondo base va en la rama contraria: `on ? 'border-brand bg-brand-tint' : 'border-hair bg-surface'` (`Calendario.tsx`).
- **`aria-pressed` no usa `outline`.** El `outline` (3 px, `--focus`, offset 2 px) es solo para el foco. Lo pulsado se marca con anillo interior por `box-shadow` (`aria-pressed:shadow-[inset_0_0_0_3px_var(--brand),inset_0_0_0_5px_var(--surface)]` en los contadores de `MisChakras`; en `.chk-top[aria-pressed='true']` es exterior, 3 px `--surface` + 3 px `--brand`), más señales que no dependen del color: icono de check (`Calendario`), cuadro de letra `bg-brand`, fondo de marca con texto blanco (`LanguageSwitcher`).

## 13. Símbolo

«Anillo de rotación»: tres arcos y un punto en la abertura. Vive en `Logo` (`web/src/components/Icon.tsx`, hereda `text-brand`), `web/public/favicon.svg` y `app/assets/` (`chakra.svg` y los PNG). Geometría, versiones, nombre y color: [BRAND.md](BRAND.md); no se redibuja a ojo.

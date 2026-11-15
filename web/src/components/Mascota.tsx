// Chakarero: agricultor en pixel art. Una letra por color en CUADRO; '.' es transparente.
const CUADRO = [
  '................',
  '.....KKKKK......',
  '....KHHHHHK.....',
  '....KHHHHHK.....',
  '....KBBBBBK.....',
  '..KKKHHHHHKKK...',
  '.KHHHHHHHHHHHK..',
  '..KKKKKKKKKKK...',
  '....KSSSSSK.....',
  '....KSESESK.....',
  '....KSSSSSK.....',
  '.....KSSSK......',
  '...KKPPPPPKK....',
  '..KTTTTTTTTTK...',
  '..KPPPPPPPPPK...',
  '...KKKKKKKKK....',
]

const PALETA: Record<string, string> = {
  K: 'var(--ink)',
  E: 'var(--ink)',
  H: 'var(--medio-solid)',
  B: 'var(--medio-edge)',
  P: 'var(--brand)',
  T: 'var(--brand-tint)',
  S: '#e0ac82', // piel: no hay token de piel
}

// Une píxeles contiguos de la misma fila en un solo rect.
const RECTS = CUADRO.flatMap((fila, y) =>
  [...fila.matchAll(/([^.])\1*/g)].map((m) => ({ x: m.index, y, w: m[0].length, c: PALETA[m[1]] })),
)

export function Mascota({ size = 32, pensando = false }: { size?: number; pensando?: boolean }) {
  return (
    <svg viewBox="0 0 16 16" width={size} height={size} shapeRendering="crispEdges" aria-hidden="true" className={pensando ? 'mascota-salta' : undefined}>
      {RECTS.map((r, i) => <rect key={i} x={r.x} y={r.y} width={r.w} height={1} fill={r.c} />)}
    </svg>
  )
}

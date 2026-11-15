/** Hacia dónde va un gesto horizontal: 1 = zona siguiente (dedo a la izquierda), -1 = anterior, 0 = no es gesto. */
export function direccionGesto(dx: number, dy: number): -1 | 0 | 1 {
  if (Math.abs(dx) < 48 || Math.abs(dx) < 1.5 * Math.abs(dy)) return 0
  return dx < 0 ? 1 : -1
}

/** Zona vecina dando la vuelta; con una sola zona o un id desconocido devuelve `actual`. */
export function zonaVecina(ids: readonly string[], actual: string, dir: -1 | 1): string {
  const i = ids.indexOf(actual)
  if (i < 0 || ids.length < 2) return actual
  return ids[(i + dir + ids.length) % ids.length]
}

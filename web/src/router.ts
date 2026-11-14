import { useSyncExternalStore } from 'react'

// shortcut: enrutador por hash sin librería; pasar a react-router si hacen falta rutas anidadas o parámetros
export const ROUTES = ['/', '/comparar', '/calendario', '/confianza', '/municipio', '/styleguide'] as const
export type Route = (typeof ROUTES)[number]

function current(): Route {
  const path = window.location.hash.replace(/^#/, '') || '/'
  return (ROUTES as readonly string[]).includes(path) ? (path as Route) : '/'
}

function subscribe(cb: () => void) {
  window.addEventListener('hashchange', cb)
  return () => window.removeEventListener('hashchange', cb)
}

export const useRoute = (): Route => useSyncExternalStore(subscribe, current)
export const href = (r: Route) => `#${r}`

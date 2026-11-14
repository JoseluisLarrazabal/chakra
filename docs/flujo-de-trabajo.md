# Flujo de trabajo de CHAKRA: ramas, PR y agentes de IA

Vale para las dos personas del equipo y para sus agentes de IA. Es un hackathon: se entrega el
domingo 15-nov. La regla general es **cortes finos, a `main` rápido, sin romper `main`**.

Tareas: Linear, proyecto «CHAKRA · Entrega». Repo: `JoseluisLarrazabal/chakra` (privado).

## El ciclo, de un vistazo

Un issue de Linear = una rama = un PR.

1. Tomar un issue asignado en Linear y pasarlo a **In Progress**.
2. Crear la rama desde `main` actualizado.
3. Hacer solo lo que pide el issue.
4. Correr las comprobaciones de la carpeta tocada.
5. Abrir el PR con la plantilla de abajo.
6. Si las comprobaciones pasan, mergear uno mismo con **squash** y borrar la rama.
7. Pasar el issue a **Done**.

## Ramas

- Siempre desde `main` al día:

  ```bash
  git checkout main && git pull
  git checkout -b nas-46-descarga-power
  ```

- Nombre: `nas-<número>-<tres o cuatro palabras>`. Con el número del issue, Linear enlaza la
  rama y el PR solos.
- Una rama vive horas, no días. Si una tarea pasa de 2 horas, se parte: se entrega lo que ya
  funciona y el resto va a otro issue.
- Nunca se hace commit directo a `main`. Nunca `push --force` a `main`.
- Si `main` avanzó mientras se trabajaba: `git pull origin main` dentro de la rama antes de
  abrir el PR, y se resuelven los conflictos ahí.

## Quién toca qué

| Carpeta | Dueño |
|---|---|
| `engine/` | CTO |
| `engine/zonas.json`, `engine/cultivos.json`, `engine/descargar_power.py` | Pedro |
| `web/` (código) | CTO |
| `web/src/i18n/*.json` (textos) | Pedro, salvo claves nuevas que añada una pantalla |
| `app/` | CTO |
| `docs/`, `pitch/`, `README.md` | Pedro; `docs/handoff.md` y `docs/design/` son del CTO |

Tocar la carpeta del otro: se avisa antes por chat. **`web/src/types.ts` es el contrato entre el
motor y la app: cualquier cambio va en un PR aparte y lo aprueba la otra persona antes de
mergear.**

## Commits

- En español, con prefijo: `feat:`, `fix:`, `docs:`, `chore:`, `test:`. Ejemplo:
  `feat(engine): descarga diaria de NASA POWER para las tres zonas`.
- El mensaje dice qué cambia y por qué, no cómo.
- **Sin firmas de IA:** nada de `Co-Authored-By` de un asistente ni «Generated with…» en
  commits o PR. El uso de IA se declara una sola vez, en el README y en el formulario de envío
  (issue NAS-29).
- Nunca se suben claves: ni `.env`, ni usuario o clave de Earthdata, ni tokens. Los datos
  bajados que pesen más de 5 MB no van al repo; va el script que los baja.

## Comprobaciones antes del PR

| Carpeta tocada | Comando | Tiene que dar |
|---|---|---|
| `web/` | `cd web && npx tsc -b && npm test && npm run build` | Sin errores |
| `engine/` | `cd engine && pytest` | Todas las pruebas pasan |
| Solo `docs/` o textos | Ninguno; si se tocó `web/src/i18n/`, `cd web && npm test` | |

Si algo falla, no se abre el PR «para arreglar después». Se arregla o se pide ayuda.

## El PR

Título: lo mismo que el commit principal. Cuerpo:

```markdown
Closes NAS-46

## Qué cambia
Dos o tres líneas.

## Cómo probarlo
Los comandos exactos.

## Verificado
Qué se corrió y qué dio.

## No verificado
Lo que no se pudo comprobar. Si no hay nada, se escribe «nada».
```

- PR chico: una tarea, menos de unas 400 líneas. Uno grande se parte.
- **Merge:** quien abre el PR lo mergea con squash en cuanto pasan las comprobaciones. No se
  espera revisión del otro, salvo en dos casos: cambios al contrato (`web/src/types.ts`) y
  cambios en una carpeta ajena.
- El check de Vercel que aparece en el PR no bloquea.
- Después de mergear: borrar la rama y pasar el issue a Done.

## Reglas para el agente de IA

Cada persona trabaja con su agente. El agente sigue este documento igual que la persona, y
además:

1. **Antes de escribir:** lee el issue de Linear completo, `docs/handoff.md` (sección
   «Reanudación») y, si toca interfaz, `docs/design/DESIGN.md`.
2. **Alcance:** hace solo lo que pide el issue. No refactoriza, no renombra y no «mejora»
   archivos que el issue no nombra. Si ve otro problema, lo anota en el PR o crea un issue.
3. **No inventa datos:** ningún valor agronómico, coordenada o cita sale de la memoria del
   modelo. Sale de la fuente, con enlace. Si no hay fuente, se escribe «sin fuente».
4. **Textos de la app:** todo texto visible va en `web/src/i18n/es.json` y `en.json` con la
   misma clave en los dos. Nada de texto fijo en los componentes.
5. **Diseño:** usa los tokens y componentes que ya existen. Texto de 16 px o más, objetivos
   táctiles de 44 px, y el riesgo nunca solo por color.
6. **Dependencias:** no añade ninguna sin que la persona lo apruebe.
7. **Pruebas:** lógica nueva con una rama, un cálculo o un parser lleva al menos una prueba.
8. **Reporta la verdad:** en el PR dice qué corrió y qué no. «No verificado» es una respuesta
   válida; «funciona» sin haberlo corrido no lo es.
9. **Git:** nunca hace commit a `main`, nunca `push --force`, nunca mergea un PR con
   comprobaciones en rojo, nunca sube claves.
10. **Si se traba más de 20 minutos** en lo mismo, para y lo dice, en lugar de seguir
    probando cosas.

Las mismas reglas, en forma corta para que el agente las cargue solo, están en `AGENTS.md` en
la raíz del repo.

## Ritmo del hackathon

- Hitos con hora en Linear: H1 sábado 18:30, H2 sábado 23:59, H3 domingo 10:00, H4 domingo.
- Lo de prioridad baja («Si sobra tiempo») no se empieza mientras quede algo urgente abierto.
- **Domingo 12:00: congelamiento.** Desde esa hora solo entran a `main` arreglos de algo roto.
- Si `main` se rompe, lo primero es revertir el PR que lo rompió (`git revert`), no arreglarlo
  encima.

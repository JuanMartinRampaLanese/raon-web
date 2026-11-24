# AGENTS.md — Instrucciones para Codex (mismo contenido que CLAUDE.md)

Proyecto: **raon-web**, la web pública de RAON (https://raon.uy). Repo **público**.
La especificación está en `SPEC.md` y la arquitectura en `docs/ARQUITECTURA.md`. Leé las dos enteras antes de tocar código.

## Cómo trabajar
- Implementá solo lo que pide la tarea. No agregues secciones, librerías ni textos que no estén en la SPEC.
- Al terminar tiene que pasar `npm run verificar` (tipos, capas, pruebas y build) sin errores ni avisos, y `npm run auditoria`.
- Marcá con `[x]` en `SPEC.md` lo terminado y escribí una entrada en "Registro de avances".
- Si algo es ambiguo, elegí la opción más simple y segura y anotala en el registro.

## Comandos
| Acción | Comando |
|---|---|
| Instalar | `npm ci` |
| Desarrollo | `npm run dev` (http://localhost:3000) |
| Tipos | `npm run typecheck` |
| Capas y reglas de seguridad | `npm run capas` |
| Pruebas | `npm run pruebas` |
| Todo junto | `npm run verificar` |
| Auditar dependencias | `npm run auditoria` |
| Ver el build | `npm start` |

## Reglas que no se negocian
1. **Arquitectura en capas** (`docs/ARQUITECTURA.md`): dominio ← datos ← aplicacion ← presentacion ← app; seguridad ← proxy. Cada capa importa solo de las que tiene debajo. `npm run capas` lo verifica; si falla, se arregla el código, nunca las reglas del script.
2. **Textos y datos de contacto solo en `src/datos/`.** Nunca un número, mail, URL o texto de página escrito a mano en un componente.
3. **Dominio, datos, aplicación y seguridad son TypeScript puro:** sin React, sin Next, sin paquetes; imports relativos con extensión `.ts`.
4. **Sin orígenes externos.** Nada de Google Fonts, CDNs, scripts de terceros ni iframes: la CSP los bloquea. Fuentes con `@fontsource-variable/*`. No usar `next/font/google`.
5. **CSP estricta:** no agregar `'unsafe-inline'` ni `'unsafe-eval'` en producción, ni estilos en línea (`style={…}`): se usa una clase de `globales.css`. Si algo nuevo choca con la CSP, se ajusta lo nuevo, no la CSP.
6. **No bajar los headers de seguridad** de `next.config.ts` ni la política de `src/seguridad/csp.ts`.
7. **Sin JavaScript de cliente** salvo `MenuCelular`. Sin `dangerouslySetInnerHTML` salvo los datos estructurados del layout. Sin `eval`.
8. **No desactivar ni saltear el CI** (`.github/workflows/ci.yml`) **ni Dependabot.** Si `npm audit` falla, se actualiza o se cambia la dependencia; nunca se baja el nivel de la auditoría.
9. **No inventar** clientes, cifras, testimonios ni logos de empresas. Testimonios solo reales y con permiso.
10. Repo público: nunca commitear `.env`, claves ni datos de clientes.
11. Accesibilidad: un solo `<h1>`, `alt`/`aria-label` en lo visual, contraste AA, botones de al menos 44 px.
12. **Diseño:** seguir `docs/PLAN-DISENO.md`. Colores solo como variables de `globales.css`; la paleta sale del logo (noche, plata, cobre); el cobre es el único acento y los colores de estado solo van dentro del producto (cobre = aviso, verde = pagó, rojo = vencido). El emblema se usa tal cual, nunca redibujado.

## Idioma y estilo
- Textos, comentarios, README y commits en **español rioplatense ("vos")**.
- Commits con Conventional Commits en español: `feat: sección de seguridad`, `fix: menú en celular`.
- TypeScript `strict`, sin `any`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

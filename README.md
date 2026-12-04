# RAON — Web

Web de **RAON**, automatización y ciberseguridad para pymes en Uruguay → **https://raon.uy**

Next.js 16, React 19 y TypeScript, organizada en capas (ver [`docs/ARQUITECTURA.md`](docs/ARQUITECTURA.md)). Sin cookies, sin analítica, sin scripts de terceros, con política de contenido estricta (CSP con nonce, sin `'unsafe-inline'`) y headers de seguridad.

## Verla en tu computadora (Windows)

**Una sola vez:** instalá Node.js 22 o más nuevo desde https://nodejs.org (la versión LTS). Para ver si ya lo tenés, abrí una terminal y escribí `node -v`.

1. Abrí la carpeta `raon-web` en VS Code (**Archivo → Abrir carpeta**).
2. Abrí la terminal (**Terminal → Nueva terminal**).
3. Instalá las dependencias (solo la primera vez, tarda un minuto):
   ```
   npm ci
   ```
4. Levantá la web:
   ```
   npm run dev
   ```
5. Abrí **http://localhost:3000** en el navegador. Cada cambio que guardes se ve al instante.

Para cortarla, en la terminal apretá `Ctrl + C`.

### Verla igual que en producción

En modo desarrollo la CSP es más permisiva (React lo necesita para recargar en caliente). Para ver la web exactamente como va a quedar publicada, con la CSP estricta:

```
npm run build
npm start
```

## Comandos

| Para qué | Comando |
|---|---|
| Instalar dependencias | `npm ci` |
| Desarrollo (http://localhost:3000) | `npm run dev` |
| Revisar tipos | `npm run typecheck` |
| Revisar que se respeten las capas y las reglas de seguridad | `npm run capas` |
| Pruebas automáticas | `npm run pruebas` |
| Buscar vulnerabilidades en las dependencias | `npm run auditoria` |
| **Todo junto antes de publicar** | `npm run verificar` |

## Cambiar el WhatsApp, el mail o los textos

- **Contacto:** [`src/datos/sitio.ts`](src/datos/sitio.ts). Mientras `whatsapp` esté vacío, los botones abren el mail.
- **Mensajes precargados:** [`src/datos/mensajes.ts`](src/datos/mensajes.ts).
- **Textos de cada página:** [`src/datos/paginas/`](src/datos/paginas/).
- **Áreas (menú, portada, pie, sitemap):** [`src/datos/areas.ts`](src/datos/areas.ts).

Después de cambiar algo, `npm run pruebas` revisa que el número, el mail y los textos sean válidos.

## Estructura

```
src/
  dominio/        reglas y tipos del negocio (TypeScript puro)
  datos/          textos, contacto y áreas
  aplicacion/     arma lo que necesita cada página: enlaces, menú, SEO, security.txt
  presentacion/   componentes de React, ilustraciones y estilos
  app/            rutas de Next.js (finitas: solo arman cada página)
  seguridad/      política de contenido (CSP) con nonce
  proxy.ts        pone la CSP en cada pedido
pruebas/          pruebas automáticas de cada capa
scripts/          verificación de capas y reglas de seguridad
docs/             arquitectura y plan de diseño
public/marca/     emblema en WebP
.github/          CI (verificación en cada cambio) y Dependabot
```

## Publicar

Ver la sección 7 de [`SPEC.md`](SPEC.md) (GitHub → Netlify → Cloudflare).

© 2026 RAON · Montevideo, Uruguay

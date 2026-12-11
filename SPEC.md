# SPEC — raon-web (web de RAON)

Web pública de **RAON**, agencia de automatización e IA para pymes de Uruguay.
Dominio: **https://raon.uy** (raon.com.uy redirige acá). Hosting: **Netlify** (plan gratis: permite uso comercial; el plan gratis de Vercel no). Si algún día se pasa a Vercel Pro, solo cambia la sección 7. DNS y mail: **Cloudflare**.

El objetivo de la página es **que el visitante escriba por WhatsApp o mail** para pedir una charla de 15 min o la prueba de 24 h de cobranza automática.

---

## 1. Stack

| Pieza | Elección | Por qué |
|---|---|---|
| Framework | Next.js 16 (App Router) + React 19 + TypeScript `strict` | Estándar y bien soportado en Netlify |
| Estilos | Un solo `src/presentacion/estilos/globales.css` con variables CSS | Sin Tailwind ni librerías de UI: menos dependencias |
| Fuentes | `@fontsource-variable/mona-sans` (ancho y peso variables) | Se sirve desde el propio dominio. **No usar `next/font/google`** (necesita internet en el build y manda datos a Google) |
| Arquitectura | En capas: dominio, datos, aplicación, presentación y rutas, más seguridad transversal | Cada parte cambia sin romper las otras. Ver `docs/ARQUITECTURA.md`; `npm run capas` lo verifica |
| JS en el cliente | Solo `MenuCelular` | Todo lo demás son Server Components. El menú del celular usa el popover nativo; las preguntas frecuentes, `<details>` |
| Pruebas | `node --test` sobre las capas de TypeScript puro | Sin librerías de pruebas: Node 22 ejecuta TypeScript directo |
| Analítica | Ninguna por ahora | Si se agrega, que sea sin cookies |

## 2. Configuración en un solo lugar

Todo dato de contacto vive en **`src/datos/sitio.ts`**, y todo texto de página en **`src/datos/paginas/`**. Ningún componente escribe a mano un número, mail, URL o texto.

```ts
export const sitio: Sitio = {
  nombre: "RAON",
  url: "https://raon.uy",
  email: "contacto@raon.uy",
  whatsapp: "59891203644", // solo dígitos, con código de país y sin el 0 inicial
  ciudad: "Montevideo, Uruguay",
  instagram: "",           // ej. "https://instagram.com/raon.uy"
  linkedin: "https://www.linkedin.com/in/juanmartinrampa",
  github: "https://github.com/JuanMartinRampaLanese",
};
```

`npm run pruebas` falla si el mail, el número o la URL no son válidos.

- La acción principal de todas las páginas (`src/datos/acciones.ts`) es «Pedir una charla de 15 min». Se escribe igual en el menú, el hero, el cierre y la barra del celular.
- Las acciones generales abren WhatsApp con un **mensaje precargado** según su motivo (charla o consulta general), en `src/datos/mensajes.ts`. Cada producto tiene su mensaje propio en `src/datos/productos.ts`. Si `whatsapp` está vacío, abren el mail con el asunto ya escrito.

## 3. Páginas: una por área

La web es una portada de marca más **una landing por área**. Las áreas viven en **`src/datos/areas.ts`**; la portada, el menú, el pie y el sitemap se arman solos con esa lista.

### `/` — Portada (la marca)
| Ancla | Contenido |
|---|---|
| `#inicio` | Emblema, wordmark RAON, H1 «Automatización y ciberseguridad para pymes en Uruguay», subtítulo, botones «Pedir una charla de 15 min» y «Ver servicios», formulario de chequeo de dominio y ofertas de cobranza y herramientas de seguridad |
| `#areas` | «Servicios de RAON»: una tarjeta por área con resumen, 4 puntos, un dato destacado y el botón a su página |
| `#quien` | «Quién está detrás»: foto, perfil de Juan Martín Rampa y enlaces a LinkedIn y GitHub |
| `#contacto` | «Menos tareas repetidas, menos puertas abiertas.», charla de 15 min y canales de mail/WhatsApp |

### `/automatizacion`
| Ancla | Contenido |
|---|---|
| `#inicio` | H1 «Automatización para pymes en Uruguay», 3 datos, acción «Pedir una charla de 15 min» y enlace a las demos |
| `#productos` | Cards de cobranza automática y conciliación bancaria, con sus puntos, contacto y enlace externo a cada demo |
| `#otras` | Cards simples de agente de WhatsApp, lectura de facturas y automatizaciones a medida |
| `#trabajamos` | 3 pasos: charla de 15 minutos, prueba con datos del negocio y activación |
| `#quien` | «Quién está detrás»: el mismo perfil de la portada |
| `#preguntas` | 4 preguntas frecuentes sobre demos, sistemas, datos de clientes y precio |
| `#contacto` | «Que las tareas repetidas se hagan solas.», charla y precio de lanzamiento |

### `/ciberseguridad`
| Ancla | Contenido |
|---|---|
| `#inicio` | H1 «Ciberseguridad para pymes en Uruguay», qué revisamos, 3 datos, un informe de revisión de ejemplo, acción «Pedir una charla de 15 min» y enlace a las herramientas |
| `#revision` | «Qué revisamos»: las 6 áreas (dos pasos, contraseñas filtradas, copias, SPF/DKIM/DMARC, equipos, ex empleados) |
| `#herramientas` | «Probá nuestras herramientas»: chequeo de dominio y correo y analizador de phishing gratis, más una demo de vigilancia mensual |
| `#empezar` | «Cómo trabajamos»: 3 pasos desde la charla inicial y cómo cuidamos tu información (Ley 18.331) |
| `#quien` | «Quién está detrás»: el mismo perfil de la portada |
| `#preguntas` | 6 preguntas frecuentes, empezando por «¿Cuánto cuesta la revisión?» |
| `#contacto` | «Cerrá las puertas antes de que alguien entre.», charla de 15 min sin compromiso |

### `/privacidad`
Política de privacidad (Ley 18.331): responsable, visita a la web, envío directo del formulario a chequeo.raon.uy, datos técnicos de Netlify, contacto por WhatsApp o mail, derechos y cómo ejercerlos, reclamo ante la URCDP. Enlazada en el pie e incluida en el sitemap. Textos en `src/datos/paginas/privacidad.ts`. **JuanMa los revisa antes de publicar.**

### Cómo sumar un área nueva
Paso a paso, capa por capa, en **`docs/ARQUITECTURA.md`** («Cómo sumar un área nueva»). La portada, el menú, el pie y el sitemap la muestran solos.

### Cómo sumar un producto
Agregá una entrada en **`src/datos/productos.ts`** con su `area`. Si tiene `demo`, sale en la vitrina de su área. En automatización, los productos sin demo aparecen en «Otras automatizaciones». En ciberseguridad, todos llevan `demo`. El detalle está en `docs/ARQUITECTURA.md` («Cómo sumar un producto»).

A 1024 px o más de ancho, solo el hero ocupa como mínimo una pantalla debajo de la cabecera. Las demás secciones toman la altura de su contenido más el padding. A 1440 px, el espacio vacío encima o debajo del contenido no supera los 120 px por lado, aparte del padding. No inventar cifras, clientes ni testimonios. Los montos, nombres y hallazgos de las interfaces son ejemplos y llevan la etiqueta «Ejemplo».

## 4. Diseño

El plan completo está en `docs/PLAN-DISENO.md`.

- **Paleta = el logo (tema oscuro):** noche `#05080D` (fondo, el del emblema), grafito `#0D121B` (sección alternada), grafito-2 `#151B26` (panel y tarjetas), plata `#E8ECF1` (texto), acero `#A3AEBD` (texto secundario), cobre `#C9965B` (único acento: acción principal con texto noche, checks), verde `#3BC68D` (pagó), rojo `#F07070` (vencido / llamar); el aviso usa el cobre. Colores solo como variables en `globales.css`.
- **Tipografía:** Mona Sans. Títulos expandidos (`font-stretch: 112%`) y pesados; texto a 17 px. Wordmark RAON en plata metálica con espaciado 0,3 em. Cifras proporcionales (las tabulares de Mona Sans parecen monoespaciadas).
- **Radios:** 6 px chips internos, 10 px botones, 18 px paneles.
- **Logo:** el emblema Seraphos tal cual, sin redibujar (`src/presentacion/componentes/Emblema.tsx`, archivos en `public/marca/`), favicon `src/app/icon.png` e ícono de iPhone `src/app/apple-icon.png`. Si aparece el archivo original en alta resolución, reemplazar `public/marca/emblema.webp`. La mascota queda para más adelante.
- **Celular:** menú a pantalla completa, botones a ancho completo y barra fija con la acción principal de cada página, que aparece después del hero.
- **Movimiento:** en la portada el hero entra una vez al cargar y un destello metálico cruza las alas del emblema 3 veces (máscara con la forma del logo, solo `transform`). En automatización entra el texto del hero. En ciberseguridad el informe del hero se arma en orden al cargar. Con `prefers-reduced-motion` quedan solo fundidos. Nada de fade al hacer scroll en las secciones.

## 5. SEO y redes

- `<html lang="es-UY">`. Título, descripción, canonical y Open Graph propios en cada página con `metadatosDePagina` (`src/aplicacion/seo.ts`), a partir de los `metadatos` de cada página en `src/datos/paginas/`.
- Open Graph y Twitter card con imagen fija `src/app/opengraph-image.png` (1200×630) y su texto alternativo.
- `theme-color` `#05080D` y `color-scheme: dark`, igual al fondo.
- `robots.ts` y `sitemap.ts` (portada, todas las áreas de `areas.ts` y `/privacidad`).
- Datos estructurados JSON-LD tipo `ProfessionalService` con nombre, URL, mail, ciudad y área (Uruguay).

## 6. Seguridad (RAON vende seguridad: la web tiene que dar el ejemplo)

**Política de contenido (CSP) con nonce**, armada en `src/seguridad/csp.ts` y puesta por `src/proxy.ts` en cada pedido:

- `script-src 'self' 'nonce-…' 'strict-dynamic'` y `style-src 'self' 'nonce-…'`: solo corre lo que lleva el nonce del pedido. **En producción no hay `'unsafe-inline'` ni `'unsafe-eval'`.**
- `default-src 'self'`, `img-src 'self'`, `font-src 'self'`, `connect-src 'self'`: sin orígenes externos.
- `object-src 'none'`, `base-uri 'none'`, `form-action https://chequeo.raon.uy`, `frame-ancestors 'none'`, `upgrade-insecure-requests`.
- `form-action` permite exclusivamente el envío del formulario de portada al chequeo de dominio. La acción GET se deriva de la demo del chequeo y se abre en otra pestaña.
- Consecuencia: las páginas se arman en cada pedido (dinámicas). Sin estilos en línea: los tamaños y el orden de las animaciones van por clase.

Demás headers en `next.config.ts` para todas las rutas:

- `Strict-Transport-Security: max-age=31536000; includeSubDomains`
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`
- `X-Frame-Options: DENY`
- `Cross-Origin-Opener-Policy: same-origin`
- `poweredByHeader: false`

Además: `/.well-known/security.txt` (RFC 9116) generado desde `src/datos/sitio.ts`, y `npm run capas` frena el build si aparece `"use client"` fuera de `MenuCelular`, `dangerouslySetInnerHTML` fuera del layout, `eval` o estilos en línea.

Meta: **A o A+ en securityheaders.com** y sin avisos en la consola del navegador.

El proceso que mantiene todo esto en el tiempo (dependencias, CI, cuentas y DNS) está en la **Fase 1.5**.

## 7. Publicación

1. Repo `raon-web` en GitHub (público).
2. Netlify → Import from Git → `raon-web`. Variable `NODE_VERSION=22`. Cada publicación a producción gasta 15 de los 300 créditos del mes; las vistas previas de los PR no gastan. Juntar cambios en un solo PR.
3. Netlify → Project configuration → Access & security → Visitor access: sin protección recién cuando JuanMa revisó la web.
4. Netlify → Domain management: agregar `raon.uy` y `www.raon.uy` (www redirige a raon.uy).
5. Cloudflare → raon.uy → DNS: crear los registros que pide Netlify con la **nube en gris (DNS only)**. No tocar los MX ni el SPF/DKIM del mail.
6. Cloudflare → raon.com.uy:
   - DNS: registros `A` para `@` y `www` apuntando a `192.0.2.1` con la **nube naranja (Proxied)**. Es una IP de relleno: Cloudflare responde la redirección antes de llegar ahí.
   - Rules → Redirect Rules → Create rule → Wildcard pattern. Request URL: `https://*raon.com.uy/*`. Target URL: `https://raon.uy/${2}`. Status 301. Marcar "Preserve query string".
7. Demos: `conciliacion.raon.uy` y `cobranza.raon.uy` son proyectos de Vercel aparte (repos `raon-conciliacion-bancaria` y `raon-cobranza-automatica`, `NEXT_PUBLIC_DEMO_MODE=true`), con CNAME en Cloudflare en DNS only. Si un cliente compra el producto, su versión real va en otro hosting.
   - `chequeo.raon.uy` (repo `raon-chequeo-dominio`) y `analizador.raon.uy` (repo `raon-analizador-phishing`) son herramientas reales y gratis.
   - `vigilancia.raon.uy` (repo `raon-vigilancia`, `NEXT_PUBLIC_DEMO_MODE=true`) muestra una demo. La vigilancia real corre en Netlify y su panel es solo para RAON.
   - Los tres proyectos de ciberseguridad se publican en Vercel, con CNAME en Cloudflare en DNS only.

## 8. Fases

### Fase 1 — Landing estática
- [x] Proyecto Next.js con TypeScript strict, fuentes locales y estilos globales
- [x] Las secciones con los textos del diseño
- [x] Contacto y mensajes precargados (hoy en `src/datos/sitio.ts` y `src/datos/mensajes.ts`)
- [x] Favicon, Open Graph, robots, sitemap y JSON-LD
- [x] Headers de seguridad
- [x] `npm run build` sin errores ni avisos
- [x] Cargar el número de WhatsApp real en `src/datos/sitio.ts` (+598 91 203 644)

### Fase 1.5 — Seguridad antes de publicar

Los headers protegen la página; esta fase protege todo lo que la rodea (dependencias, cuentas, DNS y mail) y hace que siga segura sin revisarla a mano.

**Codex (en el repo)**
- [x] `.github/dependabot.yml`: ecosistemas `npm` y `github-actions`, revisión semanal, actualizaciones menores y de parche agrupadas en un solo PR.
- [x] `.github/workflows/ci.yml`: en cada push y PR a `main` corre `npm ci`, `npm run verificar` (tipos, capas, pruebas y build) y `npm run auditoria` (`npm audit --omit=dev --audit-level=high`). Node 22 LTS, `permissions: contents: read`, acciones oficiales de GitHub en su última versión mayor.
- [x] `security.txt` (RFC 9116) en `/.well-known/security.txt`, generado por un route handler estático que toma el mail de `src/datos/sitio.ts` (nunca escrito a mano). Campos: `Contact`, `Expires` (fecha del build + 1 año), `Preferred-Languages: es, en` y `Canonical`. Si Next no toma la carpeta `.well-known`, servirlo en `/security.txt` y sumar un rewrite en `next.config.ts`.
- [x] Página `/privacidad` (se adelanta de la Fase 3), con la misma estructura que las demás (`Cabecera` y `Pie`) y metadatos con `metadatosDePagina`. Contenido: la web no usa cookies ni analítica. El único formulario envía al chequeo de dominio. Netlify registra datos técnicos de cada visita, como la IP. Se explica qué se hace con lo que llega por WhatsApp o mail, quién es el responsable (RAON, Montevideo), cuáles son los derechos (Ley 18.331) y cómo ejercerlos por mail. Incluye la fecha de actualización. Link en el `Pie` e incluida en el sitemap.
- [x] Probar con `npm run build && npm start` que la consola del navegador no muestre bloqueos de CSP en ninguna página. Si Next necesita algo que la CSP bloquea, no aflojar la CSP: anotarlo en el registro y avisar a JuanMa.
- [x] CSP sin `'unsafe-inline'`: nonce por pedido (`src/proxy.ts` + `src/seguridad/csp.ts`).
- [x] Arquitectura en capas con verificación automática (`npm run capas`) y pruebas (`npm run pruebas`).
- [ ] JuanMa revisa los textos de `/privacidad` (`src/datos/paginas/privacidad.ts`).

**JuanMa (a mano, en cada panel)**
- [ ] Verificación en dos pasos con app o llave de seguridad (no SMS) en GitHub, Netlify, Vercel, Cloudflare, el registrador de los dominios `.uy` y la casilla `contacto@raon.uy`. Guardar los códigos de recuperación fuera de la compu.
- [x] GitHub → repo → Settings → Rules → Rulesets: regla para `main` que pida PR con el CI en verde y bloquee force push y borrado.
- [x] GitHub → repo → Settings → Advanced Security (o Code security): Dependabot alerts, secret scanning y push protection activados.
- [ ] Cloudflare → raon.uy y raon.com.uy → DNS → Settings: activar DNSSEC y cargar el registro DS que da Cloudflare en el registrador.
- [ ] Cloudflare → raon.uy → DNS: el CAA tiene que permitir a la autoridad que emite los certificados de Netlify (la web) y de Vercel (las demos); las dos usan Let's Encrypt. Confirmarlo en los certificados activos antes de agregar `0 issue "letsencrypt.org"`.
- [ ] Cloudflare → raon.com.uy → DNS (este dominio no manda mail): TXT `@` → `v=spf1 -all` y TXT `_dmarc` → `v=DMARC1; p=reject; sp=reject; adkim=s; aspf=s`. Así nadie puede mandar mails haciéndose pasar por él.
- [ ] raon.uy (sí manda mail): verificar que existan SPF, DKIM y DMARC, sin tocar lo que ya funciona. Es lo mismo que el chequeo de dominio muestra para cualquier dominio.

### Fase 2 — Publicar
- [x] Repo en GitHub
- [x] Deploy en Netlify (privado en `raon-web.netlify.app`)
- [ ] raon.uy y www apuntando a Netlify
- [ ] raon.com.uy redirigiendo a raon.uy
- [ ] securityheaders.com en A o A+
- [ ] internet.nl: raon.uy sin fallas en HTTPS, DNSSEC y mail (SPF, DKIM y DMARC)

### Fase 3 — Mejoras (después de los primeros clientes)
- [ ] Video demo de 2 min de cobranza embebido (autoalojado, sin YouTube, para no romper la CSP)
- [x] Link a las demos online de cobranza y conciliación
- [x] Links a las herramientas de ciberseguridad (chequeo, analizador y demo de vigilancia).
- [x] Perfil de Juan Martín Rampa en las tres páginas y formulario de chequeo en la portada.
- [ ] Testimonios reales (solo con permiso por escrito)

---

## Registro de avances

- **10/12/2026** — Se agregó «Quién está detrás» a las tres páginas con la foto original y los enlaces a LinkedIn y GitHub. El chequeo se envía desde el hero a la demo por GET. Se ajustó el tamaño del emblema y del wordmark para que entre el panel, y solo los heroes conservan la altura de pantalla completa. Se habilitó únicamente el origen del chequeo en `form-action`. En el build local se verificaron el perfil, el espaciado y la consola de Chrome a 1440 × 900 y 390 px. El envío de `raon.uy` abrió `chequeo.raon.uy/d/raon.uy` en otra pestaña. JuanMa tiene que revisar el texto de privacidad sobre el formulario antes de publicar. En la vista previa, probar a mano los enlaces del perfil y repetir el envío desde la portada.
- **10/12/2026** — Se quitó `browsing-topics=()` de `Permissions-Policy`. Se comprobó con el build de producción que el aviso desapareció de la consola de Chrome en `/`, `/automatizacion` y `/ciberseguridad`.
- **10/12/2026** — Se retiró la oferta pública de revisión sin costo. La revisión sigue como servicio y «Pedir una charla de 15 min» es la acción principal en toda la web. El chequeo y el analizador siguen siendo gratis y se mantiene la prueba de cobranza de 24 horas. Se actualizaron los metadatos, la portada, la landing y el contacto del chequeo. Se agregó una prueba que busca las frases de la oferta anterior en los datos públicos. Se verificaron los textos en `/`, `/automatizacion` y `/ciberseguridad` a 390 y 1440 px, junto con el menú y la barra móvil de ciberseguridad. La consola quedó libre de errores de CSP. Chrome avisó que no reconoce `browsing-topics` en el encabezado `Permissions-Policy` existente.
- **05/12/2026** — `/ciberseguridad` comparte la vitrina de `/automatizacion` y muestra el chequeo, el analizador y la demo de vigilancia. Los productos se agrupan por área y cada enlace tiene su propio texto. Se retiraron el teléfono de avisos y las promesas de vigilancia que ya no corresponden en la landing y la portada. La vitrina de tres cards va en una sola fila desde 1100 px y en una columna por debajo. Se probó el build en Chrome a 390, 1099, 1100, 1280 y 1440 px, con consola sin errores de CSP. Se comprobó la apertura de las tres pestañas, el menú y la barra «Pedir revisión gratis» en celular, los textos de la portada y la vitrina de automatización. JuanMa tiene que conectar `chequeo.raon.uy`, `analizador.raon.uy` y `vigilancia.raon.uy` antes de aceptar el PR. Probar a mano que carguen los tres destinos y que los contactos de las cards abran con su mensaje precargado.
- **01/12/2026 (v6.1)** — Se retira la firma personal de JuanMa del cierre compartido en `/`, `/automatizacion` y `/ciberseguridad`. El cierre conserva título, bajada, acción principal, WhatsApp, mail y emblema, sin monograma ni bloque divisorio. También se eliminan el dato, el contrato de dominio, la preparación en Aplicación y los estilos que quedaron sin uso. Se probaron a mano los tres cierres a 1440 y 390 px: no quedan huecos ni líneas sueltas.
- **01/12/2026 (v6)** — `/automatizacion` pasa a ser una vitrina dirigida por `src/datos/productos.ts`: cobranza y conciliación aparecen con sus demos externas, y agente de WhatsApp, lectura de facturas y automatizaciones a medida quedan como cards simples. Cada producto prepara su propio contacto en Aplicación; el hero, la cabecera, el cierre y la barra del celular usan «Pedir una charla de 15 min». Se eliminan el chat, la línea de tiempo, el panel y sus estilos exclusivos. La web principal pasa de Vercel a Netlify en la política de privacidad y la documentación; las demos siguen como proyectos separados de Vercel. JuanMa tiene que revisar otra vez el texto de `/privacidad` antes de publicar. Probar a mano: demos y mensajes de cada producto; `/automatizacion` a 1440 y 390 px; menú celular y barra fija; consola sin errores de CSP; y que `/` y `/ciberseguridad` no cambien.
- **20/11/2026 (v5.1)** — WhatsApp cargado: `59891203644` (+598 91 203 644). Los botones de acción pasan de mail a WhatsApp con el mensaje precargado de cada página; el cierre muestra WhatsApp y mail; el JSON-LD suma `telephone`.
- **20/11/2026 (v5)** — Arquitectura en capas: `dominio` (reglas y tipos), `datos` (textos, contacto, áreas), `aplicacion` (enlaces, menú, SEO, security.txt), `presentacion` (componentes, ilustraciones, estilos) y `app` (rutas finitas), más `seguridad` transversal. Reglas verificadas por `scripts/verificar-capas.mjs` (`npm run capas`) y 29 pruebas con `node --test` (`npm run pruebas`). CSP endurecida: se sacó `'unsafe-inline'` de scripts y estilos; ahora cada pedido lleva un nonce (`src/proxy.ts`) y las páginas son dinámicas. Se probó `experimental.sri` de Next como alternativa estática y no sirve: los scripts en línea de Next quedan bloqueados. Estilos en línea reemplazados por clases (`.orden-N`, `.emblema-N`) y barras del panel en SVG. Hechos los ítems de Codex de la Fase 1.5: Dependabot, CI, `security.txt` y `/privacidad` (pendiente que JuanMa revise los textos). Mismo texto, enlaces y diseño que v4: se compararon las páginas antes y después en Chrome (compu y celular), sin errores en consola ni violaciones de CSP. Los montos usan espacio duro (`$ 8.500` no se corta). Arquitectura y cómo sumar un área: `docs/ARQUITECTURA.md`.
- **20/11/2026** — Se agrega la Fase 1.5 (seguridad antes de publicar): Dependabot, CI con auditoría de dependencias, `security.txt`, prueba de la CSP en el navegador y `/privacidad` (adelantada de la Fase 3), más una lista de pasos a mano para JuanMa (dos pasos en todas las cuentas, reglas de `main`, DNSSEC, CAA y SPF/DMARC en raon.com.uy). En la Fase 2 se suma el chequeo en internet.nl.
- **18/11/2026 (v4)** — Una landing por área: portada de marca en `/`, `/automatizacion` (cobranza y otras automatizaciones) y `/ciberseguridad` (revisión gratis, vigilancia mensual, cómo trabajamos). Áreas en `src/config/areas.ts`, piezas compartidas en `src/components/Estructura.tsx`, una acción principal por página. Confirmar con JuanMa los compromisos de ciberseguridad marcados en el plan de diseño.
- **18/11/2026 (v3)** — Paleta oscura sacada del logo Seraphos (noche, plata, cobre). Hero de marca (emblema + RAON + H1 de categoría); el chat pasó a la nueva sección `#cobranza`. Emblema en cabecera, cierre, pie, 404, favicon e imagen para redes; se borró la mascota robot.
- **17/11/2026 (v2)** — Rediseño: paleta nueva atada a los estados de una deuda, Mona Sans, una sección por pantalla, interfaz real del producto en el hero y en «Qué incluye», H1 que nombra la categoría, menú de celular y barra de acción. Se sacaron la sección «problema» (01/02/03), «Quién está detrás» (pasó al cierre y a seguridad), las etiquetas en mayúsculas, la palabra resaltada y las flechas de los botones. Probar a mano: menú del celular, barra fija y botones de WhatsApp con el número real.
- **17/11/2026** — Fase 1 hecha a partir del diseño "RAON — Landing". Decisiones: fuentes autoalojadas (sin Google Fonts) para que la CSP no tenga orígenes externos; sin JS de cliente; menú reducido en celular; botón de WhatsApp oculto mientras `whatsapp` esté vacío. Probar a mano: los botones de WhatsApp en el celular abren la app con el texto precargado.

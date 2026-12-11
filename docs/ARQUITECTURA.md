# Arquitectura de raon-web

La web está organizada en **capas**. Cada capa tiene una sola responsabilidad y solo puede usar las capas que tiene debajo. Así, cambiar una parte no rompe las demás: si mañana los textos salen de una base de datos, solo cambian las capas de datos y aplicación; la presentación no se entera.

```
            app/  (rutas de Next.js)
              │
       presentacion/  (cómo se ve)
              │
        aplicacion/  (qué necesita cada página)
          │       │
      datos/      │  (los textos y la configuración)
          │       │
         dominio/   (las reglas del negocio)

   seguridad/ ← proxy.ts   (transversal: CSP y nonce)
```

## Las capas

| Capa | Carpeta | Qué hace | Puede usar |
|---|---|---|---|
| **Dominio** | `src/dominio/` | Reglas y tipos del negocio: cómo se arma un enlace de WhatsApp, qué es un área, qué forma tiene cada página. TypeScript puro. | Nada |
| **Datos** | `src/datos/` | Los textos, la configuración de contacto y la lista de áreas. Hoy son archivos; mañana puede ser una base de datos o un CMS. | Dominio |
| **Aplicación** | `src/aplicacion/` | Junta reglas y datos y le da a la presentación lo que necesita: el enlace de cada botón, el menú, los metadatos, el sitemap, `security.txt`. | Dominio, Datos |
| **Presentación** | `src/presentacion/` | Componentes de React y estilos. Dibuja; no sabe de dónde salen los datos. | Dominio, Aplicación, `react` |
| **Rutas** | `src/app/` | Archivos de Next.js. Solo arman cada página: piden el contenido a Aplicación y se lo pasan a Presentación. | Dominio, Aplicación, Presentación, `next`, `react` |
| **Seguridad** | `src/seguridad/` | Política de contenido (CSP) con nonce. Transversal: no depende de nadie. | Nada |
| **Proxy** | `src/proxy.ts` | Se ejecuta antes de cada página y pone la CSP con un nonce nuevo. | Seguridad, `next` |

Dominio, Datos, Aplicación y Seguridad son **TypeScript puro**: no importan React, Next ni ningún paquete. Por eso se prueban con Node directamente (`npm run pruebas`) y por eso importan con ruta relativa y extensión `.ts` (`../dominio/contacto.ts`). Presentación y Rutas usan el alias `@/`.

## Las reglas se verifican solas

`npm run capas` (`scripts/verificar-capas.mjs`) revisa todos los archivos de `src/` y frena el build si:

- una capa importa de otra que no le corresponde (por ejemplo, Presentación leyendo Datos directo);
- una capa usa un paquete que no le corresponde (por ejemplo, Dominio importando `react`);
- hay un archivo fuera de las capas;
- aparece `"use client"` fuera de `presentacion/componentes/MenuCelular.tsx` (el único JavaScript que llega al navegador);
- aparece `dangerouslySetInnerHTML` fuera de `app/layout.tsx` (los datos estructurados para buscadores);
- aparece `eval` o `new Function`;
- aparece un estilo en línea (`style={…}`): la CSP los bloquea, se usa una clase de `globales.css`.

Corre en el CI de GitHub en cada cambio, junto con los tipos, las pruebas, el build y la auditoría de dependencias.

## Seguridad

- **CSP con nonce** (`src/seguridad/csp.ts` + `src/proxy.ts`): en cada pedido se crea un número aleatorio de 128 bits y solo corren los scripts y estilos que lo llevan. Un script inyectado no lo tiene, así que no corre. En producción no hay `'unsafe-inline'` ni `'unsafe-eval'`. El único origen externo permitido es `https://chequeo.raon.uy` en `form-action`.
- Como el nonce cambia en cada pedido, las páginas se arman en el momento (en Netlify, cada visita ejecuta una función). Es el precio de no permitir código en línea; para una landing es despreciable.
- **Demás headers** en `next.config.ts`: HSTS, `nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`, sin `X-Powered-By`.
- **`security.txt`** en `/.well-known/security.txt` (RFC 9116), generado desde los datos de contacto.
- **Sin cookies, analítica ni recursos de terceros.** El formulario de la portada envía directamente al chequeo de dominio.

## Cómo sumar un área nueva

Ejemplo: «Marketing» en `raon.uy/marketing`.

1. **Dominio** — en `src/dominio/paginas.ts`, definí la forma de su página (`PaginaMarketing`). Si comparte estructura con otra landing, reusá `HeroDeArea`, `Encabezado`, `ItemConIcono`, `Paso`, `Pregunta`, `Cierre`.
2. **Datos** —
   - si tiene una acción nueva, sumala en `src/datos/acciones.ts` y su mensaje en `src/datos/mensajes.ts` (y el motivo en `Motivo`, en `src/dominio/contacto.ts`);
   - sumá el área en `src/datos/areas.ts`;
   - escribí los textos en `src/datos/paginas/marketing.ts`.
3. **Aplicación** — en `src/aplicacion/paginas.ts`, sumá `contenidoDeMarketing()` y la ruta en `paginasPublicas()` (sitemap).
4. **Presentación** — creá `src/presentacion/paginas/Marketing.tsx` combinando las piezas de `secciones/Comunes.tsx` (`HeroDeArea`, `EncabezadoDeSeccion`, `ListaDeItems`, `Pasos`, `Preguntas`) con `Cabecera`, `Cierre` y `Pie`.
5. **Ruta** — creá `src/app/marketing/page.tsx` copiando `src/app/automatizacion/page.tsx`.
6. Corré `npm run verificar`. El menú, el pie, la portada y el sitemap la muestran solos.

## Cómo sumar un producto

Agregá una sola entrada en `src/datos/productos.ts` con su `area`, el slug definido en `src/datos/areas.ts`. Si lleva `demo` con una URL válida y el texto del botón, aparece en la vitrina de su área. En automatización, los productos sin demo aparecen en «Otras automatizaciones». En ciberseguridad, todos llevan `demo` porque la página no tiene una sección para productos sin demo. La capa de aplicación prepara automáticamente el enlace externo y el contacto con el mensaje propio del producto.

## Decisiones

- **Ilustraciones con datos propios.** El informe de revisión (`presentacion/ilustraciones/`) es un dibujo: sus hallazgos de ejemplo viven con el dibujo y llevan la etiqueta «Ejemplo».
- **Sin dependencias para verificar capas.** El script es Node puro para que se pueda leer entero y no sume paquetes de terceros.
- **Barras del panel en SVG.** El ancho va como atributo del SVG y no como estilo en línea, para cumplir la CSP.

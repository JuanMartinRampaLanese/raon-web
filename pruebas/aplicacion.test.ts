// Pruebas de la capa de aplicación: lo que le llega a la presentación.

import { test } from "node:test";
import assert from "node:assert/strict";
import { enlaceDeContacto } from "../src/dominio/contacto.ts";
import { canalesDeContacto, enlaceDeAccion } from "../src/aplicacion/contacto.ts";
import { enlacesDelMenu, enlacesDelPie } from "../src/aplicacion/navegacion.ts";
import { contenidoDeAutomatizacion, contenidoDeCiberseguridad } from "../src/aplicacion/paginas.ts";
import { datosEstructuradosComoJson, entradasDelSitemap, metadatosDePagina } from "../src/aplicacion/seo.ts";
import { contenidoSecurityTxt } from "../src/aplicacion/seguridad.ts";
import { acciones } from "../src/datos/acciones.ts";
import { areas } from "../src/datos/areas.ts";
import { productos } from "../src/datos/productos.ts";
import { sitio } from "../src/datos/sitio.ts";

test("cada acción tiene un enlace de contacto (WhatsApp o mail)", () => {
  for (const accion of Object.values(acciones)) {
    const e = enlaceDeAccion(accion);
    assert.match(e.href, /^(https:\/\/wa\.me\/|mailto:)/);
  }
});

test("el mail siempre está entre los canales", () => {
  assert.ok(canalesDeContacto().some((c) => c.tipo === "mail"));
});

test("el menú tiene todas las áreas, marca la actual y termina en Contacto", () => {
  const menu = enlacesDelMenu("ciberseguridad");
  assert.equal(menu.length, areas.length + 1);
  assert.equal(menu.find((l) => l.href === "/ciberseguridad")?.actual, true);
  assert.equal(menu.at(-1)?.href, "#contacto");
});

test("el pie enlaza la política de privacidad", () => {
  assert.ok(enlacesDelPie().some((l) => l.href === "/privacidad"));
});

test("el sitemap incluye la portada, todas las áreas y privacidad", () => {
  const urls = entradasDelSitemap(new Date()).map((e) => e.url);
  assert.ok(urls.includes("https://raon.uy"));
  for (const a of areas) assert.ok(urls.includes(`https://raon.uy/${a.slug}`), `falta /${a.slug}`);
  assert.ok(urls.includes("https://raon.uy/privacidad"));
});

test("los metadatos llevan canonical y Open Graph", () => {
  const m = metadatosDePagina({ ruta: "/x", titulo: "Título de prueba", descripcion: "Descripción" });
  assert.equal(m.alternates.canonical, "/x");
  assert.equal(m.openGraph.locale, "es_UY");
});

test("los datos estructurados no pueden cerrar la etiqueta <script>", () => {
  assert.ok(!datosEstructuradosComoJson().includes("<"));
});

test("security.txt cumple el RFC 9116 y vence en menos de un año", () => {
  const hoy = new Date("2026-11-20T12:00:00Z");
  const texto = contenidoSecurityTxt(hoy);
  assert.match(texto, /^Contact: mailto:contacto@raon\.uy$/m);
  assert.match(texto, /^Canonical: https:\/\/raon\.uy\/\.well-known\/security\.txt$/m);
  const vence = new Date(/^Expires: (.+)$/m.exec(texto)?.[1] ?? "");
  const dias = (vence.getTime() - hoy.getTime()) / 86_400_000;
  assert.ok(dias > 300 && dias < 365, `vence en ${dias} días`);
});

test("automatización mantiene sus dos demos y sus tres productos sin demo", () => {
  const { conDemo, sinDemo } = contenidoDeAutomatizacion().productos;
  assert.deepEqual(conDemo.map((producto) => producto.slug), ["cobranza", "conciliacion"]);
  assert.deepEqual(sinDemo.map((producto) => producto.slug), ["agente-whatsapp", "facturas", "a-medida"]);
});

test("ciberseguridad muestra las tres herramientas en orden", () => {
  const { conDemo, sinDemo } = contenidoDeCiberseguridad().productos;
  assert.deepEqual(conDemo.map((producto) => producto.slug), ["chequeo", "analizador", "vigilancia"]);
  assert.deepEqual(sinDemo, []);
});

test("cada producto usa su propio contacto y cada demo trae su texto y un enlace externo", () => {
  const automatizacion = contenidoDeAutomatizacion().productos;
  const ciberseguridad = contenidoDeCiberseguridad().productos;
  const preparados = [...automatizacion.conDemo, ...automatizacion.sinDemo, ...ciberseguridad.conDemo];
  for (const producto of productos) {
    const preparado = preparados.find((candidato) => candidato.slug === producto.slug);
    assert.ok(preparado, `falta preparar ${producto.slug}`);
    assert.deepEqual(preparado.contacto, enlaceDeContacto(sitio, producto.mensaje));
    if ("demo" in producto) {
      assert.deepEqual(preparado.demo, { href: producto.demo.url, texto: producto.demo.texto, externo: true });
    }
  }
});

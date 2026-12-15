// Pruebas de la capa de datos: que la configuración y los textos estén completos y sean válidos.
// Si alguien escribe mal el número o el mail en src/datos/sitio.ts, esto falla antes de publicar.

import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { esEmailValido, esWhatsappValido } from "../src/dominio/contacto.ts";
import { esSlugValido } from "../src/dominio/area.ts";
import { esUrlDeDemoValida } from "../src/dominio/producto.ts";
import { esUrlSegura } from "../src/dominio/sitio.ts";
import { acciones } from "../src/datos/acciones.ts";
import { sitio } from "../src/datos/sitio.ts";
import { mensajes } from "../src/datos/mensajes.ts";
import { areas } from "../src/datos/areas.ts";
import { portada } from "../src/datos/paginas/portada.ts";
import { automatizacion } from "../src/datos/paginas/automatizacion.ts";
import { ciberseguridad } from "../src/datos/paginas/ciberseguridad.ts";
import { privacidad } from "../src/datos/paginas/privacidad.ts";
import { productos } from "../src/datos/productos.ts";

test("datos de contacto válidos", () => {
  assert.ok(esEmailValido(sitio.email), `mail inválido: ${sitio.email}`);
  assert.ok(esUrlSegura(sitio.url), `la URL tiene que ser https: ${sitio.url}`);
  assert.ok(sitio.whatsapp === "" || esWhatsappValido(sitio.whatsapp), `WhatsApp inválido: "${sitio.whatsapp}" (solo dígitos, ej. 59899123456)`);
  assert.ok(sitio.instagram === "" || esUrlSegura(sitio.instagram), `Instagram tiene que ser una dirección https: ${sitio.instagram}`);
});

test("los perfiles de LinkedIn y GitHub usan HTTPS y su propio host", () => {
  for (const [enlace, host] of [[sitio.linkedin, "linkedin.com"], [sitio.github, "github.com"]] as const) {
    const url = new URL(enlace);
    assert.equal(url.protocol, "https:");
    assert.equal(url.hostname.replace(/^www\./, ""), host);
  }
});

test("cada mensaje precargado tiene texto para WhatsApp y asunto para el mail", () => {
  for (const [motivo, m] of Object.entries(mensajes)) {
    assert.ok(m.whatsapp.length > 10, `falta el texto de WhatsApp de "${motivo}"`);
    assert.ok(m.asunto.length > 3, `falta el asunto de "${motivo}"`);
  }
});

test("áreas: slugs válidos y sin repetir, con 4 puntos cada una", () => {
  const slugs = areas.map((a) => a.slug);
  assert.equal(new Set(slugs).size, slugs.length, "hay slugs repetidos");
  for (const a of areas) {
    assert.ok(esSlugValido(a.slug), `slug inválido: ${a.slug}`);
    assert.equal(a.puntos.length, 4, `el área ${a.slug} tiene que tener 4 puntos`);
    assert.ok(a.accion.motivo in mensajes, `la acción de ${a.slug} no tiene mensaje precargado`);
  }
});

test("cada página tiene metadatos completos y rutas únicas", () => {
  const paginas = [portada, automatizacion, ciberseguridad, privacidad];
  const rutas = paginas.map((p) => p.metadatos.ruta);
  assert.equal(new Set(rutas).size, rutas.length, "hay rutas repetidas");
  for (const p of paginas) {
    assert.ok(p.metadatos.ruta.startsWith("/"), `ruta inválida: ${p.metadatos.ruta}`);
    assert.ok(p.metadatos.titulo.length >= 10 && p.metadatos.titulo.length <= 90, `título de largo raro: ${p.metadatos.titulo}`);
    assert.ok(p.metadatos.descripcion.length >= 50 && p.metadatos.descripcion.length <= 170, `descripción de largo raro en ${p.metadatos.ruta}`);
  }
});

test("las landings de cada área existen en la lista de áreas", () => {
  for (const pagina of [automatizacion, ciberseguridad]) {
    assert.ok(areas.some((a) => `/${a.slug}` === pagina.metadatos.ruta), `${pagina.metadatos.ruta} no está en areas.ts`);
  }
});

test("ciberseguridad usa la acción de charla en la landing y en el área", () => {
  assert.equal(ciberseguridad.accion, acciones.charla);
  assert.equal(areas.find((area) => area.slug === "ciberseguridad")?.accion, acciones.charla);
});

test("los datos públicos no ofrecen una revisión gratuita", () => {
  const carpeta = fileURLToPath(new URL("../src/datos/", import.meta.url));
  const frases = /\brevisi[oó]n\s+(?:de\s+seguridad\s+|completa\s+)?gratis\b|\bprimeros\s+10\b/iu;

  for (const entrada of readdirSync(carpeta, { recursive: true, withFileTypes: true })) {
    if (!entrada.isFile()) continue;
    const archivo = join(entrada.parentPath, entrada.name);
    if (archivo === join(carpeta, "paginas", "privacidad.ts")) continue;
    assert.doesNotMatch(readFileSync(archivo, "utf8"), frases, `oferta de revisión en ${relative(carpeta, archivo)}`);
  }
});

test("la política de privacidad tiene el apartado de contacto al que apunta el menú", () => {
  assert.ok(privacidad.apartados.some((a) => a.id === "contacto"));
});

test("productos: área válida, slugs únicos, demos seguras y contacto completo", () => {
  const slugs = productos.map((producto) => producto.slug);
  assert.equal(new Set(slugs).size, slugs.length, "hay slugs de producto repetidos");
  for (const producto of productos) {
    assert.ok(esSlugValido(producto.slug), `slug de producto inválido: ${producto.slug}`);
    assert.ok(areas.some((area) => area.slug === producto.area), `área inválida de ${producto.slug}: ${producto.area}`);
    if ("demo" in producto) {
      assert.ok(esUrlDeDemoValida(producto.demo.url), `demo inválida: ${producto.demo.url}`);
      assert.ok(producto.demo.texto.trim().length > 0, `falta el texto de la demo de ${producto.slug}`);
      assert.ok([3, 4].includes(producto.puntos.length), `${producto.slug} debe tener 3 o 4 puntos`);
    }
    assert.ok(producto.boton.trim().length > 0, `falta el botón de ${producto.slug}`);
    assert.ok(producto.mensaje.whatsapp.trim().length > 0, `falta el WhatsApp de ${producto.slug}`);
    assert.ok(producto.mensaje.asunto.trim().length > 0, `falta el asunto de ${producto.slug}`);
  }
});

test("todos los productos de ciberseguridad tienen demo", () => {
  for (const producto of productos.filter((producto) => producto.area === "ciberseguridad")) {
    assert.ok("demo" in producto, `falta la demo de ${producto.slug}`);
  }
});

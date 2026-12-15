// Pruebas de la capa de dominio: las reglas puras, sin React ni Next.

import { test } from "node:test";
import assert from "node:assert/strict";
import {
  enlaceDeContacto, enlaceMail, enlaceWhatsapp, esEmailValido, esWhatsappValido, numeroLegible,
} from "../src/dominio/contacto.ts";
import { esSlugValido, rutaDeArea } from "../src/dominio/area.ts";
import { formatearPesos } from "../src/dominio/dinero.ts";
import { esUrlDeDemoValida, productosDeArea, separarProductos, type Producto } from "../src/dominio/producto.ts";
import { esUrlSegura } from "../src/dominio/sitio.ts";

const mensaje = { whatsapp: "Hola RAON, quiero la prueba & más", asunto: "Prueba de 24 h" };

function productoDePrueba(slug: string, area: string, demo?: string): Producto {
  return {
    slug,
    area,
    nombre: slug,
    icono: "engranaje",
    resumen: slug,
    puntos: [],
    boton: "Consultar",
    mensaje,
    ...(demo ? { demo: { url: demo, texto: "Probar demo" } } : {}),
  };
}

test("WhatsApp: solo acepta dígitos con código de país", () => {
  assert.equal(esWhatsappValido("59899123456"), true);
  assert.equal(esWhatsappValido(""), false);
  assert.equal(esWhatsappValido("+598 99 123 456"), false);
  assert.equal(esWhatsappValido("099123456a"), false);
});

test("el enlace de WhatsApp codifica el mensaje y se abre aparte", () => {
  const e = enlaceWhatsapp("59899123456", mensaje.whatsapp);
  assert.equal(e.href, "https://wa.me/59899123456?text=Hola%20RAON%2C%20quiero%20la%20prueba%20%26%20m%C3%A1s");
  assert.equal(e.externo, true);
});

test("no se arma un enlace con un número o un mail inválido", () => {
  assert.throws(() => enlaceWhatsapp("abc", "hola"));
  assert.throws(() => enlaceMail("no-es-un-mail", "hola"));
  assert.throws(() => enlaceMail("a@b.com?bcc=otro@x.com", "hola"));
});

test("sin WhatsApp, el contacto cae al mail con el asunto ya escrito", () => {
  const e = enlaceDeContacto({ email: "contacto@raon.uy", whatsapp: "" }, mensaje);
  assert.equal(e.href, "mailto:contacto@raon.uy?subject=Prueba%20de%2024%20h");
  assert.equal(e.externo, false);
});

test("con WhatsApp válido, el contacto va por WhatsApp", () => {
  const e = enlaceDeContacto({ email: "contacto@raon.uy", whatsapp: "59899123456" }, mensaje);
  assert.ok(e.href.startsWith("https://wa.me/59899123456?text="));
});

test("número legible para Uruguay", () => {
  assert.equal(numeroLegible("59899123456"), "+598 99 123 456");
  assert.equal(numeroLegible("5491112345678"), "+5491112345678");
});

test("mails", () => {
  assert.equal(esEmailValido("contacto@raon.uy"), true);
  assert.equal(esEmailValido("contacto@raon"), false);
  assert.equal(esEmailValido("con tacto@raon.uy"), false);
});

test("áreas: slug y ruta", () => {
  assert.equal(esSlugValido("ciberseguridad"), true);
  assert.equal(esSlugValido("Ciber Seguridad"), false);
  assert.equal(esSlugValido("../admin"), false);
  const area = { slug: "automatizacion" } as Parameters<typeof rutaDeArea>[0];
  assert.equal(rutaDeArea(area), "/automatizacion");
});

test("pesos uruguayos", () => {
  assert.equal(formatearPesos(8500), "$\u00a08.500");
  assert.equal(formatearPesos(230300), "$\u00a0230.300");
});

test("solo URLs con https", () => {
  assert.equal(esUrlSegura("https://raon.uy"), true);
  assert.equal(esUrlSegura("http://raon.uy"), false);
  assert.equal(esUrlSegura("javascript:alert(1)"), false);
  assert.equal(esUrlSegura("no es una url"), false);
});

test("las demos solo pueden vivir en raon.uy por https y sin credenciales ni puerto", () => {
  assert.equal(esUrlDeDemoValida("https://cobranza.raon.uy"), true);
  assert.equal(esUrlDeDemoValida("https://raon.uy"), true);
  assert.equal(esUrlDeDemoValida("https://chequeo.raon.uy"), true);
  assert.equal(esUrlDeDemoValida("https://analizador.raon.uy"), true);
  assert.equal(esUrlDeDemoValida("https://vigilancia.raon.uy"), true);
  for (const url of [
    "http://cobranza.raon.uy",
    "javascript:alert(1)",
    "https://raon.uy.evil.com",
    "https://otro.com",
    "https://usuario:clave@cobranza.raon.uy",
    "https://cobranza.raon.uy:8443",
    "texto que no es URL",
  ]) {
    assert.equal(esUrlDeDemoValida(url), false, `debería rechazar ${url}`);
  }
});

test("productos de un área conserva el orden y devuelve una lista vacía si el área no tiene productos", () => {
  const lista = [
    productoDePrueba("tres", "ciberseguridad"),
    productoDePrueba("dos", "automatizacion"),
    productoDePrueba("uno", "ciberseguridad"),
  ];
  assert.deepEqual(productosDeArea(lista, "ciberseguridad").map((producto) => producto.slug), ["tres", "uno"]);
  assert.deepEqual(productosDeArea(lista, "otra"), []);
});

test("separar productos conserva el orden de cada grupo", () => {
  const separados = separarProductos([
    productoDePrueba("uno", "automatizacion", "https://uno.raon.uy"),
    productoDePrueba("dos", "automatizacion"),
    productoDePrueba("tres", "automatizacion", "https://tres.raon.uy"),
    productoDePrueba("cuatro", "automatizacion"),
  ]);
  assert.deepEqual(separados.conDemo.map((producto) => producto.slug), ["uno", "tres"]);
  assert.deepEqual(separados.sinDemo.map((producto) => producto.slug), ["dos", "cuatro"]);
});

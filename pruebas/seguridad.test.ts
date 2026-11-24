// Pruebas de seguridad: la política de contenido (CSP) que protege la web.

import { test } from "node:test";
import assert from "node:assert/strict";
import { crearNonce, politicaDeContenido } from "../src/seguridad/csp.ts";

test("cada nonce es distinto y tiene 128 bits", () => {
  const nonces = new Set(Array.from({ length: 1000 }, crearNonce));
  assert.equal(nonces.size, 1000);
  for (const n of nonces) assert.equal(Buffer.from(n, "base64").length, 16);
});

test("en producción no se permite código en línea ni eval", () => {
  const csp = politicaDeContenido(crearNonce(), false);
  assert.ok(!csp.includes("'unsafe-inline'"), csp);
  assert.ok(!csp.includes("'unsafe-eval'"), csp);
});

test("en producción solo corren los scripts y estilos con el nonce del pedido", () => {
  const nonce = crearNonce();
  const csp = politicaDeContenido(nonce, false);
  assert.match(csp, new RegExp(`script-src 'self' 'nonce-${nonce.replace(/[+/=]/g, "\\$&")}' 'strict-dynamic'(;|$)`));
  assert.ok(csp.includes(`style-src 'self' 'nonce-${nonce}'`));
});

test("la política cierra lo que no usamos", () => {
  const csp = politicaDeContenido(crearNonce(), false);
  for (const directiva of [
    "default-src 'self'",
    "object-src 'none'",
    "base-uri 'none'",
    "form-action 'none'",
    "frame-ancestors 'none'",
    "upgrade-insecure-requests",
  ]) {
    assert.ok(csp.includes(directiva), `falta ${directiva}`);
  }
  assert.ok(!/https?:\/\//.test(csp), "no debe haber orígenes externos");
});

test("un nonce manipulado no se acepta", () => {
  assert.throws(() => politicaDeContenido("abc'; script-src *", false));
  assert.throws(() => politicaDeContenido("", false));
});

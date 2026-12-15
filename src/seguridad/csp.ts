// SEGURIDAD (transversal) — política de contenido (CSP) con nonce.
// En cada pedido, src/proxy.ts crea un nonce nuevo y arma la política con esta función.
// Solo se ejecutan los scripts que llevan ese nonce: un script inyectado por un atacante no lo tiene.
// No importa nada de las otras capas.

const NONCE_VALIDO = /^[A-Za-z0-9+/]{22}==$/;

/** 16 bytes aleatorios en base64: imposible de adivinar y distinto en cada pedido. */
export function crearNonce(): string {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return btoa(String.fromCharCode(...bytes));
}

/**
 * En producción no hay 'unsafe-inline' ni 'unsafe-eval'.
 * En desarrollo, React necesita 'unsafe-eval' y Next inyecta estilos en línea para recargar en caliente.
 */
export function politicaDeContenido(nonce: string, desarrollo: boolean): string {
  if (!NONCE_VALIDO.test(nonce)) throw new Error("Nonce inválido");

  const directivas = [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${desarrollo ? " 'unsafe-eval'" : ""}`,
    desarrollo ? "style-src 'self' 'unsafe-inline'" : `style-src 'self' 'nonce-${nonce}'`,
    "img-src 'self'",
    "font-src 'self'",
    `connect-src 'self'${desarrollo ? " ws:" : ""}`,
    "object-src 'none'",
    "base-uri 'none'",
    "form-action https://chequeo.raon.uy",
    "frame-ancestors 'none'",
    ...(desarrollo ? [] : ["upgrade-insecure-requests"]),
  ];
  return directivas.join("; ");
}

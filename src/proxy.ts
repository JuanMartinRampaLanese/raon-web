// Se ejecuta antes de cada página: crea el nonce y pone la política de contenido (CSP).
// Next.js lee el nonce de la cabecera y se lo agrega solo a sus propios scripts y estilos.
// Los demás headers de seguridad (HSTS, nosniff, etc.) están en next.config.ts.

import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { crearNonce, politicaDeContenido } from "@/seguridad/csp";

export function proxy(pedido: NextRequest) {
  const nonce = crearNonce();
  const politica = politicaDeContenido(nonce, process.env.NODE_ENV === "development");

  const cabeceras = new Headers(pedido.headers);
  cabeceras.set("x-nonce", nonce);
  cabeceras.set("Content-Security-Policy", politica);

  const respuesta = NextResponse.next({ request: { headers: cabeceras } });
  respuesta.headers.set("Content-Security-Policy", politica);
  return respuesta;
}

export const config = {
  matcher: [
    {
      // Todo menos los archivos estáticos (scripts, estilos e imágenes ya compilados).
      source: "/((?!_next/static|_next/image|marca/).*)",
      missing: [
        { type: "header", key: "next-router-prefetch" },
        { type: "header", key: "purpose", value: "prefetch" },
      ],
    },
  ],
};

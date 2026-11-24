// Rutas de Next.js — estructura común de todas las páginas.
// Lee el nonce que creó src/proxy.ts: eso hace que cada página se arme en el momento, con su propio nonce.

import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { headers } from "next/headers";
import "@fontsource-variable/mona-sans/standard.css";
import "@/presentacion/estilos/globales.css";
import { datosEstructuradosComoJson, metadatosGenerales } from "@/aplicacion/seo";

export const metadata: Metadata = metadatosGenerales();

export const viewport: Viewport = {
  themeColor: "#05080D",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const nonce = (await headers()).get("x-nonce") ?? undefined;

  return (
    <html lang="es-UY">
      <body>
        {children}
        <script
          type="application/ld+json"
          nonce={nonce}
          // JSON armado por la capa de aplicación con datos propios; «<» va escapado.
          dangerouslySetInnerHTML={{ __html: datosEstructuradosComoJson() }}
        />
      </body>
    </html>
  );
}

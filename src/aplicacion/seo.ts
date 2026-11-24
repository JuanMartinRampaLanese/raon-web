// CAPA DE APLICACIÓN — lo que ven los buscadores y las redes: metadatos, sitemap, robots y datos estructurados.
// Devuelve objetos comunes con la forma que espera Next.js, sin importar Next: la capa sigue siendo TypeScript puro.

import type { Metadatos } from "../dominio/contenido.ts";
import { descripcionGeneral, tituloGeneral } from "../datos/comun.ts";
import { sitio } from "../datos/sitio.ts";
import { paginasPublicas } from "./paginas.ts";

const LOCALE = "es_UY";

export type MetadatosDePagina = {
  title: string;
  description: string;
  alternates: { canonical: string };
  openGraph: { type: "website"; locale: string; siteName: string; url: string; title: string; description: string };
  twitter: { card: "summary_large_image"; title: string; description: string };
};

/** Metadatos de una página. Open Graph va entero porque Next no lo combina con el del layout. */
export function metadatosDePagina({ ruta, titulo, descripcion }: Metadatos): MetadatosDePagina {
  return {
    title: titulo,
    description: descripcion,
    alternates: { canonical: ruta },
    openGraph: { type: "website", locale: LOCALE, siteName: sitio.nombre, url: ruta, title: titulo, description: descripcion },
    twitter: { card: "summary_large_image", title: titulo, description: descripcion },
  };
}

/** Metadatos de base para todo el sitio (layout). Sin canonical: cada página pone el suyo (la 404 no lleva). */
export function metadatosGenerales() {
  const { alternates: _sinCanonical, ...base } = metadatosDePagina({ ruta: "/", titulo: tituloGeneral, descripcion: descripcionGeneral });
  return {
    ...base,
    metadataBase: new URL(sitio.url),
    applicationName: sitio.nombre,
    robots: { index: true, follow: true },
    formatDetection: { telephone: false, email: false, address: false },
  };
}

export function entradasDelSitemap(fecha: Date) {
  return paginasPublicas().map((p) => ({
    url: p.ruta === "/" ? sitio.url : `${sitio.url}${p.ruta}`,
    lastModified: fecha,
    changeFrequency: "monthly" as const,
    priority: p.prioridad,
  }));
}

export function reglasDeRobots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${sitio.url}/sitemap.xml`,
  };
}

/** Datos estructurados (schema.org) para los buscadores. */
export function datosEstructurados() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: sitio.nombre,
    url: sitio.url,
    email: sitio.email,
    description: descripcionGeneral,
    areaServed: { "@type": "Country", name: "Uruguay" },
    address: { "@type": "PostalAddress", addressLocality: "Montevideo", addressCountry: "UY" },
    ...(sitio.whatsapp ? { telephone: `+${sitio.whatsapp}` } : {}),
    ...(sitio.instagram ? { sameAs: [sitio.instagram] } : {}),
  };
}

/** JSON de los datos estructurados, con «<» escapado para que no pueda cerrar la etiqueta <script>. */
export function datosEstructuradosComoJson(): string {
  return JSON.stringify(datosEstructurados()).replace(/</g, "\\u003c");
}

// CAPA DE APLICACIÓN — los enlaces del menú, del pie y de la portada.
// Se arman solos con la lista de áreas: sumar un área no obliga a tocar la presentación.

import type { Area } from "../dominio/area.ts";
import { rutaDeArea } from "../dominio/area.ts";
import { areas } from "../datos/areas.ts";
import { privacidad } from "../datos/paginas/privacidad.ts";
import { sitio } from "../datos/sitio.ts";

export type EnlaceDeMenu = {
  href: string;
  texto: string;
  actual: boolean;
};

/** Menú de la cabecera: una entrada por área y el contacto de la página actual. */
export function enlacesDelMenu(areaActual?: string): EnlaceDeMenu[] {
  return [
    ...areas.map((a) => ({ href: rutaDeArea(a), texto: a.nombre, actual: a.slug === areaActual })),
    { href: "#contacto", texto: "Contacto", actual: false },
  ];
}

/** Enlaces del pie: las áreas y la política de privacidad. */
export function enlacesDelPie(): { href: string; texto: string }[] {
  return [
    ...areas.map((a) => ({ href: rutaDeArea(a), texto: a.nombre })),
    { href: privacidad.metadatos.ruta, texto: "Privacidad" },
  ];
}

/** Las áreas con su ruta, para las tarjetas de la portada. */
export function areasDeLaPortada(): (Area & { ruta: string })[] {
  return areas.map((a) => ({ ...a, ruta: rutaDeArea(a) }));
}

export function datosDelPie(hoy: Date): { marca: string; leyenda: string } {
  return { marca: sitio.nombre, leyenda: `${sitio.ciudad}. © ${hoy.getFullYear()} ${sitio.nombre}` };
}

// CAPA DE APLICACIÓN — el contenido de cada página.
// Hoy sale de archivos de la capa de datos. Si mañana sale de una base de datos o un CMS,
// solo cambian estas funciones y la capa de datos: la presentación no se entera.

import type { Firma } from "../dominio/contenido.ts";
import type { Enlace } from "../dominio/contacto.ts";
import type {
  PaginaAutomatizacion, PaginaCiberseguridad, PaginaNoEncontrada, PaginaPortada, PaginaPrivacidad,
} from "../dominio/paginas.ts";
import type { Producto } from "../dominio/producto.ts";
import { enlaceDeContacto } from "../dominio/contacto.ts";
import { separarProductos } from "../dominio/producto.ts";
import { firma } from "../datos/comun.ts";
import { automatizacion } from "../datos/paginas/automatizacion.ts";
import { ciberseguridad } from "../datos/paginas/ciberseguridad.ts";
import { noEncontrada } from "../datos/paginas/no-encontrada.ts";
import { portada } from "../datos/paginas/portada.ts";
import { privacidad } from "../datos/paginas/privacidad.ts";
import { productos } from "../datos/productos.ts";
import { sitio } from "../datos/sitio.ts";

export type ProductoListo = Omit<Producto, "demo" | "mensaje"> & {
  contacto: Enlace;
  demo?: Enlace;
};

export type ContenidoAutomatizacion = {
  pagina: PaginaAutomatizacion;
  productos: {
    conDemo: ProductoListo[];
    sinDemo: ProductoListo[];
  };
};

function productoListo(producto: Producto): ProductoListo {
  const { demo, mensaje, ...contenido } = producto;
  return {
    ...contenido,
    contacto: enlaceDeContacto(sitio, mensaje),
    ...(demo ? { demo: { href: demo, externo: true } } : {}),
  };
}

export const contenidoDePortada = (): PaginaPortada => portada;
export function contenidoDeAutomatizacion(): ContenidoAutomatizacion {
  const separados = separarProductos(productos);
  return {
    pagina: automatizacion,
    productos: {
      conDemo: separados.conDemo.map(productoListo),
      sinDemo: separados.sinDemo.map(productoListo),
    },
  };
}
export const contenidoDeCiberseguridad = (): PaginaCiberseguridad => ciberseguridad;
export const contenidoDePrivacidad = (): PaginaPrivacidad => privacidad;
export const contenidoDeNoEncontrada = (): PaginaNoEncontrada => noEncontrada;
export const firmaDelCierre = (): Firma => firma;

/** Todas las páginas públicas, para el sitemap. */
export function paginasPublicas(): { ruta: string; prioridad: number }[] {
  return [
    { ruta: portada.metadatos.ruta, prioridad: 1 },
    { ruta: automatizacion.metadatos.ruta, prioridad: 0.9 },
    { ruta: ciberseguridad.metadatos.ruta, prioridad: 0.9 },
    { ruta: privacidad.metadatos.ruta, prioridad: 0.3 },
  ];
}

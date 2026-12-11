// CAPA DE APLICACIÓN — el contenido de cada página.
// Hoy sale de archivos de la capa de datos. Si mañana sale de una base de datos o un CMS,
// solo cambian estas funciones y la capa de datos: la presentación no se entera.

import type { Enlace } from "../dominio/contacto.ts";
import type {
  PaginaAutomatizacion, PaginaCiberseguridad, PaginaNoEncontrada, PaginaPortada, PaginaPrivacidad,
} from "../dominio/paginas.ts";
import type { Producto } from "../dominio/producto.ts";
import { enlaceDeContacto } from "../dominio/contacto.ts";
import { productosDeArea, separarProductos } from "../dominio/producto.ts";
import { automatizacion } from "../datos/paginas/automatizacion.ts";
import { ciberseguridad } from "../datos/paginas/ciberseguridad.ts";
import { noEncontrada } from "../datos/paginas/no-encontrada.ts";
import { portada } from "../datos/paginas/portada.ts";
import { privacidad } from "../datos/paginas/privacidad.ts";
import { productos } from "../datos/productos.ts";
import { sitio } from "../datos/sitio.ts";

export { textosDeVitrina } from "../datos/productos.ts";

export type ProductoListo = Omit<Producto, "demo" | "mensaje"> & {
  contacto: Enlace;
  demo?: Enlace & { texto: string };
};

type ProductosListos = {
  conDemo: ProductoListo[];
  sinDemo: ProductoListo[];
};

export type ContenidoAutomatizacion = { pagina: PaginaAutomatizacion; productos: ProductosListos };
export type ContenidoCiberseguridad = { pagina: PaginaCiberseguridad; productos: ProductosListos };
export type ContenidoPortada = Omit<PaginaPortada, "chequeo"> & {
  chequeo: PaginaPortada["chequeo"] & { accion: string };
};

function productoListo(producto: Producto): ProductoListo {
  const { demo, mensaje, ...contenido } = producto;
  return {
    ...contenido,
    contacto: enlaceDeContacto(sitio, mensaje),
    ...(demo ? { demo: { href: demo.url, texto: demo.texto, externo: true } } : {}),
  };
}

function productosListosDeArea(area: string): ProductosListos {
  const { conDemo, sinDemo } = separarProductos(productosDeArea(productos, area));
  return {
    conDemo: conDemo.map(productoListo),
    sinDemo: sinDemo.map(productoListo),
  };
}

export function contenidoDePortada(): ContenidoPortada {
  const chequeo = productos.find((producto) => producto.slug === "chequeo");
  if (!chequeo) throw new Error("Falta la demo del chequeo de dominio.");

  return {
    ...portada,
    chequeo: { ...portada.chequeo, accion: new URL("/d", chequeo.demo.url).href },
  };
}
export const contenidoDeAutomatizacion = (): ContenidoAutomatizacion => ({
  pagina: automatizacion,
  productos: productosListosDeArea("automatizacion"),
});
export const contenidoDeCiberseguridad = (): ContenidoCiberseguridad => ({
  pagina: ciberseguridad,
  productos: productosListosDeArea("ciberseguridad"),
});
export const contenidoDePrivacidad = (): PaginaPrivacidad => privacidad;
export const contenidoDeNoEncontrada = (): PaginaNoEncontrada => noEncontrada;

/** Todas las páginas públicas, para el sitemap. */
export function paginasPublicas(): { ruta: string; prioridad: number }[] {
  return [
    { ruta: portada.metadatos.ruta, prioridad: 1 },
    { ruta: automatizacion.metadatos.ruta, prioridad: 0.9 },
    { ruta: ciberseguridad.metadatos.ruta, prioridad: 0.9 },
    { ruta: privacidad.metadatos.ruta, prioridad: 0.3 },
  ];
}

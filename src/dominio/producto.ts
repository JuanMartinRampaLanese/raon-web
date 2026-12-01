// CAPA DE DOMINIO — reglas y forma de los productos de automatización.
// TypeScript puro: no conoce React, Next ni los datos concretos de la web.

import type { Mensaje } from "./contacto.ts";
import type { NombreIcono, TextoDestacado } from "./contenido.ts";

export type Producto = {
  slug: string;
  nombre: string;
  icono: NombreIcono;
  resumen: string;
  paraQuien?: string;
  puntos: readonly string[];
  nota?: TextoDestacado;
  demo?: string;
  boton: string;
  mensaje: Mensaje;
};

/** Solo admite demos HTTPS alojadas en raon.uy o uno de sus subdominios. */
export function esUrlDeDemoValida(url: string): boolean {
  try {
    const direccion = new URL(url);
    const hostValido = direccion.hostname === "raon.uy" || direccion.hostname.endsWith(".raon.uy");
    return direccion.protocol === "https:"
      && direccion.username === ""
      && direccion.password === ""
      && direccion.port === ""
      && hostValido;
  } catch {
    return false;
  }
}

/** Separa la vitrina sin alterar el orden definido en la capa de datos. */
export function separarProductos(lista: readonly Producto[]): {
  conDemo: Producto[];
  sinDemo: Producto[];
} {
  return {
    conDemo: lista.filter((producto) => producto.demo !== undefined),
    sinDemo: lista.filter((producto) => producto.demo === undefined),
  };
}

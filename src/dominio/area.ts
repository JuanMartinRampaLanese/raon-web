// CAPA DE DOMINIO — las áreas de RAON (automatización, ciberseguridad y las que vengan).

import type { Motivo } from "./contacto.ts";
import type { NombreIcono } from "./contenido.ts";

/** Acción principal de una página: el texto del botón y el motivo del mensaje precargado. */
export type Accion = {
  texto: string;
  motivo: Motivo;
};

export type Area = {
  /** Parte de la dirección: raon.uy/<slug>. Minúsculas, números y guiones. */
  slug: string;
  /** Texto del menú. */
  nombre: string;
  /** Una frase para la portada. */
  resumen: string;
  puntos: readonly string[];
  /** La oferta concreta. */
  dato: string;
  /** Botón de la portada. */
  verMas: string;
  /** Acción principal de su página. */
  accion: Accion;
  icono: NombreIcono;
};

const SLUG_VALIDO = /^[a-z0-9]+(-[a-z0-9]+)*$/;

export function esSlugValido(slug: string): boolean {
  return SLUG_VALIDO.test(slug);
}

export function rutaDeArea(area: Area): string {
  return `/${area.slug}`;
}

// CAPA DE DOMINIO — los datos generales del sitio.

import type { DatosDeContacto } from "./contacto.ts";

export type Sitio = DatosDeContacto & {
  nombre: string;
  /** Dirección pública, siempre con https. */
  url: string;
  ciudad: string;
  /** Dirección completa del perfil o vacío. */
  instagram: string;
  linkedin: string;
  github: string;
};

export function esUrlSegura(url: string): boolean {
  try {
    return new URL(url).protocol === "https:";
  } catch {
    return false;
  }
}

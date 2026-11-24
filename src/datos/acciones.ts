// CAPA DE DATOS — la acción principal de cada página.
// Se escribe igual en el menú, el hero, el cierre y la barra del celular.

import type { Accion } from "../dominio/area.ts";

export const acciones = {
  charla: { texto: "Pedir una charla de 15 min", motivo: "charla" },
  prueba: { texto: "Pedir prueba de 24 h", motivo: "prueba" },
  revision: { texto: "Pedir revisión gratis", motivo: "seguridad" },
} as const satisfies Record<string, Accion>;

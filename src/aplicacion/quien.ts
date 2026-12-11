// CAPA DE APLICACIÓN — perfil con los enlaces listos para la sección compartida.

import { quien } from "../datos/quien.ts";
import { sitio } from "../datos/sitio.ts";

export function contenidoDeQuien() {
  const { enlaces, apertura, ...perfil } = quien;
  return {
    ...perfil,
    enlaces: enlaces.map(({ red, texto }) => ({
      href: sitio[red],
      externo: true,
      texto,
      etiqueta: `${texto} de ${perfil.nombre} (${apertura})`,
    })),
  };
}

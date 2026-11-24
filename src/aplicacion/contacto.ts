// CAPA DE APLICACIÓN — cómo contacta el visitante a RAON.
// Junta las reglas del dominio con los datos de contacto y le da a la presentación enlaces listos.

import type { Accion } from "../dominio/area.ts";
import type { Enlace } from "../dominio/contacto.ts";
import { enlaceDeContacto, enlaceMail, enlaceWhatsapp, esWhatsappValido, numeroLegible } from "../dominio/contacto.ts";
import { mensajes } from "../datos/mensajes.ts";
import { sitio } from "../datos/sitio.ts";

/** Enlace del botón de una acción: WhatsApp con el mensaje precargado o, si no hay número, el mail. */
export function enlaceDeAccion(accion: Accion): Enlace {
  return enlaceDeContacto(sitio, mensajes[accion.motivo]);
}

export type Canal = {
  tipo: "whatsapp" | "mail";
  texto: string;
  enlace: Enlace;
};

/** Canales que se muestran en el cierre de cada página. WhatsApp solo si hay un número válido. */
export function canalesDeContacto(): Canal[] {
  const canales: Canal[] = [];
  if (esWhatsappValido(sitio.whatsapp)) {
    canales.push({
      tipo: "whatsapp",
      texto: `WhatsApp ${numeroLegible(sitio.whatsapp)}`,
      enlace: enlaceWhatsapp(sitio.whatsapp, mensajes.general.whatsapp),
    });
  }
  canales.push({ tipo: "mail", texto: sitio.email, enlace: enlaceMail(sitio.email, mensajes.general.asunto) });
  return canales;
}

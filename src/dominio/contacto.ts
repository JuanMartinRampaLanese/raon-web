// CAPA DE DOMINIO — reglas para que un visitante contacte a RAON.
// TypeScript puro: no conoce React, Next ni los textos de la web.

/** Por qué escribe el visitante. Cada motivo tiene su mensaje precargado. */
export type Motivo = "charla" | "prueba" | "seguridad" | "general";

/** Texto precargado para cada canal. */
export type Mensaje = {
  whatsapp: string;
  asunto: string;
};

/** Datos de contacto del negocio. */
export type DatosDeContacto = {
  email: string;
  /** Solo dígitos, con código de país y sin el 0 inicial. Vacío = sin WhatsApp. */
  whatsapp: string;
};

/** Un enlace listo para dibujar. `externo` = se abre en otra pestaña. */
export type Enlace = {
  href: string;
  externo: boolean;
};

const WHATSAPP_VALIDO = /^\d{8,15}$/;
const EMAIL_VALIDO = /^[^\s@<>()[\]\\,;:"]+@[a-z0-9-]+(\.[a-z0-9-]+)+$/i;

export function esWhatsappValido(numero: string): boolean {
  return WHATSAPP_VALIDO.test(numero);
}

export function esEmailValido(email: string): boolean {
  return EMAIL_VALIDO.test(email);
}

export function enlaceWhatsapp(numero: string, texto: string): Enlace {
  if (!esWhatsappValido(numero)) throw new Error(`Número de WhatsApp inválido: "${numero}"`);
  return { href: `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`, externo: true };
}

export function enlaceMail(email: string, asunto: string): Enlace {
  if (!esEmailValido(email)) throw new Error(`Mail inválido: "${email}"`);
  return { href: `mailto:${email}?subject=${encodeURIComponent(asunto)}`, externo: false };
}

/** WhatsApp si hay un número válido; si no, el mail con el asunto ya escrito. */
export function enlaceDeContacto(datos: DatosDeContacto, mensaje: Mensaje): Enlace {
  return esWhatsappValido(datos.whatsapp)
    ? enlaceWhatsapp(datos.whatsapp, mensaje.whatsapp)
    : enlaceMail(datos.email, mensaje.asunto);
}

/** Número en formato legible: 59899123456 → "+598 99 123 456". */
export function numeroLegible(numero: string): string {
  if (numero.startsWith("598") && numero.length === 11) {
    return `+598 ${numero.slice(3, 5)} ${numero.slice(5, 8)} ${numero.slice(8)}`;
  }
  return `+${numero}`;
}

// CAPA DE APLICACIÓN — security.txt (RFC 9116): a quién avisarle si alguien encuentra un problema de seguridad en la web.

import { sitio } from "../datos/sitio.ts";

const DIAS_DE_VIGENCIA = 364; // el RFC pide que venza en menos de un año

export function contenidoSecurityTxt(hoy: Date): string {
  const vence = new Date(hoy.getTime() + DIAS_DE_VIGENCIA * 24 * 60 * 60 * 1000);
  return [
    `Contact: mailto:${sitio.email}`,
    `Expires: ${vence.toISOString().replace(/\.\d{3}Z$/, "Z")}`,
    "Preferred-Languages: es, en",
    `Canonical: ${sitio.url}/.well-known/security.txt`,
    `Policy: ${sitio.url}/privacidad`,
    "",
  ].join("\n");
}

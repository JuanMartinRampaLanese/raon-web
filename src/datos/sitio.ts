// CAPA DE DATOS — datos generales y de contacto de RAON.
// Para cambiar el número, el mail o la ciudad, editá solo este archivo.

import type { Sitio } from "../dominio/sitio.ts";

export const sitio: Sitio = {
  nombre: "RAON",
  url: "https://raon.uy",
  email: "contacto@raon.uy",
  // Solo dígitos, con código de país y sin el 0 inicial. Ej.: "59899123456".
  // Mientras esté vacío, los botones abren el mail en lugar de WhatsApp.
  whatsapp: "59891203644",
  ciudad: "Montevideo, Uruguay",
  // Dirección completa del perfil. Ej.: "https://instagram.com/raon.uy".
  instagram: "",
  linkedin: "https://www.linkedin.com/in/juanmartinrampa",
  github: "https://github.com/JuanMartinRampaLanese",
};

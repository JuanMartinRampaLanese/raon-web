// CAPA DE DATOS — textos que se repiten en todas las páginas.

import type { Firma } from "../dominio/contenido.ts";

export const firma: Firma = {
  iniciales: "JM",
  texto: {
    destacado: "Te responde JuanMa,",
    texto:
      "fundador de RAON. Trabaja en automatización y ciberseguridad, con el Certificado Profesional de Ciberseguridad de Google.",
  },
};

/** Descripción general: la usan el layout, los buscadores y los datos estructurados. */
export const descripcionGeneral =
  "Cobranza automática por WhatsApp y mail, conciliación bancaria y ciberseguridad para pymes en Uruguay. Prueba de 24 h y revisión de seguridad gratis.";

export const tituloGeneral = "RAON — Automatización y ciberseguridad para pymes en Uruguay";

// CAPA DE DATOS — mensajes precargados según el botón que toca el visitante.

import type { Mensaje, Motivo } from "../dominio/contacto.ts";

export const mensajes: Record<Motivo, Mensaje> = {
  charla: {
    whatsapp: "Hola RAON, quiero una charla de 15 minutos para ver qué puedo automatizar o proteger en mi negocio.",
    asunto: "Quiero una charla de 15 minutos",
  },
  prueba: {
    whatsapp: "Hola RAON, quiero pedir la prueba de 24 h de la cobranza automática con mis datos.",
    asunto: "Quiero la prueba de 24 h de cobranza automática",
  },
  seguridad: {
    whatsapp: "Hola RAON, quiero pedir la revisión de seguridad gratis para mi negocio.",
    asunto: "Revisión de seguridad gratis",
  },
  general: {
    whatsapp: "Hola RAON, quiero saber cómo automatizar tareas de mi negocio.",
    asunto: "Consulta desde raon.uy",
  },
};

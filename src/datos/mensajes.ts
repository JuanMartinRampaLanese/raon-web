// CAPA DE DATOS — mensajes precargados según el botón que toca el visitante.

import type { Mensaje, Motivo } from "../dominio/contacto.ts";

export const mensajes: Record<Motivo, Mensaje> = {
  charla: {
    whatsapp: "Hola RAON, quiero una charla de 15 minutos para ver qué puedo automatizar o proteger en mi negocio.",
    asunto: "Quiero una charla de 15 minutos",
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

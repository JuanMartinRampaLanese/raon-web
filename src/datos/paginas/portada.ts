// CAPA DE DATOS — textos de la portada (raon.uy).

import type { PaginaPortada } from "../../dominio/paginas.ts";
import { acciones } from "../acciones.ts";
import { descripcionGeneral, tituloGeneral } from "../comun.ts";

export const portada: PaginaPortada = {
  metadatos: {
    ruta: "/",
    titulo: tituloGeneral,
    descripcion: descripcionGeneral,
  },
  accion: acciones.charla,
  hero: {
    titulo: "Automatización y ciberseguridad para pymes en Uruguay",
    bajada:
      "Recordatorios de cobro por WhatsApp y mail, conciliación bancaria y protección de tus cuentas, para estudios contables, administradoras e inmobiliarias.",
    secundario: { texto: "Ver servicios", ancla: "#areas" },
    ofertas: [
      { destacado: "Prueba de 24 horas", texto: "de cobranza, sin costo" },
      { destacado: "Herramientas de seguridad gratis:", texto: "chequeo de dominio y analizador de phishing" },
    ],
  },
  areas: {
    titulo: "Servicios de RAON",
    bajada: "Cada área tiene su propia página: cómo funciona, cómo empezamos y preguntas frecuentes.",
  },
  cierre: {
    titulo: "Menos tareas repetidas, menos puertas abiertas.",
    bajada: "En 15 minutos vemos qué conviene automatizar o proteger primero en tu negocio. Sin compromiso.",
  },
};

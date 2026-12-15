// CAPA DE DATOS — las áreas de RAON. Cada una tiene su propia landing en /<slug>.
// La portada, el menú, el pie y el sitemap se arman solos con esta lista.
// Para sumar un área nueva, seguí «Cómo sumar un área nueva» en docs/ARQUITECTURA.md.

import type { Area } from "../dominio/area.ts";
import { acciones } from "./acciones.ts";

export const areas: readonly Area[] = [
  {
    slug: "automatizacion",
    nombre: "Automatización",
    resumen: "Las tareas que repetís todas las semanas, hechas solas: cobrar, conciliar el banco y cargar facturas.",
    puntos: [
      "Cobranza automática por WhatsApp y mail",
      "Conciliación bancaria en minutos",
      "Agente de WhatsApp para consultas y turnos",
      "Facturas que pasan solas a tu planilla",
    ],
    dato: "Prueba de 24 horas sin costo",
    verMas: "Ver automatización",
    accion: acciones.charla,
    icono: "engranaje",
  },
  {
    slug: "ciberseguridad",
    nombre: "Ciberseguridad",
    resumen: "Revisamos lo que más se ataca en una pyme: el correo, las contraseñas y las copias de seguridad. Y vigilamos tu dominio todos los días.",
    puntos: [
      "Revisión con informe claro, en español",
      "Chequeo gratis de tu dominio y tu correo",
      "Analizador de mensajes sospechosos",
      "Vigilancia de tu dominio con avisos por mail",
    ],
    dato: "Chequeo de dominio y analizador de phishing gratis",
    verMas: "Ver ciberseguridad",
    accion: acciones.charla,
    icono: "escudo",
  },
];

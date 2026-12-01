// CAPA DE DATOS — textos de raon.uy/automatizacion.

import type { PaginaAutomatizacion } from "../../dominio/paginas.ts";
import { acciones } from "../acciones.ts";

export const automatizacion: PaginaAutomatizacion = {
  metadatos: {
    ruta: "/automatizacion",
    titulo: "Automatización para pymes en Uruguay — Cobranza y conciliación bancaria | RAON",
    descripcion: "Cobranza automática, conciliación bancaria, agente de WhatsApp y lectura de facturas para pymes en Uruguay. Probá las demos con datos de ejemplo.",
  },
  accion: acciones.charla,
  hero: {
    titulo: "Automatización para pymes en Uruguay",
    bajada: "Sistemas que hacen solos las tareas que repetís todas las semanas: cobrar, conciliar el banco y cargar facturas. Probá las demos antes de escribirnos.",
    puntos: [
      { destacado: "Demos abiertas,", texto: "con datos de ejemplo y sin registrarte" },
      { texto: "Funcionan con tus planillas de Excel o Google Sheets" },
      { destacado: "Charla de 15 minutos,", texto: "sin compromiso" },
    ],
    secundario: { texto: "Ver las demos", ancla: "#productos" },
  },
  productos: {
    titulo: "Probalos con datos de ejemplo",
    bajada: "Cada demo usa datos inventados y se abre en otra pestaña. Cuando quieras, lo probamos con los tuyos.",
  },
  otras: {
    titulo: "Otras automatizaciones",
    bajada: "También las armamos para tu negocio. Escribinos y vemos cómo encajan.",
  },
  trabajamos: {
    titulo: "Cómo trabajamos",
    bajada: "Lo probás con tus datos antes de pagar nada.",
    pasos: [
      { titulo: "Charla de 15 minutos", texto: "Me contás qué tarea te come horas y con qué planillas trabajás. Sin compromiso." },
      { titulo: "Prueba con tus datos", texto: "Lo configuro con tu información. En la cobranza, durante la prueba los mensajes te llegan a vos, no a tus clientes." },
      { titulo: "Activación", texto: "Si te sirve, lo dejamos andando y medimos juntos cuánto tiempo y plata te ahorra." },
    ],
  },
  preguntas: [
    { pregunta: "¿Las demos usan datos reales?", respuesta: "No. Usan datos inventados y no tenés que registrarte. Para probar con tus datos, lo hacemos juntos en la prueba." },
    { pregunta: "¿Tengo que cambiar mi sistema?", respuesta: "No. Funcionan con tus planillas de Excel o Google Sheets: no tenés que cambiar cómo trabajás." },
    { pregunta: "¿Qué pasa con los datos de mis clientes?", respuesta: "Cada negocio ve solo su propia información y la usamos solo para el servicio que contrataste. Está diseñado teniendo en cuenta la Ley 18.331 de protección de datos de Uruguay." },
    { pregunta: "¿Cuánto cuesta?", respuesta: "Una instalación y un abono mensual según el tamaño de tu negocio. Te paso el precio cerrado en la primera charla." },
  ],
  cierre: {
    titulo: "Que las tareas repetidas se hagan solas.",
    bajada: "Charla de 15 minutos, sin compromiso. Los primeros 5 negocios tienen precio de lanzamiento.",
  },
};

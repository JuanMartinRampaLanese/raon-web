// CAPA DE DATOS — textos de raon.uy/automatizacion.

import type { PaginaAutomatizacion } from "../../dominio/paginas.ts";
import { acciones } from "../acciones.ts";

export const automatizacion: PaginaAutomatizacion = {
  metadatos: {
    ruta: "/automatizacion",
    titulo: "Automatización para pymes en Uruguay — Cobranza automática | RAON",
    descripcion:
      "RAON manda por vos los recordatorios de cobro por WhatsApp y mail, concilia el banco y carga tus facturas. Probalo 24 horas con tus datos, sin costo.",
  },
  accion: acciones.prueba,

  hero: {
    titulo: "Automatización para pymes en Uruguay",
    bajada:
      "Subís tu planilla de deudas y RAON les escribe a tus clientes por WhatsApp y mail, antes y después del vencimiento. Vos llamás solo a los que no responden.",
    puntos: [
      { destacado: "Prueba de 24 horas", texto: "con tus datos, sin costo" },
      { texto: "Funciona con tu Excel o Google Sheets" },
      { texto: "Ves cada mensaje antes de que salga" },
    ],
    secundario: { texto: "Ver cómo funciona", ancla: "#como-funciona" },
  },

  secuencia: {
    titulo: "Cómo funciona la secuencia de cobro",
    bajada: "Cada deuda sigue el mismo calendario. Si tu cliente paga en cualquier punto, los avisos se cortan.",
    hitos: [
      { cuando: "3 días antes", titulo: "Recordatorio", texto: "Te recordamos que vence tu cuota.", tono: "sol" },
      { cuando: "Día 1", titulo: "Pago vencido", texto: "Si ya pagaste o querés coordinar, avisanos acá.", tono: "sol" },
      { cuando: "Día 7", titulo: "Seguimiento", texto: "¿Tuviste algún problema con el pago?", tono: "sol" },
      { cuando: "Día 15", titulo: "Último aviso", texto: "Te pedimos regularizarlo esta semana.", tono: "sol" },
      { cuando: "Día 30", titulo: "Aviso para vos", texto: "Llamá a Martina: ya recibió todos los avisos.", tono: "rojo" },
    ],
    nota: {
      destacado: "Si paga o toca «Ya pagué»,",
      texto: "los avisos se cortan. Cuando confirmás el pago, le llega un agradecimiento.",
    },
  },

  incluye: {
    titulo: "Qué incluye la cobranza automática",
    funciones: [
      { icono: "calendario", titulo: "Avisos por WhatsApp y mail", texto: "3 días antes del vencimiento y a los 1, 7 y 15 días de atraso." },
      { icono: "capas", titulo: "Un mensaje por cliente", texto: "Si debe varias cosas, recibe un estado de cuenta con todo junto y el total." },
      { icono: "check-circulo", titulo: "Botón «Ya pagué»", texto: "Tu cliente avisa que pagó o pide coordinar, y los avisos se cortan." },
      { icono: "telefono", titulo: "A los 30 días, te avisa a vos", texto: "Deja de escribirle al cliente y te pasa sus datos para que lo llames." },
      { icono: "escudo-check", titulo: "Solo días hábiles", texto: "Respeta feriados y nunca manda dos veces el mismo aviso." },
      { icono: "barras", titulo: "Panel de deudas", texto: "Lo vencido por días de atraso y cuánto baja desde que lo activaste." },
    ],
  },

  empezar: {
    titulo: "Cómo empezamos a trabajar",
    bajada: "Lo probás con tus propios datos antes de pagar nada.",
    pasos: [
      { titulo: "Charla de 15 minutos", texto: "Me contás cómo cobrás hoy y qué planilla usás. Sin compromiso." },
      { titulo: "Prueba de 24 horas", texto: "Lo configuro con tu planilla. Durante la prueba, todos los mensajes te llegan a vos, no a tus clientes." },
      { titulo: "Activación", texto: "Si te sirve, lo dejamos andando y medimos juntos cuánto baja lo vencido mes a mes." },
    ],
    rubros: {
      titulo: "Pensado para negocios que cobran todos los meses",
      lista: ["Estudios contables", "Administradoras de edificios", "Inmobiliarias", "Academias", "Gimnasios", "Veterinarias"],
    },
  },

  servicios: {
    titulo: "Otras automatizaciones",
    bajada: "Cuando la cobranza ya anda sola, seguimos con las otras tareas que te comen horas.",
    items: [
      { icono: "banco", titulo: "Conciliación bancaria", texto: "Subís el extracto del banco y tu planilla, y en minutos sabés qué cerró, qué falta y cuánta plata es de cada cliente. Los archivos no salen de tu computadora." },
      { icono: "chat-puntos", titulo: "Agente de WhatsApp", texto: "Responde las consultas de siempre y agenda turnos a cualquier hora. Cuando hace falta una persona, te pasa la conversación." },
      { icono: "documento", titulo: "Lectura de facturas", texto: "Las facturas que recibís pasan solas a tu planilla, sin tipear número por número." },
      { icono: "engranaje", titulo: "Automatizaciones a medida", texto: "Si repetís una tarea todas las semanas, contámela y vemos si se puede automatizar." },
    ],
  },

  preguntas: [
    { pregunta: "¿Tengo que cambiar mi sistema?", respuesta: "No. Funciona con tu Excel o tu Google Sheets: subís la planilla de deudas y listo." },
    { pregunta: "¿Le va a escribir a mis clientes sin que yo sepa?", respuesta: "No. Ves cada mensaje antes de que salga y podés cambiar los textos. En la prueba, los mensajes te llegan a vos." },
    { pregunta: "¿Y si un cliente ya pagó o quiere negociar?", respuesta: "Toca «Ya pagué» o «Quiero coordinar» en el enlace del mensaje. Los avisos se cortan y te llega un aviso a vos." },
    { pregunta: "¿Los mensajes suenan amenazantes?", respuesta: "No. Son recordatorios amables, en tu nombre y solo en días hábiles. Los textos los aprobás vos." },
    { pregunta: "¿Qué pasa con los datos de mis clientes?", respuesta: "Cada negocio ve solo su propia información, los WhatsApp van solo a quien dio su consentimiento y pueden darse de baja. Está diseñado teniendo en cuenta la Ley 18.331 de protección de datos de Uruguay." },
    { pregunta: "¿Cuánto cuesta?", respuesta: "Una instalación y un abono mensual según cuántos clientes cobrás. Te paso el precio cerrado en la primera charla." },
  ],

  cierre: {
    titulo: "Cobrá a tiempo sin perseguir a nadie.",
    bajada: "Prueba de 24 horas sin costo. Los primeros 5 negocios tienen precio de lanzamiento.",
  },
};

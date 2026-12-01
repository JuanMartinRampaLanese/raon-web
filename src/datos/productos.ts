// CAPA DE DATOS — catálogo de productos de automatización.
// Con demo aparecen primero en la vitrina; sin demo, en «Otras automatizaciones».

import type { Producto } from "../dominio/producto.ts";

export const productos = [
  {
    slug: "cobranza",
    nombre: "Cobranza automática",
    icono: "calendario",
    resumen: "Les escribe a tus clientes por WhatsApp y mail antes y después del vencimiento. Vos llamás solo a los que no responden.",
    paraQuien: "Estudios contables, administradoras de edificios, inmobiliarias, academias, gimnasios y veterinarias.",
    puntos: [
      "Avisos 3 días antes y a los 1, 7 y 15 días de atraso",
      "Botón «Ya pagué» que corta los avisos",
      "A los 30 días te avisa a vos para que llames",
      "Panel con lo vencido por días de atraso",
    ],
    nota: { destacado: "Prueba de 24 horas", texto: "con tus datos, sin costo" },
    demo: "https://cobranza.raon.uy",
    boton: "Pedir prueba de 24 h",
    mensaje: {
      whatsapp: "Hola RAON, quiero pedir la prueba de 24 h de la cobranza automática con mis datos.",
      asunto: "Quiero la prueba de 24 h de cobranza automática",
    },
  },
  {
    slug: "conciliacion",
    nombre: "Conciliación bancaria",
    icono: "banco",
    resumen: "Subís el extracto del banco y tu planilla, y en minutos sabés qué cerró, qué falta y cuánta plata es de cada cliente.",
    paraQuien: "Inmobiliarias que administran alquileres, administradoras de gastos comunes, estudios jurídicos, escribanías y estudios contables.",
    puntos: [
      "Detecta comisiones, pagos en partes y depósitos agrupados",
      "Te muestra los casos dudosos para que decidas vos",
      "Saldo de cada cliente o propietario y control de cierre",
      "Excel listo para descargar",
    ],
    nota: { destacado: "Tus archivos no salen de tu computadora:", texto: "se procesan en tu navegador" },
    demo: "https://conciliacion.raon.uy",
    boton: "Quiero conciliación bancaria",
    mensaje: {
      whatsapp: "Hola RAON, vi la demo de conciliación bancaria y quiero usarla en mi negocio.",
      asunto: "Quiero conciliación bancaria",
    },
  },
  {
    slug: "agente-whatsapp",
    nombre: "Agente de WhatsApp",
    icono: "chat-puntos",
    resumen: "Responde las consultas de siempre y agenda turnos a cualquier hora. Cuando hace falta una persona, te pasa la conversación.",
    puntos: [],
    boton: "Consultar",
    mensaje: {
      whatsapp: "Hola RAON, quiero saber más del agente de WhatsApp para mi negocio.",
      asunto: "Consulta: agente de WhatsApp",
    },
  },
  {
    slug: "facturas",
    nombre: "Lectura de facturas",
    icono: "documento",
    resumen: "Las facturas que recibís pasan solas a tu planilla, sin tipear número por número.",
    puntos: [],
    boton: "Consultar",
    mensaje: {
      whatsapp: "Hola RAON, quiero saber más de la lectura automática de facturas.",
      asunto: "Consulta: lectura de facturas",
    },
  },
  {
    slug: "a-medida",
    nombre: "Automatizaciones a medida",
    icono: "engranaje",
    resumen: "Si repetís una tarea todas las semanas, contámela y vemos si se puede automatizar.",
    puntos: [],
    boton: "Consultar",
    mensaje: {
      whatsapp: "Hola RAON, tengo una tarea que repito todas las semanas y quiero ver si se puede automatizar.",
      asunto: "Consulta: automatización a medida",
    },
  },
] as const satisfies readonly Producto[];

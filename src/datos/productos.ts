// CAPA DE DATOS — catálogo de productos de RAON.
// Con demo aparecen en la vitrina de su área.

import type { Producto } from "../dominio/producto.ts";

export const textosDeVitrina = {
  destinatario: "Para:",
  apertura: "se abre en otra pestaña",
};

export const productos = [
  {
    slug: "cobranza",
    area: "automatizacion",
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
    demo: { url: "https://cobranza.raon.uy", texto: "Probar demo" },
    boton: "Pedir prueba de 24 h",
    mensaje: {
      whatsapp: "Hola RAON, quiero pedir la prueba de 24 h de la cobranza automática con mis datos.",
      asunto: "Quiero la prueba de 24 h de cobranza automática",
    },
  },
  {
    slug: "conciliacion",
    area: "automatizacion",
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
    demo: { url: "https://conciliacion.raon.uy", texto: "Probar demo" },
    boton: "Quiero conciliación bancaria",
    mensaje: {
      whatsapp: "Hola RAON, vi la demo de conciliación bancaria y quiero usarla en mi negocio.",
      asunto: "Quiero conciliación bancaria",
    },
  },
  {
    slug: "agente-whatsapp",
    area: "automatizacion",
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
    area: "automatizacion",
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
    area: "automatizacion",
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
  {
    slug: "chequeo",
    area: "ciberseguridad",
    nombre: "Chequeo de dominio y correo",
    icono: "escudo-check",
    resumen: "Escribís tu dominio y en segundos ves si alguien puede mandar mails falsos a tu nombre y si tu web está bien protegida.",
    paraQuien: "Cualquier negocio con dominio propio: estudios contables, inmobiliarias, clínicas y administradoras.",
    puntos: [
      "Si pueden mandar mails falsos a tu nombre (SPF, DKIM y DMARC)",
      "Si tu web usa HTTPS y cuándo vence el certificado",
      "Las 3 cosas que arreglaría ya, con el registro listo para copiar",
      "Informe para imprimir o guardar en PDF",
    ],
    nota: { destacado: "Solo información pública:", texto: "no guardamos lo que escribís" },
    demo: { url: "https://chequeo.raon.uy", texto: "Revisar mi dominio" },
    boton: "Quiero ayuda para arreglarlo",
    mensaje: {
      whatsapp: "Hola RAON, hice el chequeo de mi dominio y quiero ayuda para arreglar lo que salió.",
      asunto: "Ayuda con el chequeo de mi dominio",
    },
  },
  {
    slug: "analizador",
    area: "ciberseguridad",
    nombre: "Analizador de phishing",
    icono: "sobre",
    resumen: "Pegás un mail, un SMS o un WhatsApp sospechoso y te dice si es phishing y por qué, en lenguaje simple.",
    paraQuien: "Dueños y empleados de pymes, y cualquiera que recibió un mensaje raro.",
    puntos: [
      "Te dice si es peligroso, sospechoso o si no tiene señales claras",
      "Te muestra por qué: remitente falso, enlaces engañosos, adjuntos peligrosos",
      "Si imita a BROU, Itaú, DGI u otra marca, te da su sitio oficial",
      "Qué hacer ahora, incluso si ya hiciste clic",
    ],
    nota: { destacado: "El mensaje no sale de tu navegador:", texto: "se analiza en tu equipo" },
    demo: { url: "https://analizador.raon.uy", texto: "Analizar un mensaje" },
    boton: "Me llegó algo raro",
    mensaje: {
      whatsapp: "Hola RAON, me llegó un mensaje sospechoso y quiero que me ayuden a revisarlo.",
      asunto: "Consulta: mensaje sospechoso",
    },
  },
  {
    slug: "vigilancia",
    area: "ciberseguridad",
    nombre: "Vigilancia mensual",
    icono: "escudo",
    resumen: "Revisamos tu dominio todos los días y te avisamos por mail solo cuando algo cambia. Una vez por mes, un informe con el estado de todo.",
    paraQuien: "Estudios contables, inmobiliarias, clínicas y administradoras de edificios con dominio propio.",
    puntos: [
      "Revisión diaria del correo y la web de tu dominio",
      "Aviso por mail apenas algo empeora, confirmado con una segunda revisión",
      "Aviso si alguien registra un dominio parecido al tuyo",
      "Informe mensual con lo que cambió y lo que conviene hacer",
    ],
    nota: { destacado: "Demo con datos inventados:", texto: "mirá un mes de avisos sin dejar tus datos" },
    demo: { url: "https://vigilancia.raon.uy", texto: "Ver la demo" },
    boton: "Quiero la vigilancia",
    mensaje: {
      whatsapp: "Hola RAON, vi la demo de la vigilancia y quiero que vigilen el dominio de mi negocio.",
      asunto: "Quiero la vigilancia de mi dominio",
    },
  },
] as const satisfies readonly Producto[];

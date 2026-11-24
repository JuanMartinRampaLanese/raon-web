// CAPA DE DATOS — textos de raon.uy/ciberseguridad.

import type { PaginaCiberseguridad } from "../../dominio/paginas.ts";
import { acciones } from "../acciones.ts";

export const ciberseguridad: PaginaCiberseguridad = {
  metadatos: {
    ruta: "/ciberseguridad",
    titulo: "Ciberseguridad para pymes en Uruguay — Revisión gratis | RAON",
    descripcion:
      "Revisamos el correo, las contraseñas y las copias de seguridad de tu negocio y te dejamos un informe claro en español. Gratis para los primeros 10 negocios.",
  },
  accion: acciones.revision,

  hero: {
    titulo: "Ciberseguridad para pymes en Uruguay",
    bajada:
      "Revisamos el correo, las contraseñas y las copias de seguridad de tu negocio, y te dejamos un informe claro, en español, con lo urgente primero.",
    puntos: [
      { destacado: "Revisión gratis", texto: "para los primeros 10 negocios" },
      { texto: "El informe es tuyo aunque no contrates nada" },
      { texto: "Para equipos con Gmail, Google Workspace o Microsoft 365" },
    ],
    secundario: { texto: "Ver qué revisamos", ancla: "#revision" },
  },

  revision: {
    titulo: "Qué revisamos",
    bajada: "Las 6 puertas por donde más entran a una pyme.",
    items: [
      { icono: "candado", titulo: "Verificación en dos pasos", texto: "Que una contraseña robada no alcance para entrar a tu correo ni a tus cuentas clave." },
      { icono: "llave", titulo: "Contraseñas filtradas", texto: "Buscamos si contraseñas de tu empresa aparecen en filtraciones públicas." },
      { icono: "disco", titulo: "Copias de seguridad", texto: "Que existan, que terminen y que se puedan restaurar de verdad." },
      { icono: "sobre", titulo: "Mails falsos en tu nombre", texto: "Que tu dominio tenga SPF, DKIM y DMARC, para que nadie mande mails haciéndose pasar por vos." },
      { icono: "monitor", titulo: "Equipos y antivirus", texto: "Sistemas actualizados y antivirus configurado en las computadoras del equipo." },
      { icono: "usuario", titulo: "Cuentas de ex empleados", texto: "Accesos de gente que ya no trabaja con vos y siguen abiertos." },
    ],
  },

  vigilancia: {
    titulo: "Vigilancia mensual",
    bajada: "Después de la revisión, si querés, lo vigilamos todos los meses y te avisamos por WhatsApp apenas algo cambia.",
    lista: [
      "Accesos sospechosos en Google Workspace y Microsoft 365",
      "Mails sospechosos: los reenviás y te decimos si son phishing",
      "Control diario de las copias de seguridad",
      "Tu dominio y las contraseñas filtradas, vigilados",
      "Cuentas cerradas el mismo día que alguien deja el equipo",
      "Informe mensual de vulnerabilidades, en español",
    ],
  },

  empezar: {
    titulo: "Cómo trabajamos",
    bajada: "Arrancamos por la revisión gratis. Después decidís vos.",
    pasos: [
      { titulo: "Charla de 15 minutos", texto: "Me contás qué usan: correo, computadoras y dónde guardan los archivos. Sin compromiso." },
      { titulo: "Revisión", texto: "Revisamos juntos las 6 áreas. Nunca te pedimos contraseñas por mail ni por WhatsApp." },
      { titulo: "Informe y arreglos", texto: "Te dejo el informe con lo urgente primero. Lo arreglás vos o lo arreglamos juntos." },
    ],
    cuidado: {
      titulo: "Cómo cuidamos tu información",
      lista: [
        "Pedimos solo los accesos que hacen falta, y los cerrás al terminar.",
        "No guardamos contraseñas de tu empresa.",
        "El informe es solo para vos.",
        "Trabajamos teniendo en cuenta la Ley 18.331 de protección de datos de Uruguay.",
      ],
    },
  },

  preguntas: [
    { pregunta: "¿La revisión gratis tiene letra chica?", respuesta: "No. Revisamos, te dejo el informe y es tuyo aunque no contrates nada. Si después querés que lo vigilemos todos los meses, lo hablamos." },
    { pregunta: "¿Por qué es gratis?", respuesta: "Es la mejor forma de que veas cómo trabajamos. Es solo para los primeros 10 negocios." },
    { pregunta: "¿Sirve si somos pocos?", respuesta: "Sí. A las pymes las atacan por el mismo lado que a las grandes, el correo y las contraseñas, y suelen tener menos defensas." },
    { pregunta: "¿Tengo que darles mis contraseñas?", respuesta: "No. La revisión la hacemos con vos y los cambios los hacés vos, o nos das un acceso temporal que cerrás al terminar." },
    { pregunta: "¿Y si aparece algo urgente?", respuesta: "Te avisamos en el momento, sin esperar al informe, y te decimos cómo cerrarlo." },
    { pregunta: "¿Cuánto cuesta la vigilancia mensual?", respuesta: "Un abono mensual según cuántas personas y cuentas tiene tu negocio. Te paso el precio cerrado después de la revisión." },
  ],

  cierre: {
    titulo: "Cerrá las puertas antes de que alguien entre.",
    bajada: "Revisión gratis para los primeros 10 negocios. El informe es tuyo aunque no contrates nada.",
  },
};

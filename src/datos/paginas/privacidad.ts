// CAPA DE DATOS — textos de raon.uy/privacidad.
// REVISAR ANTES DE PUBLICAR: son compromisos de RAON con la Ley 18.331. Si cambia algo de cómo
// trabajás (dónde guardás los mensajes, cuánto tiempo, quién es el responsable), actualizalo acá
// y cambiá la fecha de `actualizada`.

import type { PaginaPrivacidad } from "../../dominio/paginas.ts";
import { acciones } from "../acciones.ts";
import { sitio } from "../sitio.ts";

export const privacidad: PaginaPrivacidad = {
  metadatos: {
    ruta: "/privacidad",
    titulo: "Política de privacidad | RAON",
    descripcion:
      "Qué datos recibe RAON cuando visitás raon.uy o nos escribís, para qué los usamos y cómo ejercer tus derechos según la Ley 18.331 de Uruguay.",
  },
  accion: acciones.charla,
  titulo: "Política de privacidad",
  actualizada: "10 de diciembre de 2026",
  introduccion:
    "Esta página explica qué datos recibe RAON cuando visitás raon.uy o nos escribís, para qué los usamos y cómo podés pedir verlos, corregirlos o borrarlos. La escribimos teniendo en cuenta la Ley 18.331 de protección de datos personales de Uruguay.",
  apartados: [
    {
      id: "responsable",
      titulo: "Quién es el responsable",
      parrafos: [
        `RAON, con domicilio en ${sitio.ciudad}. Para cualquier tema de privacidad nos escribís a ${sitio.email}.`,
      ],
    },
    {
      id: "visita",
      titulo: "Cuando visitás la web",
      parrafos: [
        "La web tiene un solo formulario, el del chequeo de dominio: lo que escribís va directo a chequeo.raon.uy, que lo revisa en el momento y no lo guarda.",
        "La web no usa cookies y no tiene herramientas de analítica ni publicidad. No carga nada de otras empresas: las fuentes, las imágenes y el código salen de nuestro propio dominio.",
        "Netlify, la empresa que aloja la web, registra datos técnicos de cada visita, como la dirección IP, el navegador y la fecha, para que la web funcione y esté protegida. Sus servidores pueden estar fuera de Uruguay.",
      ],
    },
    {
      id: "mensajes",
      titulo: "Cuando nos escribís",
      parrafos: [
        "Si nos escribís por WhatsApp o por mail, recibimos tu nombre, tu número o tu mail y lo que nos cuentes. Lo usamos solo para responderte y, si después trabajamos juntos, para darte el servicio.",
        "No vendemos ni compartimos tus datos con nadie para publicidad. Los guardamos mientras haya una conversación o un servicio en curso, y los borramos cuando nos lo pidas.",
      ],
    },
    {
      id: "contacto",
      titulo: "Tus derechos",
      parrafos: [
        `Podés pedirnos acceso a tus datos y que los rectifiquemos, actualicemos, incluyamos o suprimamos. Escribinos a ${sitio.email} y te respondemos en los plazos que fija la Ley 18.331.`,
        "Si no quedás conforme con la respuesta, podés presentar un reclamo ante la Unidad Reguladora y de Control de Datos Personales (URCDP).",
      ],
    },
  ],
};

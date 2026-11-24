// CAPA DE PRESENTACIÓN — botones de acción y textos con una parte en negrita.

import type { Accion } from "@/dominio/area";
import type { Enlace } from "@/dominio/contacto";
import type { TextoDestacado } from "@/dominio/contenido";
import { canalesDeContacto, enlaceDeAccion } from "@/aplicacion/contacto";
import { Chat, Sobre } from "@/presentacion/componentes/Iconos";

/** Los enlaces externos (WhatsApp) se abren en otra pestaña y sin pasarle datos de esta página. */
export function atributosExternos(enlace: Enlace) {
  return enlace.externo ? { target: "_blank", rel: "noopener noreferrer" } : {};
}

/** El botón de la acción principal de la página. */
export function BotonAccion({ accion, className }: { accion: Accion; className: string }) {
  const enlace = enlaceDeAccion(accion);
  return (
    <a href={enlace.href} {...atributosExternos(enlace)} className={className}>
      {accion.texto}
    </a>
  );
}

/** WhatsApp (si hay número) y mail, con su ícono. */
export function ListaDeCanales() {
  return (
    <ul className="canales">
      {canalesDeContacto().map((c) => {
        const Icono = c.tipo === "whatsapp" ? Chat : Sobre;
        return (
          <li key={c.tipo}>
            <Icono tam={20} trazo={1.8} color="currentColor" />
            <a href={c.enlace.href} {...atributosExternos(c.enlace)}>{c.texto}</a>
          </li>
        );
      })}
    </ul>
  );
}

/** «**Prueba de 24 horas** con tus datos» */
export function ConDestacado({ valor }: { valor: TextoDestacado }) {
  if (!valor.destacado) return <>{valor.texto}</>;
  return (
    <>
      <strong>{valor.destacado}</strong> {valor.texto}
    </>
  );
}

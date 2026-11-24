// CAPA DE PRESENTACIÓN — cabecera fija con el logo, el menú y la acción principal.

import type { Accion } from "@/dominio/area";
import { enlaceDeAccion } from "@/aplicacion/contacto";
import { enlacesDelMenu } from "@/aplicacion/navegacion";
import { Emblema } from "@/presentacion/componentes/Emblema";
import { atributosExternos } from "@/presentacion/componentes/Enlaces";
import { MenuCelular } from "@/presentacion/componentes/MenuCelular";

type Props = {
  accion: Accion;
  /** Slug del área de esta página, para marcarla en el menú. */
  areaActual?: string;
};

export function Cabecera({ accion, areaActual }: Props) {
  const enlace = enlaceDeAccion(accion);
  const links = enlacesDelMenu(areaActual);

  return (
    <>
      <a href="#contenido" className="saltar">Saltar al contenido</a>
      <header className="cabecera">
        <div className="wrap cabecera-fila">
          <a href="/" className="logo" aria-label="RAON, inicio">
            <Emblema tam={34} prioridad />
            <span translate="no">RAON</span>
          </a>
          <nav aria-label="Principal" className="menu">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="menu-link" aria-current={l.actual ? "page" : undefined}>{l.texto}</a>
            ))}
          </nav>
          <a href={enlace.href} {...atributosExternos(enlace)} className="boton boton-primario boton-chico cabecera-accion">
            {accion.texto}
          </a>
          <MenuCelular links={links} accion={{ href: enlace.href, texto: accion.texto, externo: enlace.externo }} />
        </div>
      </header>
    </>
  );
}

// CAPA DE PRESENTACIÓN — pie de página y barra fija del celular con la acción principal.

import type { Accion } from "@/dominio/area";
import { datosDelPie, enlacesDelPie } from "@/aplicacion/navegacion";
import { Emblema } from "@/presentacion/componentes/Emblema";
import { BotonAccion } from "@/presentacion/componentes/Enlaces";

export function Pie({ accion }: { accion: Accion }) {
  const { marca, leyenda } = datosDelPie(new Date());

  return (
    <>
      <footer className="pie">
        <div className="wrap pie-fila">
          <a href="/" className="pie-marca"><Emblema tam={28} /><span translate="no">{marca}</span></a>
          <nav aria-label="Pie de página" className="pie-links">
            {enlacesDelPie().map((l) => <a key={l.href} href={l.href}>{l.texto}</a>)}
          </nav>
          <span>{leyenda}</span>
        </div>
      </footer>
      <div className="barra-celular">
        <BotonAccion accion={accion} className="boton boton-primario boton-ancho" />
      </div>
    </>
  );
}

// CAPA DE PRESENTACIÓN — última sección de cada página: la invitación a escribir, los canales y la firma.

import type { Accion } from "@/dominio/area";
import type { Cierre as ContenidoCierre } from "@/dominio/contenido";
import { firmaDelCierre } from "@/aplicacion/paginas";
import { Emblema } from "@/presentacion/componentes/Emblema";
import { BotonAccion, ConDestacado, ListaDeCanales } from "@/presentacion/componentes/Enlaces";

export function Cierre({ accion, contenido }: { accion: Accion; contenido: ContenidoCierre }) {
  const firma = firmaDelCierre();

  return (
    <section id="contacto" aria-labelledby="t-contacto" className="pantalla banda-cierre">
      <div className="wrap contacto">
        <div className="columna">
          <h2 id="t-contacto" className="titulo-cierre">{contenido.titulo}</h2>
          <p className="bajada-seccion">{contenido.bajada}</p>
          <BotonAccion accion={accion} className="boton boton-primario alinear-inicio" />
          <ListaDeCanales />
          <div className="firma">
            <span className="monograma" aria-hidden="true">{firma.iniciales}</span>
            <p><ConDestacado valor={firma.texto} /></p>
          </div>
        </div>
        <Emblema tam={260} className="emblema-cierre" />
      </div>
    </section>
  );
}

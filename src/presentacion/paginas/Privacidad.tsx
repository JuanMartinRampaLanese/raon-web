// CAPA DE PRESENTACIÓN — política de privacidad (raon.uy/privacidad).

import type { PaginaPrivacidad } from "@/dominio/paginas";
import { ListaDeCanales } from "@/presentacion/componentes/Enlaces";
import { Cabecera } from "@/presentacion/estructura/Cabecera";
import { Pie } from "@/presentacion/estructura/Pie";

export function Privacidad({ contenido }: { contenido: PaginaPrivacidad }) {
  return (
    <>
      <Cabecera accion={contenido.accion} />

      <main id="contenido">
        <article className="wrap legal" aria-labelledby="t-privacidad">
          <h1 id="t-privacidad" className="titulo-seccion">{contenido.titulo}</h1>
          <p className="legal-fecha">Última actualización: {contenido.actualizada}</p>
          <p className="bajada-seccion">{contenido.introduccion}</p>

          {contenido.apartados.map((a) => (
            <section key={a.id} id={a.id} aria-labelledby={`t-${a.id}`}>
              <h2 id={`t-${a.id}`}>{a.titulo}</h2>
              {a.parrafos.map((p) => <p key={p}>{p}</p>)}
            </section>
          ))}

          <ListaDeCanales />
        </article>
      </main>

      <Pie accion={contenido.accion} />
    </>
  );
}

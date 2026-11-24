// CAPA DE PRESENTACIÓN — página 404.

import type { PaginaNoEncontrada } from "@/dominio/paginas";
import { Emblema } from "@/presentacion/componentes/Emblema";

export function NoEncontrada({ contenido }: { contenido: PaginaNoEncontrada }) {
  return (
    <main className="wrap pagina-404">
      <Emblema tam={120} />
      <h1 className="titulo-seccion">{contenido.titulo}</h1>
      <p className="bajada">{contenido.bajada}</p>
      <a href="/" className="boton boton-primario">{contenido.boton}</a>
    </main>
  );
}

import type { Metadata } from "next";
import { contenidoDePortada } from "@/aplicacion/paginas";
import { metadatosDePagina } from "@/aplicacion/seo";
import { Portada } from "@/presentacion/paginas/Portada";

const contenido = contenidoDePortada();

export const metadata: Metadata = metadatosDePagina(contenido.metadatos);

export default function Pagina() {
  return <Portada contenido={contenido} />;
}

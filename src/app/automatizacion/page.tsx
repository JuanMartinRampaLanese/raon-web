import type { Metadata } from "next";
import { contenidoDeAutomatizacion } from "@/aplicacion/paginas";
import { metadatosDePagina } from "@/aplicacion/seo";
import { Automatizacion } from "@/presentacion/paginas/Automatizacion";

const contenido = contenidoDeAutomatizacion();

export const metadata: Metadata = metadatosDePagina(contenido.pagina.metadatos);

export default function Pagina() {
  return <Automatizacion contenido={contenido} />;
}

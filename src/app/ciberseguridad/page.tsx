import type { Metadata } from "next";
import { contenidoDeCiberseguridad } from "@/aplicacion/paginas";
import { metadatosDePagina } from "@/aplicacion/seo";
import { Ciberseguridad } from "@/presentacion/paginas/Ciberseguridad";

const contenido = contenidoDeCiberseguridad();

export const metadata: Metadata = metadatosDePagina(contenido.pagina.metadatos);

export default function Pagina() {
  return <Ciberseguridad contenido={contenido} />;
}

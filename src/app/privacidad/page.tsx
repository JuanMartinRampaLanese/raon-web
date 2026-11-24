import type { Metadata } from "next";
import { contenidoDePrivacidad } from "@/aplicacion/paginas";
import { metadatosDePagina } from "@/aplicacion/seo";
import { Privacidad } from "@/presentacion/paginas/Privacidad";

const contenido = contenidoDePrivacidad();

export const metadata: Metadata = metadatosDePagina(contenido.metadatos);

export default function Pagina() {
  return <Privacidad contenido={contenido} />;
}

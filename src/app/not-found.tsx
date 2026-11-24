import { contenidoDeNoEncontrada } from "@/aplicacion/paginas";
import { NoEncontrada } from "@/presentacion/paginas/NoEncontrada";

export default function Pagina() {
  return <NoEncontrada contenido={contenidoDeNoEncontrada()} />;
}

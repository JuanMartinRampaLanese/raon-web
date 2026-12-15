import { contenidoDeQuien } from "@/aplicacion/quien";
import { atributosExternos } from "@/presentacion/componentes/Enlaces";
import { ListaCheck } from "@/presentacion/secciones/Comunes";

export function QuienEstaDetras() {
  const { titulo, nombre, rol, texto, foto, puntos, enlaces } = contenidoDeQuien();

  return (
    <section id="quien" aria-labelledby="t-quien" className="pantalla">
      <div className="wrap columna">
        <h2 id="t-quien" className="titulo-seccion">{titulo}</h2>
        <div className="panel quien-panel">
          <img src={foto} width={160} height={160} alt={nombre} loading="lazy" className="quien-foto" />
          <div className="quien-texto">
            <div>
              <h3>{nombre}</h3>
              <p className="quien-rol">{rol}</p>
            </div>
            <p>{texto}</p>
            <ListaCheck items={puntos} />
            <div className="quien-enlaces">
              {enlaces.map((enlace) => (
                <a
                  key={enlace.texto}
                  href={enlace.href}
                  {...atributosExternos(enlace)}
                  className="boton boton-secundario boton-chico"
                  aria-label={enlace.etiqueta}
                >
                  {enlace.texto}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

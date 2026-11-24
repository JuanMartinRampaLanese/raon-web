// CAPA DE PRESENTACIÓN — landing de automatización (raon.uy/automatizacion).

import type { PaginaAutomatizacion } from "@/dominio/paginas";
import { BotonAccion, ConDestacado } from "@/presentacion/componentes/Enlaces";
import { Check, IconoPorNombre } from "@/presentacion/componentes/Iconos";
import { Cabecera } from "@/presentacion/estructura/Cabecera";
import { Cierre } from "@/presentacion/estructura/Cierre";
import { Pie } from "@/presentacion/estructura/Pie";
import { ChatDeudor, PanelDeudas } from "@/presentacion/ilustraciones/Cobranza";
import { EncabezadoDeSeccion, HeroDeArea, ListaDeItems, Pasos, Preguntas } from "@/presentacion/secciones/Comunes";

export function Automatizacion({ contenido }: { contenido: PaginaAutomatizacion }) {
  const { accion, secuencia, incluye, empezar, servicios } = contenido;

  return (
    <>
      <Cabecera accion={accion} areaActual="automatizacion" />

      <main id="contenido">
        {/* Inicio: qué es + el chat que recibe un deudor */}
        <HeroDeArea contenido={contenido.hero} accion={accion}>
          <div className="hero-producto">
            <ChatDeudor />
          </div>
        </HeroDeArea>

        {/* Cómo funciona */}
        <section id="como-funciona" aria-labelledby="t-como" className="pantalla fondo-grafito">
          <div className="wrap columna">
            <EncabezadoDeSeccion id="t-como" contenido={secuencia} />
            <ol className="linea-tiempo">
              <li className="linea-tiempo-riel" aria-hidden="true"><span className="linea-tiempo-progreso" /></li>
              {secuencia.hitos.map((h) => (
                <li key={h.cuando} className="hito">
                  <span className={`hito-punto fondo-${h.tono}`} aria-hidden="true" />
                  <p className="hito-cuando">{h.cuando}</p>
                  <h3 className="hito-titulo">{h.titulo}</h3>
                  <p className="hito-texto">«{h.texto}»</p>
                </li>
              ))}
            </ol>
            <div className="nota-pago">
              <span className="nota-pago-icono" aria-hidden="true"><Check tam={20} trazo={2.6} color="var(--noche)" /></span>
              <p><ConDestacado valor={secuencia.nota} /></p>
            </div>
          </div>
        </section>

        {/* Qué incluye */}
        <section id="incluye" aria-labelledby="t-incluye" className="pantalla">
          <div className="wrap dos-columnas dos-columnas-producto">
            <div className="columna">
              <h2 id="t-incluye" className="titulo-seccion">{incluye.titulo}</h2>
              <ul className="funciones">
                {incluye.funciones.map((f) => (
                  <li key={f.titulo}>
                    <span className="funcion-icono"><IconoPorNombre nombre={f.icono} tam={22} trazo={1.8} color="var(--acero-claro)" /></span>
                    <div>
                      <h3>{f.titulo}</h3>
                      <p>{f.texto}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <PanelDeudas />
          </div>
        </section>

        {/* Cómo empezamos */}
        <section id="empezar" aria-labelledby="t-empezar" className="pantalla fondo-grafito">
          <div className="wrap columna">
            <EncabezadoDeSeccion id="t-empezar" contenido={empezar} />
            <Pasos pasos={empezar.pasos} />
            <div className="rubros">
              <h3 className="rubros-titulo">{empezar.rubros.titulo}</h3>
              <ul>{empezar.rubros.lista.map((r) => <li key={r}>{r}</li>)}</ul>
            </div>
            <BotonAccion accion={accion} className="boton boton-primario alinear-inicio" />
          </div>
        </section>

        {/* Otras automatizaciones */}
        <section id="servicios" aria-labelledby="t-servicios" className="pantalla">
          <div className="wrap columna">
            <EncabezadoDeSeccion id="t-servicios" contenido={servicios} />
            <ListaDeItems items={servicios.items} className="servicios" />
          </div>
        </section>

        <Preguntas items={contenido.preguntas} />

        <Cierre accion={accion} contenido={contenido.cierre} />
      </main>

      <Pie accion={accion} />
    </>
  );
}

// CAPA DE PRESENTACIÓN — landing de ciberseguridad (raon.uy/ciberseguridad).

import type { PaginaCiberseguridad } from "@/dominio/paginas";
import { BotonAccion } from "@/presentacion/componentes/Enlaces";
import { Cabecera } from "@/presentacion/estructura/Cabecera";
import { Cierre } from "@/presentacion/estructura/Cierre";
import { Pie } from "@/presentacion/estructura/Pie";
import { AlertasSeguridad, InformeRevision } from "@/presentacion/ilustraciones/Seguridad";
import { EncabezadoDeSeccion, HeroDeArea, ListaCheck, ListaDeItems, Pasos, Preguntas } from "@/presentacion/secciones/Comunes";

export function Ciberseguridad({ contenido }: { contenido: PaginaCiberseguridad }) {
  const { accion, revision, vigilancia, empezar } = contenido;

  return (
    <>
      <Cabecera accion={accion} areaActual="ciberseguridad" />

      <main id="contenido">
        {/* Inicio: qué es + el informe que recibe el cliente */}
        <HeroDeArea contenido={contenido.hero} accion={accion} conPanel>
          <InformeRevision />
        </HeroDeArea>

        {/* Qué revisamos */}
        <section id="revision" aria-labelledby="t-revision" className="pantalla fondo-grafito">
          <div className="wrap columna">
            <EncabezadoDeSeccion id="t-revision" contenido={revision} />
            <ListaDeItems items={revision.items} className="servicios servicios-3" />
          </div>
        </section>

        {/* Vigilancia mensual */}
        <section id="vigilancia" aria-labelledby="t-vigilancia" className="pantalla">
          <div className="wrap dos-columnas">
            <div className="columna">
              <h2 id="t-vigilancia" className="titulo-seccion">{vigilancia.titulo}</h2>
              <p className="bajada-seccion">{vigilancia.bajada}</p>
              <ListaCheck items={vigilancia.lista} />
            </div>
            <div className="hero-producto">
              <AlertasSeguridad />
            </div>
          </div>
        </section>

        {/* Cómo trabajamos */}
        <section id="empezar" aria-labelledby="t-empezar" className="pantalla fondo-grafito">
          <div className="wrap columna">
            <EncabezadoDeSeccion id="t-empezar" contenido={empezar} />
            <Pasos pasos={empezar.pasos} />
            <div className="cuidado">
              <h3>{empezar.cuidado.titulo}</h3>
              <ListaCheck items={empezar.cuidado.lista} tam={18} className="cuidado-lista" />
            </div>
            <BotonAccion accion={accion} className="boton boton-primario alinear-inicio" />
          </div>
        </section>

        <Preguntas items={contenido.preguntas} />

        <Cierre accion={accion} contenido={contenido.cierre} />
      </main>

      <Pie accion={accion} />
    </>
  );
}

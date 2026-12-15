// CAPA DE PRESENTACIÓN — landing de ciberseguridad (raon.uy/ciberseguridad).

import type { ContenidoCiberseguridad } from "@/aplicacion/paginas";
import { BotonAccion } from "@/presentacion/componentes/Enlaces";
import { Cabecera } from "@/presentacion/estructura/Cabecera";
import { Cierre } from "@/presentacion/estructura/Cierre";
import { Pie } from "@/presentacion/estructura/Pie";
import { InformeRevision } from "@/presentacion/ilustraciones/Seguridad";
import { EncabezadoDeSeccion, HeroDeArea, ListaCheck, ListaDeItems, Pasos, Preguntas } from "@/presentacion/secciones/Comunes";
import { VitrinaConDemo } from "@/presentacion/secciones/VitrinaConDemo";
import { QuienEstaDetras } from "@/presentacion/secciones/QuienEstaDetras";

export function Ciberseguridad({ contenido }: { contenido: ContenidoCiberseguridad }) {
  const { pagina, productos } = contenido;
  const { accion, revision, herramientas, empezar } = pagina;

  return (
    <>
      <Cabecera accion={accion} areaActual="ciberseguridad" />

      <main id="contenido">
        {/* Inicio: qué es + el informe que recibe el cliente */}
        <HeroDeArea contenido={pagina.hero} accion={accion} conPanel>
          <InformeRevision />
        </HeroDeArea>

        {/* Qué revisamos */}
        <section id="revision" aria-labelledby="t-revision" className="pantalla fondo-grafito">
          <div className="wrap columna">
            <EncabezadoDeSeccion id="t-revision" contenido={revision} />
            <ListaDeItems items={revision.items} className="servicios servicios-3" />
          </div>
        </section>

        <section id="herramientas" aria-labelledby="t-herramientas" className="pantalla seccion-cards">
          <div className="wrap columna">
            <EncabezadoDeSeccion id="t-herramientas" contenido={herramientas} />
            <VitrinaConDemo productos={productos.conDemo} />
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

        <QuienEstaDetras />
        <Preguntas items={pagina.preguntas} />

        <Cierre accion={accion} contenido={pagina.cierre} />
      </main>

      <Pie accion={accion} />
    </>
  );
}

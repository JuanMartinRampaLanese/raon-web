// CAPA DE PRESENTACIÓN — vitrina de automatizaciones (raon.uy/automatizacion).

import type { ContenidoAutomatizacion } from "@/aplicacion/paginas";
import { atributosExternos, BotonAccion, ConDestacado } from "@/presentacion/componentes/Enlaces";
import { IconoPorNombre } from "@/presentacion/componentes/Iconos";
import { Cabecera } from "@/presentacion/estructura/Cabecera";
import { Cierre } from "@/presentacion/estructura/Cierre";
import { Pie } from "@/presentacion/estructura/Pie";
import { EncabezadoDeSeccion, HeroDeArea, ListaCheck, Pasos, Preguntas } from "@/presentacion/secciones/Comunes";

export function Automatizacion({ contenido }: { contenido: ContenidoAutomatizacion }) {
  const { pagina, productos } = contenido;
  const { accion, trabajamos } = pagina;

  return (
    <>
      <Cabecera accion={accion} areaActual="automatizacion" />

      <main id="contenido">
        <HeroDeArea contenido={pagina.hero} accion={accion} />

        <section id="productos" aria-labelledby="t-productos" className="pantalla fondo-grafito seccion-cards">
          <div className="wrap columna">
            <EncabezadoDeSeccion id="t-productos" contenido={pagina.productos} />
            <ul className="productos-demo">
              {productos.conDemo.map((producto) => (
                <li key={producto.slug} className="producto-card">
                  <span className="producto-icono" aria-hidden="true">
                    <IconoPorNombre nombre={producto.icono} tam={26} trazo={1.8} color="var(--acero-claro)" />
                  </span>
                  <h3>{producto.nombre}</h3>
                  <p className="producto-resumen">{producto.resumen}</p>
                  {producto.paraQuien && <p className="producto-destino"><strong>Para:</strong> {producto.paraQuien}</p>}
                  <ListaCheck items={producto.puntos} className="producto-puntos" />
                  {producto.nota && <p className="producto-nota"><ConDestacado valor={producto.nota} /></p>}
                  <div className="producto-acciones">
                    {producto.demo && (
                      <a
                        href={producto.demo.href}
                        {...atributosExternos(producto.demo)}
                        className="boton boton-secundario"
                        aria-label={`Probar la demo de ${producto.nombre} (se abre en otra pestaña)`}
                      >
                        Probar demo
                      </a>
                    )}
                    <a href={producto.contacto.href} {...atributosExternos(producto.contacto)} className="enlace-producto">
                      {producto.boton}
                    </a>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="otras" aria-labelledby="t-otras" className="pantalla seccion-cards">
          <div className="wrap columna">
            <EncabezadoDeSeccion id="t-otras" contenido={pagina.otras} />
            <ul className="productos-simples">
              {productos.sinDemo.map((producto) => (
                <li key={producto.slug}>
                  <IconoPorNombre nombre={producto.icono} tam={28} trazo={1.7} color="var(--acero-claro)" />
                  <h3>{producto.nombre}</h3>
                  <p>{producto.resumen}</p>
                  <a href={producto.contacto.href} {...atributosExternos(producto.contacto)} className="enlace-producto">
                    {producto.boton}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="trabajamos" aria-labelledby="t-trabajamos" className="pantalla fondo-grafito">
          <div className="wrap columna">
            <EncabezadoDeSeccion id="t-trabajamos" contenido={trabajamos} />
            <Pasos pasos={trabajamos.pasos} />
            <BotonAccion accion={accion} className="boton boton-primario alinear-inicio" />
          </div>
        </section>

        <Preguntas items={pagina.preguntas} />
        <Cierre accion={accion} contenido={pagina.cierre} />
      </main>

      <Pie accion={accion} />
    </>
  );
}

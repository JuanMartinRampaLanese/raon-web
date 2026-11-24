// CAPA DE PRESENTACIÓN — portada de la marca (raon.uy).

import type { PaginaPortada } from "@/dominio/paginas";
import { areasDeLaPortada } from "@/aplicacion/navegacion";
import { Emblema } from "@/presentacion/componentes/Emblema";
import { BotonAccion, ConDestacado } from "@/presentacion/componentes/Enlaces";
import { Check, IconoPorNombre } from "@/presentacion/componentes/Iconos";
import { Cabecera } from "@/presentacion/estructura/Cabecera";
import { Cierre } from "@/presentacion/estructura/Cierre";
import { Pie } from "@/presentacion/estructura/Pie";
import { EncabezadoDeSeccion, ListaCheck, orden } from "@/presentacion/secciones/Comunes";

export function Portada({ contenido }: { contenido: PaginaPortada }) {
  const { accion, hero } = contenido;

  return (
    <>
      <Cabecera accion={accion} />

      <main id="contenido">
        {/* La marca */}
        <section id="inicio" className="pantalla hero">
          <div className="hero-luz" aria-hidden="true" />
          <div className="wrap hero-centro">
            <Emblema tam={280} brillo prioridad className="entra hero-emblema" />
            <p className={`marca entra ${orden(1)}`} translate="no" aria-hidden="true">RAON</p>
            <h1 className={`titulo-hero entra ${orden(2)}`}>{hero.titulo}</h1>
            <p className={`bajada entra ${orden(3)}`}>{hero.bajada}</p>
            <div className={`botones botones-centro entra ${orden(4)}`}>
              <BotonAccion accion={accion} className="boton boton-primario" />
              <a href={hero.secundario.ancla} className="boton boton-secundario">{hero.secundario.texto}</a>
            </div>
            <ul className={`datos-hero entra ${orden(5)}`}>
              {hero.ofertas.map((o) => (
                <li key={o.texto}><Check tam={18} trazo={2.4} color="var(--cobre)" /><span><ConDestacado valor={o} /></span></li>
              ))}
            </ul>
          </div>
        </section>

        {/* Las áreas: una tarjeta por cada una, armadas desde la lista de áreas */}
        <section id="areas" aria-labelledby="t-areas" className="pantalla fondo-grafito">
          <div className="wrap columna">
            <EncabezadoDeSeccion id="t-areas" contenido={contenido.areas} />
            <ul className="areas">
              {areasDeLaPortada().map((a) => (
                <li key={a.slug} className="area">
                  <span className="area-icono"><IconoPorNombre nombre={a.icono} tam={26} trazo={1.8} color="var(--cobre)" /></span>
                  <h3 className="area-nombre">{a.nombre}</h3>
                  <p className="area-resumen">{a.resumen}</p>
                  <ListaCheck items={a.puntos} />
                  <p className="area-dato">{a.dato}</p>
                  <a href={a.ruta} className="boton boton-secundario area-boton">{a.verMas}</a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Cierre accion={accion} contenido={contenido.cierre} />
      </main>

      <Pie accion={accion} />
    </>
  );
}

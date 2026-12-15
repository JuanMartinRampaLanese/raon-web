// CAPA DE PRESENTACIÓN — portada de la marca (raon.uy).

import type { ContenidoPortada } from "@/aplicacion/paginas";
import { areasDeLaPortada } from "@/aplicacion/navegacion";
import { Emblema } from "@/presentacion/componentes/Emblema";
import { BotonAccion, ConDestacado } from "@/presentacion/componentes/Enlaces";
import { Check, IconoPorNombre } from "@/presentacion/componentes/Iconos";
import { Cabecera } from "@/presentacion/estructura/Cabecera";
import { Cierre } from "@/presentacion/estructura/Cierre";
import { Pie } from "@/presentacion/estructura/Pie";
import { EncabezadoDeSeccion, ListaCheck, orden } from "@/presentacion/secciones/Comunes";
import { QuienEstaDetras } from "@/presentacion/secciones/QuienEstaDetras";

export function Portada({ contenido }: { contenido: ContenidoPortada }) {
  const { accion, hero, chequeo } = contenido;

  return (
    <>
      <Cabecera accion={accion} />

      <main id="contenido">
        {/* La marca */}
        <section id="inicio" className="pantalla pantalla-completa hero">
          <div className="hero-luz" aria-hidden="true" />
          <div className="wrap hero-centro">
            <Emblema tam={120} brillo prioridad className="entra hero-emblema" />
            <p className={`marca entra ${orden(1)}`} translate="no" aria-hidden="true">RAON</p>
            <h1 className={`titulo-hero entra ${orden(2)}`}>{hero.titulo}</h1>
            <p className={`bajada entra ${orden(3)}`}>{hero.bajada}</p>
            <div className={`botones botones-centro entra ${orden(4)}`}>
              <BotonAccion accion={accion} className="boton boton-primario" />
              <a href={hero.secundario.ancla} className="boton boton-secundario">{hero.secundario.texto}</a>
            </div>
            <div className={`panel chequeo-panel entra ${orden(5)}`}>
              <h2>{chequeo.titulo}</h2>
              <form method="get" action={chequeo.accion} target="_blank" rel="noopener noreferrer" aria-describedby="chequeo-nota">
                <label htmlFor="chequeo-dominio">{chequeo.etiqueta}</label>
                <div className="chequeo-controles">
                  <input
                    id="chequeo-dominio"
                    name="dominio"
                    type="text"
                    inputMode="url"
                    autoComplete="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    required
                    maxLength={253}
                    placeholder={chequeo.ejemplo}
                  />
                  <button type="submit" className="boton boton-secundario boton-chico">{chequeo.boton}</button>
                </div>
              </form>
              <p id="chequeo-nota">{chequeo.nota}</p>
            </div>
            <ul className={`datos-hero entra ${orden(6)}`}>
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

        <QuienEstaDetras />
        <Cierre accion={accion} contenido={contenido.cierre} />
      </main>

      <Pie accion={accion} />
    </>
  );
}

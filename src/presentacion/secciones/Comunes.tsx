// CAPA DE PRESENTACIÓN — piezas de sección que usan varias páginas.
// Una página nueva se arma combinando estas piezas con su propio contenido.

import type { ReactNode } from "react";
import type { Accion } from "@/dominio/area";
import type { Encabezado, ItemConIcono, Paso, Pregunta } from "@/dominio/contenido";
import type { HeroDeArea as ContenidoHero } from "@/dominio/paginas";
import { BotonAccion, ConDestacado } from "@/presentacion/componentes/Enlaces";
import { Check, IconoPorNombre } from "@/presentacion/componentes/Iconos";

/** Clase que fija el orden de entrada de una animación (.orden-0 a .orden-6). */
export const orden = (n: number) => `orden-${n}`;

/** Título de sección con su bajada. */
export function EncabezadoDeSeccion({ id, contenido }: { id: string; contenido: Encabezado }) {
  return (
    <div className="encabezado">
      <h2 id={id} className="titulo-seccion">{contenido.titulo}</h2>
      {contenido.bajada && <p className="bajada-seccion">{contenido.bajada}</p>}
    </div>
  );
}

/** Primera pantalla de la landing de un área: texto a la izquierda y el producto a la derecha. */
export function HeroDeArea({
  contenido, accion, conPanel = false, children,
}: { contenido: ContenidoHero; accion: Accion; conPanel?: boolean; children?: ReactNode }) {
  const clase = children
    ? (conPanel ? "wrap dos-columnas dos-columnas-producto" : "wrap dos-columnas")
    : "wrap hero-linea-sola";

  return (
    <section id="inicio" className="pantalla pantalla-completa hero-linea">
      <div className="hero-luz" aria-hidden="true" />
      <div className={clase}>
        <div className="columna">
          <h1 className={`titulo-linea entra ${orden(0)}`}>{contenido.titulo}</h1>
          <p className={`bajada entra ${orden(1)}`}>{contenido.bajada}</p>
          <ul className={`lista-check entra ${orden(2)}`}>
            {contenido.puntos.map((p) => (
              <li key={p.texto}>
                <Check tam={20} trazo={2.4} color="var(--cobre)" />
                {p.destacado ? <span><ConDestacado valor={p} /></span> : p.texto}
              </li>
            ))}
          </ul>
          <div className={`botones entra ${orden(3)}`}>
            <BotonAccion accion={accion} className="boton boton-primario" />
            <a href={contenido.secundario.ancla} className="boton boton-secundario">{contenido.secundario.texto}</a>
          </div>
        </div>
        {children ?? null}
      </div>
    </section>
  );
}

/** Grilla de tarjetas con ícono, título y texto. */
export function ListaDeItems({ items, className }: { items: readonly ItemConIcono[]; className: string }) {
  return (
    <ul className={className}>
      {items.map((i) => (
        <li key={i.titulo}>
          <IconoPorNombre nombre={i.icono} tam={28} trazo={1.7} color="var(--acero-claro)" />
          <h3>{i.titulo}</h3>
          <p>{i.texto}</p>
        </li>
      ))}
    </ul>
  );
}

/** Lista con tildes de cobre. */
export function ListaCheck({ items, tam = 20, className = "lista-check" }: { items: readonly string[]; tam?: number; className?: string }) {
  return (
    <ul className={className}>
      {items.map((t) => <li key={t}><Check tam={tam} trazo={2.4} color="var(--cobre)" />{t}</li>)}
    </ul>
  );
}

/** Pasos numerados para empezar a trabajar. */
export function Pasos({ pasos }: { pasos: readonly Paso[] }) {
  return (
    <ol className="pasos">
      {pasos.map((p, i) => (
        <li key={p.titulo}>
          <span className="paso-numero" aria-hidden="true">{i + 1}</span>
          <h3>{p.titulo}</h3>
          <p>{p.texto}</p>
        </li>
      ))}
    </ol>
  );
}

export function Preguntas({ items }: { items: readonly Pregunta[] }) {
  return (
    <section id="preguntas" aria-labelledby="t-preguntas" className="pantalla fondo-grafito">
      <div className="wrap dos-columnas dos-columnas-preguntas">
        <h2 id="t-preguntas" className="titulo-seccion">Preguntas frecuentes</h2>
        <div className="preguntas">
          {items.map((q) => (
            <details key={q.pregunta}>
              <summary>{q.pregunta}</summary>
              <p>{q.respuesta}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

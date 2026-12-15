// CAPA DE DOMINIO — qué contenido necesita cada página.
// Para sumar un área nueva, se define acá la forma de su página.

import type { Accion } from "./area.ts";
import type {
  BotonSecundario, Cierre, Encabezado, ItemConIcono, Metadatos, Paso, Pregunta, TextoDestacado,
} from "./contenido.ts";

/** Lo que tienen todas las páginas con cabecera y pie. */
type PaginaBase = {
  metadatos: Metadatos;
  accion: Accion;
};

/** Primera pantalla de la landing de un área. */
export type HeroDeArea = {
  titulo: string;
  bajada: string;
  puntos: readonly TextoDestacado[];
  secundario: BotonSecundario;
};

export type PaginaPortada = PaginaBase & {
  hero: {
    titulo: string;
    bajada: string;
    secundario: BotonSecundario;
    ofertas: readonly TextoDestacado[];
  };
  chequeo: {
    titulo: string;
    etiqueta: string;
    ejemplo: string;
    boton: string;
    nota: string;
  };
  areas: Encabezado;
  cierre: Cierre;
};

export type PaginaAutomatizacion = PaginaBase & {
  hero: HeroDeArea;
  productos: Encabezado;
  otras: Encabezado;
  trabajamos: Encabezado & { pasos: readonly Paso[] };
  preguntas: readonly Pregunta[];
  cierre: Cierre;
};

export type PaginaCiberseguridad = PaginaBase & {
  hero: HeroDeArea;
  revision: Encabezado & { items: readonly ItemConIcono[] };
  herramientas: Encabezado;
  empezar: Encabezado & { pasos: readonly Paso[]; cuidado: { titulo: string; lista: readonly string[] } };
  preguntas: readonly Pregunta[];
  cierre: Cierre;
};

export type ApartadoLegal = {
  /** Ancla del apartado, sin #. */
  id: string;
  titulo: string;
  parrafos: readonly string[];
};

export type PaginaPrivacidad = PaginaBase & {
  titulo: string;
  /** Fecha de la última actualización, como se lee: «20 de noviembre de 2026». */
  actualizada: string;
  introduccion: string;
  apartados: readonly ApartadoLegal[];
};

export type PaginaNoEncontrada = {
  titulo: string;
  bajada: string;
  boton: string;
};

// CAPA DE DOMINIO — la forma del contenido de la web.
// Los textos viven en la capa de datos; la presentación solo sabe dibujar estas formas.

/** Color de estado, el mismo código del producto: sol (cobre) = aviso, verde = pagó / en orden, rojo = vencido / urgente. */
export type Tono = "sol" | "verde" | "rojo";

/** Íconos disponibles. La capa de presentación decide cómo se dibuja cada uno. */
export type NombreIcono =
  | "banco"
  | "barras"
  | "calendario"
  | "candado"
  | "capas"
  | "chat-puntos"
  | "check-circulo"
  | "disco"
  | "documento"
  | "engranaje"
  | "escudo"
  | "escudo-check"
  | "llave"
  | "monitor"
  | "sobre"
  | "telefono"
  | "usuario";

/** Texto con una parte en negrita al principio: «**Prueba de 24 horas** con tus datos». */
export type TextoDestacado = {
  destacado?: string;
  texto: string;
};

/** Título de sección con su bajada opcional. */
export type Encabezado = {
  titulo: string;
  bajada?: string;
};

export type ItemConIcono = {
  icono: NombreIcono;
  titulo: string;
  texto: string;
};

export type Paso = {
  titulo: string;
  texto: string;
};

export type Hito = {
  cuando: string;
  titulo: string;
  texto: string;
  tono: Tono;
};

export type Pregunta = {
  pregunta: string;
  respuesta: string;
};

/** Lo que ven los buscadores y las redes de cada página. */
export type Metadatos = {
  ruta: string;
  titulo: string;
  descripcion: string;
};

/** Botón que baja a otra sección de la misma página. */
export type BotonSecundario = {
  texto: string;
  ancla: string;
};

/** Última sección de cada página: la invitación a escribir. */
export type Cierre = {
  titulo: string;
  bajada: string;
};

/** Quién responde: va en el cierre de cada página. */
export type Firma = {
  iniciales: string;
  texto: TextoDestacado;
};

// CAPA DE DATOS — perfil que se muestra en «Quién está detrás».

export const quien = {
  titulo: "Quién está detrás",
  nombre: "Juan Martín Rampa",
  rol: "Fundador de RAON · Profesional de TI en desarrollo y ciberseguridad",
  texto: "Armo cada sistema yo mismo y, cuando escribís, te respondo yo. Estoy en Montevideo.",
  foto: "/marca/juanma.webp",
  puntos: [
    "Certificado Profesional de Ciberseguridad de Google",
    "Formación en Tecnologías de la Información en la Universidad ORT Uruguay",
    "El código de las herramientas es público: lo podés revisar en GitHub",
  ],
  enlaces: [
    { red: "linkedin", texto: "LinkedIn" },
    { red: "github", texto: "GitHub" },
  ],
  apertura: "se abre en otra pestaña",
} as const;

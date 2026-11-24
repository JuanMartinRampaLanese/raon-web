// CAPA DE DOMINIO — montos en formato uruguayo.

const formato = new Intl.NumberFormat("es-UY", { maximumFractionDigits: 0 });

/** 8500 → "$ 8.500", con espacio que no se corta: el signo nunca queda solo al final de una línea. */
export function formatearPesos(monto: number): string {
  return `$\u00a0${formato.format(monto)}`;
}

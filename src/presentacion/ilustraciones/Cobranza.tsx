// CAPA DE PRESENTACIÓN — ilustraciones del producto de cobranza, dibujadas en HTML.
// Son dibujos, como una imagen: sus nombres y montos de ejemplo viven acá y llevan la etiqueta «Ejemplo».

import type { Tono } from "@/dominio/contenido";
import { formatearPesos } from "@/dominio/dinero";
import { Check } from "@/presentacion/componentes/Iconos";
import { orden } from "@/presentacion/secciones/Comunes";

export function ChatDeudor() {
  return (
    <figure className="telefono" aria-label="Ejemplo de los avisos que recibe un cliente por WhatsApp">
      <div className="telefono-cabecera">
        <span className="avatar" aria-hidden="true">TN</span>
        <div className="telefono-contacto">
          <p className="telefono-nombre">Tu negocio</p>
          <p className="telefono-sub">Cuenta de empresa</p>
        </div>
        <span className="etiqueta-ejemplo">Ejemplo</span>
      </div>

      <div className="chat">
        <p className={`chat-fecha entra ${orden(0)}`}>Viernes 20/11</p>
        <div className={`burbuja entra ${orden(1)}`}>
          <p>Hola Martina: te recordamos que vence <strong>Honorarios noviembre</strong> por <strong className="cifra">{formatearPesos(8500)}</strong> el lunes 23/11.</p>
          <p className="burbuja-pie">Si ya pagaste, ignorá este mensaje.</p>
          <span className="burbuja-link">Ver mi estado de cuenta</span>
          <span className="hora">09:00</span>
        </div>

        <p className={`chat-fecha entra ${orden(2)}`}>Martes 24/11</p>
        <div className={`burbuja entra ${orden(3)}`}>
          <p>Hola Martina: venció <strong>Honorarios noviembre</strong> por <strong className="cifra">{formatearPesos(8500)}</strong>. Si ya pagaste o querés coordinar, avisanos acá.</p>
          <div className="burbuja-botones">
            <span className="burbuja-boton burbuja-boton-activo">Ya pagué</span>
            <span className="burbuja-boton">Quiero coordinar</span>
          </div>
          <span className="hora">09:00</span>
        </div>

        <p className={`chat-evento entra ${orden(4)}`}>
          <Check tam={14} trazo={2.6} color="var(--verde)" />
          Martina tocó «Ya pagué» a las 10:42
        </p>
      </div>

      <div className={`aviso-flotante entra ${orden(5)}`} aria-label="Aviso para el dueño del negocio">
        <span className="aviso-icono" aria-hidden="true">
          <Check tam={16} trazo={2.6} color="var(--noche)" />
        </span>
        <div>
          <p className="aviso-titulo">Martina avisó que pagó</p>
          <p className="aviso-texto">Los avisos se pausaron. Confirmalo y le llega el agradecimiento.</p>
        </div>
      </div>
    </figure>
  );
}

const tramos: readonly { nombre: string; monto: number; tono: Tono }[] = [
  { nombre: "Al día", monto: 96500, tono: "verde" },
  { nombre: "1 a 7 días", monto: 61200, tono: "sol" },
  { nombre: "8 a 15 días", monto: 48000, tono: "sol" },
  { nombre: "16 a 30 días", monto: 41700, tono: "sol" },
  { nombre: "Más de 30", monto: 33400, tono: "rojo" },
];

const deudas: readonly { cliente: string; concepto: string; monto: number; estado: string; tono: Tono }[] = [
  { cliente: "Martina R.", concepto: "Honorarios nov.", monto: 8500, estado: "Pagó", tono: "verde" },
  { cliente: "Diego P.", concepto: "Gastos comunes", monto: 12400, estado: "Aviso día 7", tono: "sol" },
  { cliente: "Andrés F.", concepto: "Honorarios nov.", monto: 9800, estado: "Recordatorio", tono: "sol" },
  { cliente: "Lucía G.", concepto: "Cuota octubre", monto: 6900, estado: "Llamar", tono: "rojo" },
];

export function PanelDeudas() {
  const maximo = Math.max(...tramos.map((t) => t.monto));
  const vencido = tramos.filter((t) => t.nombre !== "Al día").reduce((s, t) => s + t.monto, 0);

  return (
    <figure className="panel" aria-label="Ejemplo del panel de deudas">
      <div className="panel-cabecera">
        <p className="panel-titulo">Panel de deudas</p>
        <span className="etiqueta-ejemplo">Ejemplo</span>
      </div>

      <dl className="panel-kpis">
        <div><dt>Vencido</dt><dd className="cifra">{formatearPesos(vencido)}</dd></div>
        <div><dt>Clientes con atraso</dt><dd className="cifra">23</dd></div>
        <div><dt>Avisos de hoy</dt><dd className="cifra">14</dd></div>
      </dl>

      <div className="panel-bloque">
        <p className="panel-subtitulo">Deuda por días de atraso</p>
        <ul className="tramos">
          {tramos.map((t) => (
            <li key={t.nombre}>
              <span className="tramo-nombre">{t.nombre}</span>
              {/* Barra en SVG: el ancho va como atributo, no como estilo en línea (CSP estricta). */}
              <svg className="tramo-barra" width="100%" height="8" aria-hidden="true">
                <rect className={`fondo-${t.tono}`} width={`${((t.monto / maximo) * 100).toFixed(1)}%`} height="8" rx="4" />
              </svg>
              <span className="tramo-monto cifra">{formatearPesos(t.monto)}</span>
            </li>
          ))}
        </ul>
      </div>

      <table className="tabla">
        <thead>
          <tr><th scope="col">Cliente</th><th scope="col">Concepto</th><th scope="col" className="derecha">Monto</th><th scope="col">Estado</th></tr>
        </thead>
        <tbody>
          {deudas.map((d) => (
            <tr key={d.cliente}>
              <td>{d.cliente}</td>
              <td className="tenue">{d.concepto}</td>
              <td className="derecha cifra">{formatearPesos(d.monto)}</td>
              <td><span className={`estado estado-${d.tono}`}>{d.estado}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}

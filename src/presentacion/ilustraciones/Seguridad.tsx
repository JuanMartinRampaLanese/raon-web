// CAPA DE PRESENTACIÓN — ilustraciones del servicio de ciberseguridad, dibujadas en HTML.
// Son dibujos, como una imagen: sus hallazgos y avisos de ejemplo viven acá y llevan la etiqueta «Ejemplo».

import type { NombreIcono, Tono } from "@/dominio/contenido";
import { Emblema } from "@/presentacion/componentes/Emblema";
import { IconoPorNombre } from "@/presentacion/componentes/Iconos";
import { orden } from "@/presentacion/secciones/Comunes";

const hallazgos: readonly { icono: NombreIcono; titulo: string; detalle: string; estado: string; tono: Tono }[] = [
  { icono: "candado", titulo: "Verificación en dos pasos", detalle: "Falta en 3 de 8 cuentas de correo", estado: "Urgente", tono: "rojo" },
  { icono: "llave", titulo: "Contraseñas filtradas", detalle: "2 cuentas aparecen en filtraciones públicas", estado: "Urgente", tono: "rojo" },
  { icono: "disco", titulo: "Copias de seguridad", detalle: "La copia de anoche no terminó", estado: "Urgente", tono: "rojo" },
  { icono: "sobre", titulo: "Mails falsos en tu nombre", detalle: "Tu dominio no tiene DMARC", estado: "A mejorar", tono: "sol" },
  { icono: "usuario", titulo: "Cuentas de ex empleados", detalle: "1 cuenta sigue activa", estado: "A mejorar", tono: "sol" },
  { icono: "monitor", titulo: "Equipos y antivirus", detalle: "Los 6 equipos están al día", estado: "En orden", tono: "verde" },
];

export function InformeRevision() {
  const cuenta = (tono: Tono) => hallazgos.filter((h) => h.tono === tono).length;

  return (
    <figure className="panel informe" aria-label="Ejemplo de informe de la revisión de seguridad">
      <div className="panel-cabecera">
        <div>
          <p className="panel-titulo">Informe de seguridad</p>
          <p className="informe-sub">Estudio contable de 8 personas</p>
        </div>
        <span className="etiqueta-ejemplo">Ejemplo</span>
      </div>

      <dl className="panel-kpis">
        <div><dt>Urgente</dt><dd className="cifra texto-rojo">{cuenta("rojo")}</dd></div>
        <div><dt>A mejorar</dt><dd className="cifra texto-aviso">{cuenta("sol")}</dd></div>
        <div><dt>En orden</dt><dd className="cifra texto-verde">{cuenta("verde")}</dd></div>
      </dl>

      <ul className="informe-lista">
        {hallazgos.map((h, i) => (
          <li key={h.titulo} className={`entra ${orden(i)}`}>
            <span className="funcion-icono"><IconoPorNombre nombre={h.icono} tam={20} trazo={1.8} color="var(--acero-claro)" /></span>
            <div className="informe-texto">
              <p className="informe-titulo">{h.titulo}</p>
              <p className="informe-detalle">{h.detalle}</p>
            </div>
            <span className={`estado estado-${h.tono}`}>{h.estado}</span>
          </li>
        ))}
      </ul>
    </figure>
  );
}

export function AlertasSeguridad() {
  return (
    <figure className="telefono" aria-label="Ejemplo de los avisos de seguridad que llegan por WhatsApp">
      <div className="telefono-cabecera">
        <span className="avatar avatar-marca" aria-hidden="true"><Emblema tam={30} /></span>
        <div className="telefono-contacto">
          <p className="telefono-nombre">RAON Seguridad</p>
          <p className="telefono-sub">Vigilancia mensual</p>
        </div>
        <span className="etiqueta-ejemplo">Ejemplo</span>
      </div>

      <div className="chat">
        <p className={`chat-fecha entra ${orden(0)}`}>Martes 24/11</p>
        <div className={`burbuja entra ${orden(1)}`}>
          <p><strong>Inicio de sesión desde otro país</strong> en administracion@ a las 03:12. Si no fuiste vos, respondé NO y te ayudo a cerrarlo.</p>
          <span className="hora">03:14</span>
        </div>
        <div className={`burbuja entra ${orden(2)}`}>
          <p><strong>La copia de seguridad de anoche no terminó.</strong> Te paso los pasos para relanzarla.</p>
          <span className="hora">08:30</span>
        </div>
        <div className={`burbuja entra ${orden(3)}`}>
          <p><strong>Revisé el mail que me reenviaste:</strong> el «aviso del banco» es phishing. No toques el enlace y borralo.</p>
          <span className="hora">10:05</span>
        </div>
      </div>
    </figure>
  );
}

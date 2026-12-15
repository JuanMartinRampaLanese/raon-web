// CAPA DE PRESENTACIÓN — ilustraciones del servicio de ciberseguridad, dibujadas en HTML.
// Los hallazgos ficticios del informe llevan la etiqueta «Ejemplo».

import type { NombreIcono, Tono } from "@/dominio/contenido";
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

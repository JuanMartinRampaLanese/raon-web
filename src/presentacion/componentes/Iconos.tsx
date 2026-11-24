// CAPA DE PRESENTACIÓN — íconos en SVG.
// La capa de datos nombra los íconos ("candado", "banco"…); acá se decide cómo se dibuja cada uno.

import type { ReactNode } from "react";
import type { NombreIcono } from "@/dominio/contenido";

export type PropsIcono = { tam?: number; trazo?: number; color?: string; className?: string };

function Icono({ tam = 24, trazo = 2, color = "currentColor", className, children }: PropsIcono & { children: ReactNode }) {
  return (
    <svg
      width={tam}
      height={tam}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={trazo}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {children}
    </svg>
  );
}

export const Check = (p: PropsIcono) => <Icono trazo={2.4} {...p}><path d="m5 12 5 5 9-10" /></Icono>;
export const CheckCirculo = (p: PropsIcono) => <Icono {...p}><circle cx="12" cy="12" r="9" /><path d="m8 12 3 3 5-6" /></Icono>;
export const Calendario = (p: PropsIcono) => <Icono {...p}><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 11h18" /></Icono>;
export const Capas = (p: PropsIcono) => <Icono {...p}><path d="M12 3 3 8l9 5 9-5-9-5Z" /><path d="m3 13 9 5 9-5" /></Icono>;
export const Telefono = (p: PropsIcono) => <Icono {...p}><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></Icono>;
export const Escudo = (p: PropsIcono) => <Icono {...p}><path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6l-8-3Z" /></Icono>;
export const EscudoCheck = (p: PropsIcono) => <Icono {...p}><path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6l-8-3Z" /><path d="m9 12 2 2 4-4" /></Icono>;
export const Barras = (p: PropsIcono) => <Icono {...p}><path d="M3 21h18" /><path d="M6 17v-5M11 17V7M16 17v-8M20 17v-3" /></Icono>;
export const Banco = (p: PropsIcono) => <Icono trazo={1.8} {...p}><path d="M3 10h18L12 4 3 10Z" /><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18" /></Icono>;
export const Chat = (p: PropsIcono) => <Icono {...p}><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z" /></Icono>;
export const ChatPuntos = (p: PropsIcono) => <Icono trazo={1.8} {...p}><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z" /><path d="M8.5 12h.01M12 12h.01M15.5 12h.01" /></Icono>;
export const Documento = (p: PropsIcono) => <Icono trazo={1.8} {...p}><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z" /><path d="M14 3v5h5M9 13h6M9 17h6" /></Icono>;
export const Engranaje = (p: PropsIcono) => <Icono trazo={1.8} {...p}><circle cx="12" cy="12" r="3" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1" /></Icono>;
export const Sobre = (p: PropsIcono) => <Icono {...p}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></Icono>;
export const Candado = (p: PropsIcono) => <Icono {...p}><rect x="4" y="10" width="16" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3" /></Icono>;
export const Llave = (p: PropsIcono) => <Icono trazo={1.8} {...p}><circle cx="8" cy="15" r="4" /><path d="m11 12 9-9M17 6l3 3M14 9l2 2" /></Icono>;
export const Monitor = (p: PropsIcono) => <Icono trazo={1.8} {...p}><rect x="3" y="4" width="18" height="12" rx="2" /><path d="M8 20h8M12 16v4" /></Icono>;
export const Usuario = (p: PropsIcono) => <Icono trazo={1.8} {...p}><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></Icono>;
export const Disco = (p: PropsIcono) => <Icono trazo={1.8} {...p}><ellipse cx="12" cy="6" rx="8" ry="3" /><path d="M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6" /></Icono>;

const porNombre: Record<NombreIcono, (p: PropsIcono) => ReactNode> = {
  banco: Banco,
  barras: Barras,
  calendario: Calendario,
  candado: Candado,
  capas: Capas,
  "chat-puntos": ChatPuntos,
  "check-circulo": CheckCirculo,
  disco: Disco,
  documento: Documento,
  engranaje: Engranaje,
  escudo: Escudo,
  "escudo-check": EscudoCheck,
  llave: Llave,
  monitor: Monitor,
  sobre: Sobre,
  telefono: Telefono,
  usuario: Usuario,
};

/** Dibuja el ícono que nombra la capa de datos. */
export function IconoPorNombre({ nombre, ...props }: PropsIcono & { nombre: NombreIcono }) {
  const Dibujo = porNombre[nombre];
  return <Dibujo {...props} />;
}

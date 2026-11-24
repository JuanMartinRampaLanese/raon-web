"use client";

// CAPA DE PRESENTACIÓN — el único componente con JavaScript en el navegador.

import { useRef } from "react";

type Props = {
  links: readonly { href: string; texto: string }[];
  accion: { href: string; texto: string; externo: boolean };
};

// Menú a pantalla completa para el celular. Usa el popover nativo del navegador;
// el único JavaScript es cerrarlo cuando se toca un link.
export function MenuCelular({ links, accion }: Props) {
  const panel = useRef<HTMLDivElement>(null);
  const cerrar = () => panel.current?.hidePopover();

  return (
    <>
      <button type="button" className="boton-menu" popoverTarget="menu-celular" aria-label="Abrir menú">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      </button>
      <div id="menu-celular" popover="auto" ref={panel} className="menu-celular">
        <div className="menu-celular-cabecera">
          <span className="menu-celular-titulo">Menú</span>
          <button type="button" className="boton-menu" popoverTarget="menu-celular" popoverTargetAction="hide" aria-label="Cerrar menú">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>
        <nav aria-label="Menú del celular" className="menu-celular-links">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={cerrar}>{l.texto}</a>
          ))}
        </nav>
        <a
          href={accion.href}
          onClick={cerrar}
          className="boton boton-primario boton-ancho"
          {...(accion.externo ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {accion.texto}
        </a>
      </div>
    </>
  );
}

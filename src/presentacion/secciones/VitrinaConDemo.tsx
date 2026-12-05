// CAPA DE PRESENTACIÓN — vitrina compartida de productos de RAON.

import { textosDeVitrina, type ProductoListo } from "@/aplicacion/paginas";
import { atributosExternos, ConDestacado } from "@/presentacion/componentes/Enlaces";
import { IconoPorNombre } from "@/presentacion/componentes/Iconos";
import { ListaCheck } from "@/presentacion/secciones/Comunes";

export function VitrinaConDemo({ productos }: { productos: readonly ProductoListo[] }) {
  return (
    <ul className="productos-demo">
      {productos.map((producto) => (
        <li key={producto.slug} className="producto-card">
          <span className="producto-icono" aria-hidden="true">
            <IconoPorNombre nombre={producto.icono} tam={26} trazo={1.8} color="var(--acero-claro)" />
          </span>
          <h3>{producto.nombre}</h3>
          <p className="producto-resumen">{producto.resumen}</p>
          {producto.paraQuien && <p className="producto-destino"><strong>{textosDeVitrina.destinatario}</strong> {producto.paraQuien}</p>}
          <ListaCheck items={producto.puntos} className="producto-puntos" />
          {producto.nota && <p className="producto-nota"><ConDestacado valor={producto.nota} /></p>}
          <div className="producto-acciones">
            {producto.demo && (
              <a
                href={producto.demo.href}
                {...atributosExternos(producto.demo)}
                className="boton boton-secundario"
                aria-label={`${producto.demo.texto}: ${producto.nombre} (${textosDeVitrina.apertura})`}
              >
                {producto.demo.texto}
              </a>
            )}
            <a href={producto.contacto.href} {...atributosExternos(producto.contacto)} className="enlace-producto">
              {producto.boton}
            </a>
          </div>
        </li>
      ))}
    </ul>
  );
}

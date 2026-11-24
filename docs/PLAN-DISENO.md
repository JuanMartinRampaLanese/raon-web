# Plan de diseño — raon.uy (v4, 18/11/2026)

**Tipo:** Software (cobranza automática que RAON instala y opera para pymes), con la marca como protagonista del hero.
**Qué y a quién:** recordatorios de cobro por WhatsApp y mail, conciliación bancaria y ciberseguridad para estudios contables, administradoras de edificios e inmobiliarias de Uruguay.
**Acción principal (una por página):** portada «Pedir una charla de 15 min», automatización «Pedir prueba de 24 h», ciberseguridad «Pedir revisión gratis». Misma redacción en menú, hero, cierre y barra del celular de cada página.
**Material real:** el emblema Seraphos (alas de plata, anillo de cobre, fondo negro) usado tal cual, wordmark RAON, contacto@raon.uy, WhatsApp (pendiente), textos de las plantillas del producto. Sin fotos, precios ni testimonios todavía.

## Sistema visual

**Paleta = el logo.** Todo sale del emblema: el fondo negro, la plata de las alas y el cobre del anillo. El cobre es el único acento y marca la acción.

| Token | Hex | Rol |
|---|---|---|
| noche | `#05080D` | Fondo (el mismo del emblema) |
| grafito | `#0D121B` | Superficie alternada entre secciones |
| grafito-2 | `#151B26` | Superficies elevadas: teléfono, panel, tarjetas |
| borde | `#232B38` / `#343E4E` | Separadores y bordes de controles |
| plata | `#E8ECF1` | Texto principal (16,9:1) |
| acero | `#A3AEBD` | Texto secundario (8,9:1) |
| acero-tenue | `#7E8A9B` | Texto terciario (5,7:1) |
| cobre | `#C9965B` | Acción principal (texto noche encima, 7,6:1), checks y números de pasos |
| verde | `#3BC68D` | Estado «Pagó» |
| rojo | `#F07070` | Estado «Vencido» / «Llamar» |

El aviso usa el cobre. Los estados del producto se muestran con fondo tenue y texto claro del mismo color.

**Tipografía:** Mona Sans. Títulos expandidos (112 %) y pesados; texto a 17 px. El wordmark RAON va en plata con degradado metálico y espaciado 0,3 em, como en el logo.

**Concepto de layout:** el hero es la marca (emblema grande + RAON + categoría), centrado. Desde la segunda pantalla manda el producto: texto a la izquierda, interfaz real a la derecha. Secciones alternan noche y grafito; seguridad y cierre llevan una luz de cobre muy tenue.

```
┌──────────── cabecera: emblema RAON · menú · [Pedir prueba de 24 h] ────────────┐
│                               (emblema grande)                                 │
│                                R  A  O  N                                      │
│              Automatización y ciberseguridad para pymes en Uruguay             │
│                       subtítulo  ·  [Pedir prueba]  [Ver cómo funciona]        │
│                   ✓ Prueba de 24 h sin costo   ✓ Revisión de seguridad gratis   │
└────────────────────────────────────────────────────────────────────────────────┘
┌─ Cobranza automática por WhatsApp y mail ────────┬──── teléfono con el chat ────┐
```

**Principios**
1. La marca abre la página; el producto la sostiene.
2. Un solo acento (cobre); el color de estado solo aparece dentro del producto.
3. La audacia está en un solo lugar: el emblema con su destello metálico.

## Pantallas

Una portada de marca y una landing por área (`src/config/areas.ts`).

**`/` portada**

| id | Idea | Imagen | Alto | Momento |
|---|---|---|---|---|
| inicio | La marca + las dos ofertas | Emblema grande y wordmark | 1 | Entra una vez y un destello cruza las alas 3 veces |
| areas | Una tarjeta por área con su oferta | Íconos de línea | 1 | — |
| contacto | Charla de 15 min + firma de JuanMa | Emblema | 1 | — |

**`/automatizacion`**

| id | Idea | Imagen | Alto | Momento |
|---|---|---|---|---|
| inicio | Cobranza automática + prueba de 24 h | Chat del deudor | 1 | Los mensajes llegan en orden al cargar |
| como-funciona | La secuencia −3 → 30 días | Línea de tiempo | 1 | La línea se llena al bajar |
| incluye | Qué incluye | Panel de deudas (ejemplo) | 1 | — |
| empezar | 3 pasos + rubros | Pasos numerados | 1 | — |
| servicios | Otras automatizaciones | Íconos de línea | 1 | — |
| preguntas | Preguntas frecuentes | — | 1 | — |
| contacto | Frase de marca + prueba | Emblema | 1 | — |

**`/ciberseguridad`**

| id | Idea | Imagen | Alto | Momento |
|---|---|---|---|---|
| inicio | Revisión gratis para 10 negocios | Informe de revisión (ejemplo) | 1 | Los hallazgos aparecen en orden al cargar |
| revision | Las 6 áreas que revisamos | Íconos de línea | 1 | — |
| vigilancia | Vigilancia mensual | Avisos por WhatsApp (ejemplo) | 1 | Los avisos llegan al bajar |
| empezar | Cómo trabajamos + cómo cuidamos tu información | Pasos numerados | 1 | — |
| preguntas | Preguntas frecuentes | — | 1 | — |
| contacto | Frase de marca + revisión gratis | Emblema | 1 | — |

**A confirmar con JuanMa (compromisos escritos en `/ciberseguridad`):** «Nunca te pedimos contraseñas por mail ni por WhatsApp», «Pedimos solo los accesos que hacen falta, y los cerrás al terminar», «No guardamos contraseñas de tu empresa», «Te avisamos en el momento si aparece algo urgente» y que la vigilancia cubre Google Workspace y Microsoft 365.

## Pasada 2 (qué cambió y por qué)

- La paleta clara con cobalto y amarillo no tenía nada que ver con el logo → la paleta sale del emblema (negro, plata, cobre).
- El fondo casi negro con un acento único es un default de IA → se evita con un negro azulado decidido (el del logo), plata en lugar de blanco puro y un cobre apagado en lugar de un neón.
- El hero mostraba el producto y la marca no aparecía → el hero es la marca; el chat pasó a su propia sección.
- La mascota robot → reemplazada por el emblema en cabecera, cierre, pie, 404, favicon e imagen para redes.
- Sin movimiento visible → el emblema aparece con un fundido y un destello metálico recorre las alas (3 veces y se detiene).
- Todo en una sola landing mezclaba dos públicos → una landing por área, con su propia acción principal; la portada solo presenta la marca y reparte.

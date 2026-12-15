# Plan de diseño — raon.uy (v4, 18/11/2026)

**Tipo:** Software (cobranza automática que RAON instala y opera para pymes), con la marca como protagonista del hero.
**Qué y a quién:** recordatorios de cobro por WhatsApp y mail, conciliación bancaria y ciberseguridad para estudios contables, administradoras de edificios e inmobiliarias de Uruguay.
**Acción principal:** «Pedir una charla de 15 min» en toda la web. Misma redacción en menú, hero, cierre y barra del celular.
**Material real:** el emblema Seraphos (alas de plata, anillo de cobre, fondo negro) usado tal cual, wordmark RAON, retrato de Juan Martín Rampa, contacto@raon.uy, WhatsApp y textos de las plantillas del producto.

## Sistema visual

**Paleta = el logo.** Todo sale del emblema: el fondo negro, la plata de las alas y el cobre del anillo. El cobre es el único acento y marca la acción.

| Token | Hex | Rol |
|---|---|---|
| noche | `#05080D` | Fondo (el mismo del emblema) |
| grafito | `#0D121B` | Superficie alternada entre secciones |
| grafito-2 | `#151B26` | Superficies elevadas: panel, tarjetas |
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
┌─────────── cabecera: emblema RAON · menú · [Pedir una charla de 15 min] ───────┐
│                                  (emblema)                                     │
│                                R  A  O  N                                      │
│              Automatización y ciberseguridad para pymes en Uruguay             │
│                       subtítulo  ·  [Pedir charla]  [Ver las demos]            │
│                        [ Tu dominio o mail ]  [ Revisar mi dominio ]          │
│            ✓ Prueba de 24 h sin costo   ✓ Herramientas de seguridad gratis      │
└────────────────────────────────────────────────────────────────────────────────┘
┌─ Productos con demo: cobranza y conciliación, dos cards por fila ──────────────┐
```

**Principios**
1. La marca abre la página; el producto la sostiene.
2. Un solo acento (cobre); el color de estado solo aparece dentro del producto.
3. La audacia está en un solo lugar: el emblema con su destello metálico.

## Pantallas

Una portada de marca y una landing por área (`src/datos/areas.ts`). Desde 1024 px solo el hero mide como mínimo una pantalla debajo de la cabecera. «Contenido» en las tablas indica la altura natural de la sección más su padding. A 1440 px, el espacio vacío extra no supera 120 px arriba ni abajo del contenido.

**`/` portada**

| id | Idea | Imagen | Alto | Momento |
|---|---|---|---|---|
| inicio | La marca, formulario de chequeo y ofertas | Emblema y wordmark de menor tamaño | 1 | Entra una vez y un destello cruza las alas 3 veces |
| areas | Una tarjeta por área con su dato destacado | Íconos de línea | Contenido | — |
| quien | Quién está detrás | Retrato y perfil con enlaces | Contenido | — |
| contacto | Charla de 15 min + canales de contacto | Emblema | Contenido | — |

**`/automatizacion`**

| id | Idea | Imagen | Alto | Momento |
|---|---|---|---|---|
| inicio | La categoría + charla de 15 min | Texto en una columna | 1 | El texto entra al cargar |
| productos | Productos que se pueden probar | Cards con enlace a cada demo | Contenido | — |
| otras | Otras automatizaciones | Cards simples con íconos de línea | Contenido | — |
| trabajamos | 3 pasos para empezar | Pasos numerados | Contenido | — |
| quien | Quién está detrás | Retrato y perfil con enlaces | Contenido | — |
| preguntas | Preguntas frecuentes | — | Contenido | — |
| contacto | Frase de marca + charla | Emblema | Contenido | — |

**`/ciberseguridad`**

| id | Idea | Imagen | Alto | Momento |
|---|---|---|---|---|
| inicio | Revisión de seguridad, charla de 15 min y herramientas gratis | Informe de revisión (ejemplo) | 1 | Los hallazgos aparecen en orden al cargar |
| revision | Las 6 áreas que revisamos | Íconos de línea | Contenido | — |
| herramientas | Chequeo de dominio y correo y analizador de phishing gratis, más una demo de vigilancia | Tres cards compartidas con automatización, sobre fondo noche | Contenido | — |
| empezar | Cómo trabajamos desde la charla inicial y cómo cuidamos tu información | Pasos numerados | Contenido | — |
| quien | Quién está detrás | Retrato y perfil con enlaces | Contenido | — |
| preguntas | Preguntas frecuentes | — | Contenido | — |
| contacto | Frase de marca y charla de 15 min sin compromiso | Emblema | Contenido | — |

La vitrina muestra las tres cards en una fila desde 1100 px y en una columna por debajo. Los botones abren cada herramienta en otra pestaña. El informe del hero conserva su animación de entrada.

El chequeo va entre los botones del hero de portada y las ofertas. Usa un panel grafito-2 de 18 px de radio. El campo y el botón secundario van en una fila en compu y se apilan en celular. El panel entra entero a 1440 × 900 px y envía el formulario por GET al chequeo en otra pestaña. La CSP admite `https://chequeo.raon.uy` solo en `form-action`.

El perfil usa un panel con foto redonda de 160 px a la izquierda y texto a la derecha. En celular se apilan. Si dos secciones tienen el mismo fondo, un borde superior las separa.

**A confirmar con JuanMa (compromisos escritos en `/ciberseguridad`):** «Nunca te pedimos contraseñas por mail ni por WhatsApp», «Pedimos solo los accesos que hacen falta, y los cerrás al terminar», «No guardamos contraseñas de tu empresa» y «Te avisamos en el momento si aparece algo urgente».

## Pasada 2 (qué cambió y por qué)

- La paleta clara con cobalto y amarillo no tenía nada que ver con el logo → la paleta sale del emblema (negro, plata, cobre).
- El fondo casi negro con un acento único es un default de IA → se evita con un negro azulado decidido (el del logo), plata en lugar de blanco puro y un cobre apagado en lugar de un neón.
- El hero mostraba el producto y la marca no aparecía → el hero es la marca; el chat pasó a su propia sección.
- La mascota robot → reemplazada por el emblema en cabecera, cierre, pie, 404, favicon e imagen para redes.
- Sin movimiento visible → el emblema aparece con un fundido y un destello metálico recorre las alas (3 veces y se detiene).
- Todo en una sola landing mezclaba dos públicos → una landing por área, con su propia acción principal; la portada solo presenta la marca y reparte.

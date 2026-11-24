// Verifica que el código respete la arquitectura en capas y las reglas de seguridad.
// Corre con `npm run capas` y en el CI: si algo no cumple, el build se frena.
// Sin dependencias: solo Node, para que cualquiera pueda leerlo y confiar en lo que hace.

import { readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const raiz = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const src = join(raiz, "src");

// Qué puede importar cada capa. Una capa siempre puede importar archivos de sí misma.
//   dominio ← datos ← aplicacion ← presentacion ← app
//   seguridad (transversal) ← proxy
const REGLAS = {
  dominio: { capas: [], paquetes: [] },
  datos: { capas: ["dominio"], paquetes: [] },
  aplicacion: { capas: ["dominio", "datos"], paquetes: [] },
  presentacion: { capas: ["dominio", "aplicacion"], paquetes: ["react"] },
  app: { capas: ["dominio", "aplicacion", "presentacion"], paquetes: ["react", "next", "@fontsource-variable/mona-sans"] },
  seguridad: { capas: [], paquetes: [] },
  proxy: { capas: ["seguridad"], paquetes: ["next"] },
};

// Capas de TypeScript puro: se pueden probar con Node sin compilar.
// Por eso importan con rutas relativas y extensión .ts (Node no entiende el alias "@/").
const TYPESCRIPT_PURO = new Set(["dominio", "datos", "aplicacion", "seguridad"]);

// Únicos archivos que pueden mandar JavaScript al navegador.
const CLIENTE_PERMITIDO = new Set(["presentacion/componentes/MenuCelular.tsx"]);

// Único archivo que puede escribir HTML sin escapar (los datos estructurados para buscadores).
const HTML_CRUDO_PERMITIDO = new Set(["app/layout.tsx"]);

const errores = [];
const error = (archivo, linea, mensaje) => errores.push(`  ${archivo}:${linea}  ${mensaje}`);

function archivos(carpeta) {
  return readdirSync(carpeta).flatMap((nombre) => {
    const ruta = join(carpeta, nombre);
    if (statSync(ruta).isDirectory()) return archivos(ruta);
    return /\.(ts|tsx)$/.test(nombre) ? [ruta] : [];
  });
}

const aPosix = (ruta) => ruta.split(sep).join("/");

function capaDe(rutaAbsoluta) {
  const rel = aPosix(relative(src, rutaAbsoluta));
  if (rel.startsWith("..")) return null;
  if (rel === "proxy.ts") return "proxy";
  const primera = rel.split("/")[0];
  return primera in REGLAS ? primera : null;
}

/** Saca los comentarios para no confundir un texto con un import. Respeta "https://". */
function sinComentarios(codigo) {
  return codigo
    .replace(/\/\*[\s\S]*?\*\//g, (c) => c.replace(/[^\n]/g, " "))
    .replace(/(^|[^:"'`\\])\/\/.*$/gm, "$1");
}

const lineaDe = (codigo, indice) => codigo.slice(0, indice).split("\n").length;

const PATRONES_IMPORT = [
  /\b(?:import|export)\s[^"'`;]*?\bfrom\s*["']([^"']+)["']/g,
  /\bimport\s*["']([^"']+)["']/g,
  /\bimport\s*\(\s*["']([^"']+)["']\s*\)/g,
  /\brequire\s*\(\s*["']([^"']+)["']\s*\)/g,
];

function nombreDePaquete(especificador) {
  const partes = especificador.split("/");
  return especificador.startsWith("@") ? partes.slice(0, 2).join("/") : partes[0];
}

const todos = archivos(src);

for (const ruta of todos) {
  const rel = aPosix(relative(src, ruta));
  const capa = capaDe(ruta);
  const original = readFileSync(ruta, "utf8");
  const codigo = sinComentarios(original);

  if (!capa) {
    error(rel, 1, `está fuera de las capas. Movelo a una de: ${Object.keys(REGLAS).join(", ")}.`);
    continue;
  }
  const regla = REGLAS[capa];

  for (const patron of PATRONES_IMPORT) {
    for (const coincidencia of codigo.matchAll(patron)) {
      const especificador = coincidencia[1];
      const linea = lineaDe(codigo, coincidencia.index);
      const esLocal = especificador.startsWith(".") || especificador.startsWith("@/");

      if (!esLocal) {
        const paquete = nombreDePaquete(especificador);
        if (!regla.paquetes.includes(paquete)) {
          error(rel, linea, `la capa "${capa}" no puede usar el paquete "${paquete}".`);
        }
        continue;
      }

      if (TYPESCRIPT_PURO.has(capa)) {
        if (especificador.startsWith("@/")) {
          error(rel, linea, `en la capa "${capa}" se importa con ruta relativa y .ts ("../dominio/x.ts"), no con "@/".`);
        } else if (!especificador.endsWith(".ts")) {
          error(rel, linea, `en la capa "${capa}" el import lleva la extensión .ts: "${especificador}.ts".`);
        }
      }

      const destino = especificador.startsWith("@/")
        ? join(src, especificador.slice(2))
        : resolve(dirname(ruta), especificador);
      const capaDestino = capaDe(destino);

      if (!capaDestino) {
        error(rel, linea, `importa "${especificador}", que está fuera de las capas.`);
      } else if (capaDestino !== capa && !regla.capas.includes(capaDestino)) {
        const permitidas = regla.capas.length ? regla.capas.join(", ") : "ninguna otra capa";
        error(rel, linea, `la capa "${capa}" no puede importar de "${capaDestino}" (puede usar: ${permitidas}).`);
      }
    }
  }

  // Seguridad: JavaScript en el navegador solo donde está permitido.
  if (/^\s*["']use client["']/m.test(codigo) && !CLIENTE_PERMITIDO.has(rel)) {
    error(rel, 1, `"use client" no está permitido acá. Si de verdad hace falta, sumalo a CLIENTE_PERMITIDO y explicalo en docs/ARQUITECTURA.md.`);
  }

  // Seguridad: HTML sin escapar solo en el layout.
  for (const c of codigo.matchAll(/dangerouslySetInnerHTML/g)) {
    if (!HTML_CRUDO_PERMITIDO.has(rel)) error(rel, lineaDe(codigo, c.index), "dangerouslySetInnerHTML no está permitido: abre la puerta a inyectar código.");
  }

  // Seguridad: nada de ejecutar texto como código.
  for (const c of codigo.matchAll(/\beval\s*\(|\bnew\s+Function\s*\(/g)) {
    error(rel, lineaDe(codigo, c.index), "eval / new Function no están permitidos.");
  }

  // CSP estricta: los estilos en línea quedan bloqueados en el navegador. Usá una clase.
  for (const c of codigo.matchAll(/\bstyle=\{/g)) {
    error(rel, lineaDe(codigo, c.index), "estilo en línea (style={…}): la CSP lo bloquea. Usá una clase de globales.css.");
  }
}

if (errores.length) {
  console.error(`\n✗ Hay ${errores.length} problema(s) de arquitectura o seguridad:\n`);
  console.error(errores.join("\n"));
  console.error("\nLas reglas están en docs/ARQUITECTURA.md.\n");
  process.exit(1);
}

console.log(`✓ Capas y reglas de seguridad en orden (${todos.length} archivos revisados).`);

// CAPA DE PRESENTACIÓN — emblema de RAON (alas con espada y anillo), tal cual el original.
// Con `brillo`, un destello metálico cruza las alas al cargar la página.
// El tamaño va por clase (.emblema-34, .emblema-280…) y no como estilo en línea: la CSP estricta no los permite.

export type TamEmblema = 28 | 30 | 34 | 120 | 260 | 280;

type Props = {
  tam: TamEmblema;
  brillo?: boolean;
  className?: string;
  prioridad?: boolean;
};

export function Emblema({ tam, brillo = false, className, prioridad = false }: Props) {
  const src = tam <= 96 ? "/marca/emblema-96.webp" : "/marca/emblema.webp";
  const clases = ["emblema", `emblema-${tam}`, brillo && "emblema-con-brillo", className].filter(Boolean).join(" ");
  return (
    <span className={clases}>
      <img
        src={src}
        width={tam}
        height={tam}
        alt=""
        decoding="async"
        {...(prioridad ? { fetchPriority: "high" as const } : { loading: "lazy" as const })}
      />
      {brillo && <span className="emblema-destello" aria-hidden="true"><span /></span>}
    </span>
  );
}


import clsx from "clsx";

export type VarianteBoton =
  | "primario"
  | "secundario"
  | "peligro"
  | "fantasma";

const clasesVariante: Record<VarianteBoton, string> = {
  primario:
    "border border-pulse-lime bg-pulse-lime text-pulse-bg hover:bg-[#c5e847] hover:border-[#c5e847] active:scale-[0.98]",

  secundario:
    "border border-[#484848] bg-transparent text-pulse-text hover:border-pulse-lime hover:bg-pulse-elevated active:scale-[0.98]",

  peligro:
    "border border-red-700 bg-red-600 text-white hover:bg-red-700",

  fantasma:
    "border border-transparent bg-transparent text-pulse-text hover:bg-pulse-elevated hover:text-pulse-lime",
};

export function estilosBoton(
  variante: VarianteBoton,
  cargando = false,
): string {
  return clsx(
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pulse-lime disabled:cursor-not-allowed disabled:opacity-50",
    cargando
      ? "border border-pulse-border bg-pulse-elevated text-pulse-muted"
      : clasesVariante[variante],
  );
}

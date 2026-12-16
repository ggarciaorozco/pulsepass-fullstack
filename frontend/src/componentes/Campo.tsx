
import { useId } from "react";
import type { ComponentProps } from "react";
import clsx from "clsx";

interface CampoProps extends ComponentProps<"input"> {
  etiqueta: string;
  error?: string;
  ayuda?: string;
}

export function Campo({
  etiqueta,
  error,
  ayuda,
  className,
  id,
  ...resto
}: CampoProps) {
  const idAuto = useId();
  const idCampo = id ?? idAuto;
  const idMensaje = `${idCampo}-mensaje`;

  return (
    <div className={className}>

      <label
        htmlFor={idCampo}
        className="mb-2 block text-sm font-medium text-pulse-text"
      >
        {etiqueta}
      </label>

      <input
        {...resto}
        id={idCampo}
        aria-invalid={error ? true : undefined}
        aria-describedby={
          error || ayuda ? idMensaje : undefined
        }
        className={clsx(
          "min-h-12 w-full rounded-xl border bg-pulse-bg px-4 py-3 text-sm text-pulse-text",
          "placeholder:text-pulse-muted/60",
          "transition-colors",
          "focus:border-pulse-lime focus:outline-none",
          "disabled:cursor-not-allowed disabled:opacity-50",
          error
            ? "border-red-500"
            : "border-pulse-border hover:border-pulse-muted",
        )}
      />

      {error ? (
        <p
          id={idMensaje}
          role="alert"
          className="mt-2 text-xs text-red-400"
        >
          {error}
        </p>
      ) : ayuda ? (
        <p
          id={idMensaje}
          className="mt-2 text-xs leading-relaxed text-pulse-muted"
        >
          {ayuda}
        </p>
      ) : null}

    </div>
  );
}

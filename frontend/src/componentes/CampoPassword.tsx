
import { useId, useState } from "react";
import type { ComponentProps } from "react";
import clsx from "clsx";

interface CampoPasswordProps
  extends ComponentProps<"input"> {
  etiqueta: string;
  error?: string;
  ayuda?: string;
}

export function CampoPassword({
  etiqueta,
  error,
  ayuda,
  id,
  className,
  ...resto
}: CampoPasswordProps) {
  const [visible, setVisible] = useState(false);

  const idAuto = useId();
  const idCampo = id ?? idAuto;
  const idMensaje = `${idCampo}-mensaje`;

  return (
    <div className={className}>

      <label
        htmlFor={idCampo}
        className="mb-2 block text-sm font-medium"
      >
        {etiqueta}
      </label>

      <div className="relative">

        <input
          {...resto}
          id={idCampo}
          type={visible ? "text" : "password"}
          aria-invalid={error ? true : undefined}
          aria-describedby={
            error || ayuda ? idMensaje : undefined
          }
          className={clsx(
            "min-h-12 w-full rounded-xl border bg-pulse-bg py-3 pl-4 pr-14 text-sm text-pulse-text",
            "placeholder:text-pulse-muted/60",
            "focus:border-pulse-lime focus:outline-none",
            error
              ? "border-red-500"
              : "border-pulse-border",
          )}
        />

        <button
          type="button"
          aria-label={
            visible
              ? "Ocultar contraseña"
              : "Mostrar contraseña"
          }
          aria-controls={idCampo}
          onClick={() => setVisible((v) => !v)}
          className="absolute inset-y-0 right-0 grid w-12 place-items-center text-pulse-muted hover:text-pulse-lime"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-5"
            aria-hidden="true"
          >
            <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
            <circle cx="12" cy="12" r="3" />

            {visible && (
              <path d="M3 3 21 21" />
            )}
          </svg>
        </button>

      </div>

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
          className="mt-2 text-xs text-pulse-muted"
        >
          {ayuda}
        </p>
      ) : null}

    </div>
  );
}

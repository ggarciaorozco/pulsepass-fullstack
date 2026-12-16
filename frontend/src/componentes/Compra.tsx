
import { useState } from "react";

import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import {
  useNavigate,
  useLocation,
} from "react-router";

import { comprar, Tipo } from "../api/operaciones";
import type { Evento } from "../api/tipos";

import { useAuth } from "../funcionalidades/auth/hooks";
import { RUTAS } from "../lib/rutas";
import { esEventoProximo } from "../lib/formato";

import { Boton } from "./Boton";
import { Modal } from "./Modal";

import {
  IconoTicket,
  IconoFlechaDerecha,
} from "./iconos";

type TipoEntrada = (typeof Tipo.options)[number];

const entradas: Record<
  TipoEntrada,
  { nombre: string; descripcion: string }
> = {
  GENERAL: {
    nombre: "General",
    descripcion: "Acceso general al evento.",
  },
  VIP: {
    nombre: "VIP",
    descripcion: "Modalidad de entrada VIP.",
  },
  BACKSTAGE: {
    nombre: "Backstage",
    descripcion: "Modalidad de entrada backstage.",
  },
  STUDENT: {
    nombre: "Estudiante",
    descripcion: "Modalidad de entrada estudiantil.",
  },
};

export function Compra({
  evento,
}: {
  evento: Evento;
}) {
  const { sesion, tieneRol } = useAuth();

  const nav = useNavigate();
  const loc = useLocation();
  const qc = useQueryClient();

  const [open, setOpen] = useState(false);

  const [tipo, setTipo] =
    useState<TipoEntrada>("GENERAL");

  const disponible =
    evento.status === "PUBLISHED" &&
    esEventoProximo(evento.eventDate);

  const m = useMutation({
    mutationFn: () => {
      if (
        sesion.estado !== "autenticado" ||
        !tieneRol("USER")
      ) {
        throw new Error(
          "Debes iniciar sesión como usuario.",
        );
      }

      if (
        evento.status !== "PUBLISHED" ||
        !esEventoProximo(evento.eventDate)
      ) {
        throw new Error(
          "Este evento ya no admite compras.",
        );
      }

      return comprar(
        sesion.usuario.email,
        evento.eventCode,
        tipo,
      );
    },

    onSuccess: (t) => {
      void qc.invalidateQueries({
        queryKey: ["tickets"],
      });

      void qc.invalidateQueries({
        queryKey: ["evento"],
      });

      void qc.invalidateQueries({
        queryKey: ["eventos"],
      });

      setOpen(false);

      nav(RUTAS.confirmacion(t.ticketCode));
    },
  });

  function abrirCompra() {
    if (!disponible) return;

    if (sesion.estado === "anonimo") {
      nav(RUTAS.login, {
        state: {
          desde: loc.pathname,
        },
      });

      return;
    }

    if (!tieneRol("USER")) return;

    m.reset();
    setOpen(true);
  }

  function cerrarCompra() {
    if (m.isPending) return;

    setOpen(false);
    m.reset();
  }

  return (
    <div className="space-y-3">

      {(sesion.estado === "anonimo" ||
        tieneRol("USER")) && (
        <button
          type="button"
          disabled={!disponible}
          onClick={abrirCompra}
          className="flex min-h-14 w-full items-center justify-center gap-3 rounded-xl bg-pulse-lime px-5 font-bold text-pulse-bg transition-colors hover:bg-[#c5e847] disabled:cursor-not-allowed disabled:opacity-40"
        >
          {sesion.estado === "anonimo"
            ? "Inicia sesión para comprar"
            : "Comprar entrada"}

          <IconoFlechaDerecha className="size-5" />
        </button>
      )}

      {sesion.estado === "autenticado" &&
        !tieneRol("USER") && (
          <p className="rounded-lg bg-pulse-elevated p-4 text-sm text-pulse-muted">
            Las compras están disponibles para
            cuentas de usuario.
          </p>
        )}

      <Modal
        abierto={open}
        titulo="Selecciona tu entrada"
        onCerrar={cerrarCompra}
      >

        <p className="mb-6 text-sm text-pulse-muted">
          {evento.name}
        </p>

        <fieldset
          disabled={m.isPending}
          className="space-y-3"
        >
          <legend className="sr-only">
            Tipo de entrada
          </legend>

          {Tipo.options.map((valor) => {
            const seleccionada = tipo === valor;

            return (
              <label
                key={valor}
                className={`flex cursor-pointer items-center gap-4 rounded-xl border p-4 transition-colors ${
                  seleccionada
                    ? "border-pulse-lime bg-pulse-lime/5"
                    : "border-pulse-border bg-pulse-surface hover:border-pulse-muted"
                }`}
              >
                <input
                  type="radio"
                  name="tipo-entrada"
                  value={valor}
                  checked={seleccionada}
                  onChange={() => {
                    setTipo(valor);
                    m.reset();
                  }}
                  className="size-5 shrink-0 accent-[#d8fa55]"
                />

                <span className="min-w-0 flex-1">

                  <span className="block font-semibold">
                    {entradas[valor].nombre}
                  </span>

                  <span className="mt-1 block text-xs text-pulse-muted">
                    {entradas[valor].descripcion}
                  </span>

                </span>

                <IconoTicket
                  className={`size-5 shrink-0 ${
                    seleccionada
                      ? "text-pulse-lime"
                      : "text-pulse-muted"
                  }`}
                />
              </label>
            );
          })}
        </fieldset>

        <div className="mt-5 rounded-lg border border-pulse-border bg-pulse-elevated p-4">

          <p className="text-xs uppercase tracking-wide text-pulse-muted">
            Tu selección
          </p>

          <p className="mt-2 font-semibold">
            1 entrada · {entradas[tipo].nombre}
          </p>

          <p className="mt-2 text-xs text-pulse-muted">
            El sistema asignará el precio de acuerdo
            con el tipo de entrada seleccionado.
          </p>
        </div>

        {m.isError && (
          <p
            role="alert"
            className="mt-4 rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-400"
          >
            {m.error.message}
          </p>
        )}

        <div className="mt-6 grid gap-3">

          <Boton
            cargando={m.isPending}
            disabled={!disponible || m.isPending}
            onClick={() => m.mutate()}
          >
            Confirmar compra
          </Boton>

          <Boton
            variante="secundario"
            disabled={m.isPending}
            onClick={cerrarCompra}
          >
            Cancelar
          </Boton>

        </div>
      </Modal>
    </div>
  );
}

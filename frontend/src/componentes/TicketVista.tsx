
import { useState } from "react";

import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import { Link } from "react-router";
import { QRCodeSVG } from "qrcode.react";

import {
  cancelar,
  type Ticket,
} from "../api/operaciones";

import { RUTAS } from "../lib/rutas";

import {
  formatearFechaHora,
  formatearFechaCorta,
} from "../lib/formato";

import {
  ETIQUETA_TIPO_TICKET,
  ETIQUETA_ESTADO_TICKET,
  ESTILO_ESTADO_TICKET,
} from "../lib/tickets";

import { Boton } from "./Boton";
import { Modal } from "./Modal";
import { PrecioCOP } from "./PrecioCOP";

import {
  IconoPulso,
  IconoCalendario,
  IconoTicket,
  IconoFlechaDerecha,
} from "./iconos";

export function TicketVista({
  t,
  acciones = false,
  compacto = false,
}: {
  t: Ticket;
  acciones?: boolean;
  compacto?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const qc = useQueryClient();

  const m = useMutation({
    mutationFn: () => cancelar(t.ticketCode),

    onSuccess: () => {
      setOpen(false);

      void qc.invalidateQueries({
        queryKey: ["tickets"],
      });

      void qc.invalidateQueries({
        queryKey: ["ticket"],
      });
    },
  });

  function cerrarModal() {
    if (m.isPending) return;

    setOpen(false);
    m.reset();
  }

  return (
    <article className="pp-digital-ticket min-w-0 overflow-hidden rounded-2xl border border-pulse-border bg-pulse-surface">

      {/* CABECERA */}
      <div className="bg-pulse-lime p-6 text-pulse-bg">

        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">

          <div className="flex items-center gap-2">
            <IconoPulso className="size-6" />

            <span className="font-titulo text-xl font-bold">
              pulsepass.
            </span>
          </div>

          <span className="text-[10px] font-bold uppercase tracking-widest">
            Entrada digital
          </span>

        </div>

        <h2 className="font-titulo text-2xl font-bold leading-tight sm:text-3xl">
          {t.eventName}
        </h2>

        <div className="mt-4 flex items-center gap-2 text-sm">
          <IconoCalendario className="size-4 shrink-0" />

          {formatearFechaHora(t.eventDate)}
        </div>

      </div>

      {/* INFORMACIÓN */}
      <div className="p-6">

        <dl className="grid grid-cols-2 gap-x-4 gap-y-6">

          <div>
            <dt className="mb-2 text-xs text-pulse-muted">
              Tipo de entrada
            </dt>

            <dd className="font-semibold">
              {ETIQUETA_TIPO_TICKET[t.type]}
            </dd>
          </div>

          <div>
            <dt className="mb-2 text-xs text-pulse-muted">
              Estado
            </dt>

            <dd>
              <span
                className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                  ESTILO_ESTADO_TICKET[t.status]
                }`}
              >
                {ETIQUETA_ESTADO_TICKET[t.status]}
              </span>
            </dd>
          </div>

          <div>
            <dt className="mb-2 text-xs text-pulse-muted">
              Valor de la entrada
            </dt>

            <dd className="text-lg font-bold">
              <PrecioCOP valor={t.price} />
            </dd>
          </div>

          <div>
            <dt className="mb-2 text-xs text-pulse-muted">
              Fecha de compra
            </dt>

            <dd className="text-sm font-medium">
              {formatearFechaCorta(t.purchaseDate)}
            </dd>
          </div>

        </dl>

      </div>

      {/* SEPARADOR */}
      <div className="pp-ticket-perforation" />

      {/* CÓDIGO DEL TICKET */}
      <div className="flex flex-col items-center gap-4 p-6 text-center">

        {!compacto && t.status === "PAID" && (
          <>

            <div className="rounded-xl bg-white p-4">

              <QRCodeSVG
                value={t.ticketCode}
                size={160}
                level="M"
                marginSize={4}
                bgColor="#ffffff"
                fgColor="#000000"
                title="Código QR de la entrada"
              />

            </div>

            <p className="text-xs text-pulse-muted">
              Presenta este código al ingresar al evento.
            </p>

          </>
        )}

        {t.status !== "PAID" && (
          <div className="flex items-center gap-2 rounded-lg bg-pulse-elevated p-3 text-sm text-pulse-muted">

            <IconoTicket className="size-5" />

            Esta entrada no está habilitada
            para el ingreso.

          </div>
        )}

        <div>
          <p className="mb-2 text-xs uppercase tracking-widest text-pulse-muted">
            Código de entrada
          </p>

          <p className="break-all font-mono text-sm font-semibold tracking-wide">
            {t.ticketCode}
          </p>
        </div>

      </div>

      {/* ACCIONES */}
      {acciones && (
        <div className="pp-no-print grid gap-3 border-t border-pulse-border p-5">

          {compacto && (
            <Link
              to={RUTAS.ticket(t.ticketCode)}
              className="flex min-h-12 items-center justify-center gap-3 rounded-lg bg-pulse-lime px-4 font-semibold text-pulse-bg hover:bg-[#c5e847]"
            >
              Ver entrada

              <IconoFlechaDerecha className="size-4" />
            </Link>
          )}

          {!compacto && t.status === "PAID" && (
            <Boton
              onClick={() => window.print()}
            >
              Guardar entrada como PDF
            </Boton>
          )}

          {t.status === "PAID" && (
            <button
              type="button"
              onClick={() => {
                m.reset();
                setOpen(true);
              }}
              className="rounded-lg py-3 text-sm font-medium text-red-400 hover:bg-red-500/10"
            >
              Cancelar entrada
            </button>
          )}

        </div>
      )}

      {/* CONFIRMACIÓN DE CANCELACIÓN */}
      <Modal
        abierto={open}
        titulo="Cancelar entrada"
        onCerrar={cerrarModal}
      >

        <p className="text-sm leading-relaxed text-pulse-muted">
          ¿Confirmas la cancelación de tu entrada
          para {t.eventName}?
        </p>

        {m.isError && (
          <p
            role="alert"
            className="mt-4 rounded-lg bg-red-500/10 p-3 text-sm text-red-400"
          >
            {m.error.message}
          </p>
        )}

        <div className="mt-6 grid gap-3">

          <Boton
            cargando={m.isPending}
            disabled={m.isPending}
            variante="peligro"
            onClick={() => m.mutate()}
          >
            Confirmar cancelación
          </Boton>

          <Boton
            variante="secundario"
            disabled={m.isPending}
            onClick={cerrarModal}
          >
            Conservar entrada
          </Boton>

        </div>

      </Modal>

    </article>
  );
}


import { Link, useParams } from "react-router";
import { useQuery } from "@tanstack/react-query";

import { ticket } from "../api/operaciones";
import { TicketVista } from "../componentes/TicketVista";
import { Cargando } from "../componentes/Cargando";
import { EstadoError } from "../componentes/EstadoError";
import { RUTAS } from "../lib/rutas";

export default function ConfirmacionCompra() {
  const { ticketCode = "" } = useParams();

  const q = useQuery({
    queryKey: ["ticket", ticketCode],
    queryFn: () => ticket(ticketCode),
  });

  if (q.isPending) {
    return <Cargando mensaje="Preparando tu entrada..." />;
  }

  if (q.isError) {
    return (
      <EstadoError
        mensaje={q.error.message}
        onReintentar={() => q.refetch()}
      />
    );
  }

  const pagada = q.data.status === "PAID";

  return (
    <div className="mx-auto max-w-xl pb-12">

      <header className="pp-no-print mb-10 text-center">

        <div className="mx-auto mb-6 grid size-20 place-items-center rounded-full bg-pulse-lime/10 text-pulse-lime">

          {pagada ? (
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-10"
              aria-hidden="true"
            >
              <path d="m5 12 4 4L19 6" />
            </svg>
          ) : (
            <span className="text-3xl">i</span>
          )}

        </div>

        <p className="pp-kicker mb-3">
          Tu próxima experiencia
        </p>

        <h1 className="font-titulo text-3xl font-bold tracking-tight sm:text-4xl">
          {pagada
            ? "¡Tu entrada está lista!"
            : "Información de tu entrada"}
        </h1>

        <p className="mt-4 text-pulse-muted">
          {pagada
            ? "Prepárate para vivir una experiencia inolvidable."
            : "Consulta el estado actual de tu entrada."}
        </p>

      </header>

      <TicketVista t={q.data} />

      <div className="pp-no-print mt-6 grid gap-3">

        {pagada && (
          <button
            type="button"
            onClick={() => window.print()}
            className="min-h-12 rounded-lg bg-pulse-lime px-5 font-semibold text-pulse-bg hover:bg-[#c5e847]"
          >
            Guardar entrada como PDF
          </button>
        )}

        <Link
          to={RUTAS.ticket(q.data.ticketCode)}
          className="flex min-h-12 items-center justify-center rounded-lg border border-pulse-border font-semibold hover:border-pulse-lime"
        >
          Gestionar mi entrada
        </Link>

        <Link
          to={RUTAS.eventos}
          className="py-3 text-center text-sm font-medium text-pulse-muted hover:text-pulse-lime"
        >
          Explorar más eventos
        </Link>

      </div>

    </div>
  );
}

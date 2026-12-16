
import { Link, useParams } from "react-router";
import { useQuery } from "@tanstack/react-query";

import { ticket } from "../api/operaciones";
import { TicketVista } from "../componentes/TicketVista";
import { Cargando } from "../componentes/Cargando";
import { EstadoError } from "../componentes/EstadoError";

export default function DetalleTicket() {
  const { ticketCode = "" } = useParams();

  const q = useQuery({
    queryKey: ["ticket", ticketCode],
    queryFn: () => ticket(ticketCode),
  });

  if (q.isPending) {
    return <Cargando mensaje="Cargando entrada..." />;
  }

  if (q.isError) {
    return (
      <EstadoError
        mensaje={q.error.message}
        onReintentar={() => q.refetch()}
      />
    );
  }

  return (
    <div className="mx-auto max-w-xl pb-12">

      <header className="pp-no-print mb-8">

        <Link
          to="/mis-tickets"
          className="mb-6 inline-block text-sm font-medium text-pulse-muted hover:text-pulse-lime"
        >
          ← Volver a mis entradas
        </Link>

        <p className="pp-kicker mb-3">
          Tu experiencia
        </p>

        <h1 className="font-titulo text-3xl font-bold">
          Detalle de entrada
        </h1>

        <p className="mt-3 text-sm text-pulse-muted">
          Consulta, guarda y gestiona tu entrada digital.
        </p>

      </header>

      <TicketVista t={q.data} acciones />

    </div>
  );
}

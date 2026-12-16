
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router";

import {
  tickets,
  type Ticket,
} from "../api/operaciones";

import { useAuth } from "../funcionalidades/auth/hooks";

import { TicketVista } from "../componentes/TicketVista";
import { Cargando } from "../componentes/Cargando";
import { EstadoError } from "../componentes/EstadoError";
import { IconoTicket } from "../componentes/iconos";

import { RUTAS } from "../lib/rutas";

type Filtro = "" | Ticket["status"];

const filtros: {
  valor: Filtro;
  etiqueta: string;
}[] = [
  { valor: "", etiqueta: "Todas" },
  { valor: "PAID", etiqueta: "Pagadas" },
  { valor: "USED", etiqueta: "Utilizadas" },
  { valor: "CANCELLED", etiqueta: "Canceladas" },
  { valor: "RESERVED", etiqueta: "Reservadas" },
];

export default function MisTickets() {
  const { sesion } = useAuth();

  const email =
    sesion.estado === "autenticado"
      ? sesion.usuario.email
      : "";

  const q = useQuery({
    queryKey: ["tickets", email],
    queryFn: () => tickets(email),
    enabled: !!email,
  });

  const [filtro, setFiltro] =
    useState<Filtro>("");

  const lista = q.data ?? [];

  const visibles = lista
    .filter(
      (t) => !filtro || t.status === filtro,
    )
    .sort(
      (a, b) =>
        new Date(b.purchaseDate).getTime() -
        new Date(a.purchaseDate).getTime(),
    );

  const estadisticas = [
    {
      etiqueta: "Total de entradas",
      valor: lista.length,
    },
    {
      etiqueta: "Pagadas",
      valor: lista.filter(
        (t) => t.status === "PAID",
      ).length,
    },
    {
      etiqueta: "Utilizadas",
      valor: lista.filter(
        (t) => t.status === "USED",
      ).length,
    },
    {
      etiqueta: "Canceladas",
      valor: lista.filter(
        (t) => t.status === "CANCELLED",
      ).length,
    },
  ];

  return (
    <div className="pb-12">

      <header className="mb-10">

        <p className="pp-kicker mb-3">
          Tu espacio personal
        </p>

        <h1 className="font-titulo text-4xl font-bold tracking-tight sm:text-5xl">
          Mis entradas<span className="text-pulse-lime">.</span>
        </h1>

        <p className="mt-4 text-pulse-muted">
          Todas tus experiencias en un solo lugar.
        </p>

      </header>

      {q.isPending ? (
        <Cargando mensaje="Cargando tus entradas..." />
      ) : q.isError ? (
        <EstadoError
          mensaje={q.error.message}
          onReintentar={() => q.refetch()}
        />
      ) : (
        <>

          {/* ESTADÍSTICAS */}
          <section className="mb-10 grid grid-cols-2 gap-4 lg:grid-cols-4">

            {estadisticas.map((e) => (
              <div
                key={e.etiqueta}
                className="rounded-xl border border-pulse-border bg-pulse-surface p-5"
              >

                <IconoTicket className="mb-4 size-5 text-pulse-muted" />

                <p className="font-titulo text-3xl font-bold text-pulse-lime">
                  {e.valor}
                </p>

                <p className="mt-2 text-sm text-pulse-muted">
                  {e.etiqueta}
                </p>

              </div>
            ))}

          </section>

          {/* FILTROS */}
          <section className="mb-8">

            <h2 className="mb-5 font-titulo text-xl font-bold">
              Tu colección
            </h2>

            <div className="flex flex-wrap gap-2">

              {filtros.map((f) => (
                <button
                  type="button"
                  key={f.valor}
                  aria-pressed={filtro === f.valor}
                  onClick={() => setFiltro(f.valor)}
                  className={`rounded-full border px-5 py-2.5 text-sm font-medium transition-colors ${
                    filtro === f.valor
                      ? "border-pulse-lime bg-pulse-lime text-pulse-bg"
                      : "border-pulse-border text-pulse-muted hover:border-pulse-lime hover:text-pulse-lime"
                  }`}
                >
                  {f.etiqueta}
                </button>
              ))}

            </div>

          </section>

          {/* ENTRADAS */}
          {visibles.length === 0 ? (

            <section className="rounded-2xl border border-dashed border-pulse-border px-6 py-16 text-center">

              <IconoTicket className="mx-auto mb-6 size-12 text-pulse-muted" />

              <h2 className="font-titulo text-2xl font-bold">
                {filtro
                  ? "No tienes entradas en este estado"
                  : "Tu próxima experiencia te espera"}
              </h2>

              <p className="mb-6 mt-3 text-pulse-muted">
                {filtro
                  ? "Prueba seleccionando otro filtro."
                  : "Explora los eventos y consigue tu primera entrada."}
              </p>

              {filtro ? (
                <button
                  type="button"
                  onClick={() => setFiltro("")}
                  className="font-semibold text-pulse-lime hover:underline"
                >
                  Ver todas las entradas
                </button>
              ) : (
                <Link
                  to={RUTAS.eventos}
                  className="inline-flex rounded-lg bg-pulse-lime px-6 py-3 font-semibold text-pulse-bg"
                >
                  Explorar eventos
                </Link>
              )}

            </section>

          ) : (

            <div className="grid items-start gap-6 sm:grid-cols-2 xl:grid-cols-3">

              {visibles.map((t) => (
                <TicketVista
                  key={t.ticketCode}
                  t={t}
                  acciones
                  compacto
                />
              ))}

            </div>

          )}

        </>
      )}

    </div>
  );
}

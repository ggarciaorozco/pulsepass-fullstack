
import { useQuery } from "@tanstack/react-query";
import { Link, useParams } from "react-router";

import { ApiError } from "../api/cliente";
import { obtenerEvento } from "../api/catalogo";

import { CodigoEvento } from "../componentes/CodigoEvento";
import { Compra } from "../componentes/Compra";
import { Badge } from "../componentes/Badge";
import { Cargando } from "../componentes/Cargando";
import { EstadoError } from "../componentes/EstadoError";
import { TarjetaArtista } from "../componentes/TarjetaArtista";

import {
  IconoCalendario,
  IconoUbicacion,
  IconoUsuario,
  IconoTicket,
  IconoFlechaDiagonal,
} from "../componentes/iconos";

import {
  ETIQUETA_CATEGORIA,
  ETIQUETA_ESTADO,
  formatearFechaHora,
  esEventoProximo,
} from "../lib/formato";

import { imagenEvento } from "../lib/imagenes";
import { RUTAS } from "../lib/rutas";

export default function DetalleEvento() {
  const { eventCode = "" } = useParams();

  const {
    data: evento,
    isPending,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ["evento", eventCode],
    queryFn: () => obtenerEvento(eventCode),
  });

  const enlaceVolver = (
    <Link
      to={RUTAS.eventos}
      className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-pulse-muted transition-colors hover:text-pulse-lime"
    >
      ← Volver a eventos
    </Link>
  );

  if (isPending) {
    return <Cargando mensaje="Cargando evento..." />;
  }

  if (isError) {
    const noExiste =
      error instanceof ApiError &&
      error.status === 404;

    return (
      <div>
        {enlaceVolver}

        <EstadoError
          mensaje={
            noExiste
              ? "Este evento no existe o ya no está disponible."
              : "No pudimos cargar el evento."
          }
          onReintentar={
            noExiste ? undefined : () => refetch()
          }
        />
      </div>
    );
  }

  const transmision =
    evento.streamingUrl?.startsWith("https://")
      ? evento.streamingUrl
      : null;

  const esProximo = esEventoProximo(evento.eventDate);

  return (
    <div className="pb-12">
      {enlaceVolver}

      {/* PORTADA DEL EVENTO */}
      <section className="relative isolate flex min-h-[360px] items-end overflow-hidden rounded-2xl sm:min-h-[460px] sm:rounded-3xl">

        <img
          src={imagenEvento(evento.category)}
          alt=""
          className="absolute inset-0 -z-20 h-full w-full object-cover"
        />

        <div className="absolute inset-0 -z-10 bg-linear-to-t from-black via-black/50 to-black/10" />

        <div className="w-full p-6 sm:p-10 lg:p-12">

          <div className="mb-5 flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-pulse-lime px-4 py-2 text-xs font-bold uppercase tracking-wide text-pulse-bg">
              {ETIQUETA_CATEGORIA[evento.category]}
            </span>

            {!esProximo &&
            evento.status === "PUBLISHED" ? (
              <span className="rounded-full bg-black/70 px-3 py-2 text-xs text-white">
                Fecha pasada
              </span>
            ) : (
              <Badge tono={evento.status}>
                {ETIQUETA_ESTADO[evento.status]}
              </Badge>
            )}
          </div>

          <h1 className="max-w-4xl font-titulo text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-7xl">
            {evento.name}
          </h1>

          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-white/90">

            <span className="flex items-center gap-2">
              <IconoCalendario className="size-5 text-pulse-lime" />
              {formatearFechaHora(evento.eventDate)}
            </span>

            <span className="flex items-center gap-2">
              <IconoUbicacion className="size-5 text-pulse-lime" />
              {evento.sede.city}
            </span>

          </div>
        </div>
      </section>

      {/* CONTENIDO PRINCIPAL */}
      <div className="mt-10 grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_340px]">

        <div className="min-w-0 space-y-12">

          {/* DESCRIPCIÓN */}
          <section>
            <p className="pp-kicker mb-3">
              La experiencia
            </p>

            <h2 className="mb-5 font-titulo text-2xl font-bold sm:text-3xl">
              Sobre el evento
            </h2>

            <p className="whitespace-pre-line text-base leading-relaxed text-pulse-muted">
              {evento.description ||
                "Próximamente encontrarás más información sobre este evento."}
            </p>
          </section>

          {/* INFORMACIÓN */}
          <section className="border-t border-pulse-border pt-8">

            <h2 className="mb-6 font-titulo text-2xl font-bold">
              Todo lo que necesitas saber
            </h2>

            <dl className="grid gap-4 sm:grid-cols-2">

              <div className="rounded-xl border border-pulse-border bg-pulse-surface p-5">

                <IconoCalendario className="mb-4 size-6 text-pulse-lime" />

                <dt className="mb-2 text-sm text-pulse-muted">
                  Fecha y hora
                </dt>

                <dd className="font-semibold">
                  {formatearFechaHora(evento.eventDate)}
                </dd>
              </div>

              <div className="rounded-xl border border-pulse-border bg-pulse-surface p-5">

                <IconoUbicacion className="mb-4 size-6 text-pulse-lime" />

                <dt className="mb-2 text-sm text-pulse-muted">
                  Ubicación
                </dt>

                <dd>
                  <Link
                    to={RUTAS.sede(evento.sede.code)}
                    className="font-semibold hover:text-pulse-lime"
                  >
                    {evento.sede.name}
                  </Link>

                  <p className="mt-1 text-sm text-pulse-muted">
                    {evento.sede.city}
                  </p>

                  <p className="mt-1 text-sm text-pulse-muted">
                    {evento.sede.address}
                  </p>
                </dd>
              </div>

              <div className="rounded-xl border border-pulse-border bg-pulse-surface p-5">

                <IconoUsuario className="mb-4 size-6 text-pulse-lime" />

                <dt className="mb-2 text-sm text-pulse-muted">
                  Edad mínima
                </dt>

                <dd className="font-semibold">
                  {evento.minimumAge > 0
                    ? `${evento.minimumAge} años`
                    : "Todo público"}
                </dd>
              </div>

              <div className="rounded-xl border border-pulse-border bg-pulse-surface p-5">

                <IconoTicket className="mb-4 size-6 text-pulse-lime" />

                <dt className="mb-2 text-sm text-pulse-muted">
                  Identificación del evento
                </dt>

                <dd>
                  <CodigoEvento codigo={evento.eventCode} />
                </dd>
              </div>

            </dl>
          </section>

          {/* ARTISTAS */}
          {evento.artistas.length > 0 && (
            <section className="border-t border-pulse-border pt-8">

              <p className="pp-kicker mb-3">
                Talento en escena
              </p>

              <h2 className="mb-8 font-titulo text-2xl font-bold sm:text-3xl">
                Artistas del evento
              </h2>

              <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
                {evento.artistas.map((artista) => (
                  <TarjetaArtista
                    key={artista.id}
                    artista={artista}
                  />
                ))}
              </div>
            </section>
          )}

          {/* TRANSMISIÓN */}
          {transmision && (
            <section className="rounded-xl border border-pulse-border bg-pulse-surface p-6">

              <p className="pp-kicker mb-3">
                Experiencia digital
              </p>

              <h2 className="mb-3 font-titulo text-xl font-bold">
                Transmisión en línea
              </h2>

              <a
                href={transmision}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-semibold text-pulse-lime hover:underline"
              >
                Ver transmisión
                <IconoFlechaDiagonal className="size-4" />
              </a>
            </section>
          )}

        </div>

        {/* PANEL DE COMPRA */}
        <aside className="lg:sticky lg:top-28">

          <div className="rounded-2xl border border-pulse-border bg-pulse-surface p-6">

            <div className="mb-5 grid size-12 place-items-center rounded-xl bg-pulse-lime text-pulse-bg">
              <IconoTicket className="size-6" />
            </div>

            <p className="pp-kicker mb-3">
              Vive la experiencia
            </p>

            <h2 className="font-titulo text-2xl font-bold">
              Consigue tu entrada
            </h2>

            <p className="mb-6 mt-3 text-sm leading-relaxed text-pulse-muted">
              Selecciona tu tipo de entrada y accede
              a los detalles de tu compra.
            </p>

            {esProximo &&
            evento.status === "PUBLISHED" ? (
              <Compra evento={evento} />
            ) : (
              <div className="rounded-lg border border-pulse-border bg-pulse-elevated p-4 text-sm text-pulse-muted">
                Este evento no admite nuevas compras.
              </div>
            )}

            <div className="mt-6 space-y-4 border-t border-pulse-border pt-6">

              <div className="flex items-center gap-3 text-sm">
                <IconoTicket className="size-5 text-pulse-lime" />
                Entrada digital
              </div>

              <div className="flex items-center gap-3 text-sm">
                <IconoUsuario className="size-5 text-pulse-lime" />
                Acceso desde tu cuenta
              </div>

            </div>
          </div>

          <Link
            to={RUTAS.eventos}
            className="mt-5 flex items-center justify-center gap-2 text-sm font-medium text-pulse-muted hover:text-pulse-lime"
          >
            Explorar más eventos
            <IconoFlechaDiagonal className="size-4" />
          </Link>

        </aside>
      </div>
    </div>
  );
}

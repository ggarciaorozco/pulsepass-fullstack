
import { Link } from "react-router";
import type { Evento } from "../api/tipos";

import {
  ETIQUETA_CATEGORIA,
  ETIQUETA_ESTADO,
  formatearFechaHora,
} from "../lib/formato";

import { imagenEvento } from "../lib/imagenes";
import { RUTAS } from "../lib/rutas";
import { Badge } from "./Badge";

import {
  IconoCalendario,
  IconoUbicacion,
  IconoFlechaDiagonal,
} from "./iconos";

export function TarjetaEvento({
  evento,
}: {
  evento: Evento;
}) {
  const pasado =
    new Date(evento.eventDate).getTime() <= Date.now();

  return (
    <article className="group flex h-full min-w-0 flex-col">

      {/* Fotografía */}
      <Link
        to={RUTAS.evento(evento.eventCode)}
        aria-label={`Ver evento ${evento.name}`}
        className="relative block aspect-[4/3] overflow-hidden rounded-xl bg-pulse-elevated"
      >
        <img
          src={imagenEvento(evento.category)}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-transparent" />

        <div className="absolute left-3 top-3">
          <span className="rounded-md bg-black/75 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
            {ETIQUETA_CATEGORIA[evento.category]}
          </span>
        </div>

        <span className="absolute bottom-3 right-3 grid size-10 place-items-center rounded-full bg-pulse-lime text-pulse-bg transition-transform group-hover:-translate-y-1">
          <IconoFlechaDiagonal className="size-5" />
        </span>
      </Link>

      {/* Información */}
      <div className="flex flex-1 flex-col pt-4">

        <div className="mb-2 flex items-center justify-between gap-2">
          <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-pulse-lime">
            {ETIQUETA_CATEGORIA[evento.category]}
          </span>

          {pasado ? (
            <span className="rounded-md bg-pulse-elevated px-2 py-1 text-xs text-pulse-muted">
              Fecha pasada
            </span>
          ) : (
            <Badge tono={evento.status}>
              {ETIQUETA_ESTADO[evento.status]}
            </Badge>
          )}
        </div>

        <h2 className="font-titulo text-xl font-bold tracking-tight">
          <Link
            to={RUTAS.evento(evento.eventCode)}
            className="transition-colors hover:text-pulse-lime"
          >
            {evento.name}
          </Link>
        </h2>

        <div className="mt-3 space-y-2 text-sm text-pulse-muted">
          <p className="flex items-start gap-2">
            <IconoCalendario className="mt-0.5 size-4 shrink-0" />
            <span>
              {formatearFechaHora(evento.eventDate)}
            </span>
          </p>

          <p className="flex items-start gap-2">
            <IconoUbicacion className="mt-0.5 size-4 shrink-0" />
            <span>
              {evento.sede.name} · {evento.sede.city}
            </span>
          </p>
        </div>

        {evento.artistas.length > 0 && (
          <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-pulse-muted">
            Con{" "}
            {evento.artistas
              .map((a) => a.stageName)
              .join(", ")}
          </p>
        )}

        <div className="mt-auto pt-5">
          <Link
            to={RUTAS.evento(evento.eventCode)}
            className="flex items-center justify-between border-t border-pulse-border pt-4 text-sm font-semibold text-pulse-lime hover:text-white"
          >
            Ver evento
            <IconoFlechaDiagonal className="size-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}

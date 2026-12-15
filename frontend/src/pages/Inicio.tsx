
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link, useNavigate } from "react-router";

import {
  listarEventos,
  listarArtistas,
} from "../api/catalogo";

import type { CategoriaEvento } from "../api/tipos";

import { TarjetaEvento } from "../componentes/TarjetaEvento";
import { TarjetaArtista } from "../componentes/TarjetaArtista";
import { EnlaceBoton } from "../componentes/EnlaceBoton";
import { Cargando } from "../componentes/Cargando";
import { EstadoError } from "../componentes/EstadoError";
import { EstadoVacio } from "../componentes/EstadoVacio";

import {
  IconoBuscar,
  IconoFlechaDiagonal,
  IconoFlechaDerecha,
} from "../componentes/iconos";

import { useAuth } from "../funcionalidades/auth/hooks";
import { RUTAS } from "../lib/rutas";
import { imagenEvento } from "../lib/imagenes";

import {
  ETIQUETA_CATEGORIA,
  esEventoProximo,
} from "../lib/formato";

const categorias = Object.entries(
  ETIQUETA_CATEGORIA,
) as [CategoriaEvento, string][];

export default function Inicio() {
  const [busqueda, setBusqueda] = useState("");
  const navegar = useNavigate();
  const { sesion } = useAuth();

  const eventos = useQuery({
    queryKey: ["eventos", ""],
    queryFn: listarEventos,
  });

  const artistas = useQuery({
    queryKey: ["artistas"],
    queryFn: listarArtistas,
  });

  const proximosEventos = (eventos.data ?? [])
    .filter(
      (evento) =>
        evento.status === "PUBLISHED" &&
        esEventoProximo(evento.eventDate),
    )
    .sort(
      (a, b) =>
        new Date(a.eventDate).getTime() -
        new Date(b.eventDate).getTime(),
    )
    .slice(0, 6);

  function buscar() {
    const params = new URLSearchParams();

    if (busqueda.trim()) {
      params.set("q", busqueda.trim());
    }

    navegar({
      pathname: RUTAS.eventos,
      search: params.toString(),
    });
  }

  return (
    <div className="space-y-14 pb-10 sm:space-y-20">

      {/* HERO PRINCIPAL */}
      <section className="pp-hero rounded-2xl text-white sm:rounded-3xl">
        <p className="pp-kicker mb-5">
          Tu próxima experiencia empieza aquí
        </p>

        <h1 className="font-titulo font-bold">
          Vive el momento.
          <span className="block text-pulse-lime">
            Siente el pulso.
          </span>
        </h1>

        <p className="my-6 max-w-md text-sm leading-relaxed text-white/85 sm:text-base">
          Descubre eventos, conecta con tus artistas
          favoritos y crea momentos inolvidables.
        </p>

        <div className="flex flex-wrap gap-3">
          <EnlaceBoton
            to={RUTAS.eventos}
            variante="primario"
          >
            Explorar eventos
            <IconoFlechaDiagonal className="size-4" />
          </EnlaceBoton>

          {sesion.estado === "anonimo" && (
            <EnlaceBoton
              to={RUTAS.registro}
              variante="secundario"
            >
              Crear cuenta
            </EnlaceBoton>
          )}
        </div>
      </section>

      {/* BUSCADOR */}
      <section aria-label="Buscar experiencias">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            buscar();
          }}
          className="flex flex-col gap-3 rounded-2xl border border-pulse-border bg-pulse-surface p-3 sm:flex-row sm:items-center"
        >
          <div className="relative flex-1">
            <IconoBuscar className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-pulse-muted" />

            <input
              type="search"
              aria-label="Buscar eventos, artistas o ciudades"
              value={busqueda}
              onChange={(e) =>
                setBusqueda(e.target.value)
              }
              placeholder="¿Qué quieres vivir hoy?"
              className="h-12 w-full rounded-lg bg-transparent pl-12 pr-4 text-pulse-text placeholder:text-pulse-muted"
            />
          </div>

          <button
            type="submit"
            className="flex min-h-12 items-center justify-center gap-2 rounded-lg bg-pulse-lime px-7 font-semibold text-pulse-bg transition-colors hover:bg-[#c5e847]"
          >
            Buscar
            <IconoFlechaDerecha className="size-4" />
          </button>
        </form>
      </section>

      {/* CATEGORÍAS */}
      <section>
        <div className="mb-6">
          <p className="pp-kicker mb-2">
            A tu manera
          </p>

          <h2 className="font-titulo text-2xl font-bold sm:text-3xl">
            Explora por categoría
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {categorias.map(([valor, etiqueta]) => (
            <Link
              key={valor}
              to={{
                pathname: RUTAS.eventos,
                search: `?categoria=${valor}`,
              }}
              className="group relative aspect-[4/3] overflow-hidden rounded-xl bg-pulse-elevated"
            >
              <img
                src={imagenEvento(valor)}
                alt=""
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/20 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-1 p-3">
                <span className="break-words text-xs font-bold text-white sm:text-sm">
                  {etiqueta}
                </span>

                <IconoFlechaDiagonal className="size-4 shrink-0 text-pulse-lime" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* PRÓXIMOS EVENTOS */}
      <section>
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="pp-kicker mb-2">
              En cartelera
            </p>

            <h2 className="font-titulo text-2xl font-bold sm:text-4xl">
              Próximos eventos
            </h2>

            <p className="mt-2 text-sm text-pulse-muted">
              Tu próxima gran experiencia te espera.
            </p>
          </div>

          <Link
            to={RUTAS.eventos}
            className="flex items-center gap-2 text-sm font-semibold text-pulse-lime hover:text-white"
          >
            Ver todos
            <IconoFlechaDerecha className="size-4" />
          </Link>
        </div>

        {eventos.isPending ? (
          <Cargando mensaje="Cargando eventos..." />
        ) : eventos.isError ? (
          <EstadoError
            mensaje="No pudimos cargar los eventos."
            onReintentar={() => eventos.refetch()}
          />
        ) : proximosEventos.length === 0 ? (
          <EstadoVacio mensaje="Por ahora no hay próximos eventos disponibles." />
        ) : (
          <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {proximosEventos.map((evento) => (
              <TarjetaEvento
                key={evento.eventCode}
                evento={evento}
              />
            ))}
          </div>
        )}
      </section>

      {/* ARTISTAS */}
      <section className="border-t border-pulse-border pt-12">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="pp-kicker mb-2">
              Talento en escena
            </p>

            <h2 className="font-titulo text-2xl font-bold sm:text-4xl">
              Descubre nuevos artistas
            </h2>

            <p className="mt-2 text-sm text-pulse-muted">
              Conoce a quienes hacen posible cada experiencia.
            </p>
          </div>

          <Link
            to={RUTAS.artistas}
            className="flex items-center gap-2 text-sm font-semibold text-pulse-lime hover:text-white"
          >
            Ver artistas
            <IconoFlechaDerecha className="size-4" />
          </Link>
        </div>

        {artistas.isPending ? (
          <Cargando mensaje="Cargando artistas..." />
        ) : artistas.isError ? (
          <EstadoError
            mensaje="No pudimos cargar los artistas."
            onReintentar={() => artistas.refetch()}
          />
        ) : artistas.data.length === 0 ? (
          <EstadoVacio mensaje="Aún no hay artistas registrados." />
        ) : (
          <div className="grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 lg:grid-cols-6">
            {artistas.data.slice(0, 6).map((artista) => (
              <TarjetaArtista
                key={artista.id}
                artista={artista}
              />
            ))}
          </div>
        )}
      </section>

      {/* CIERRE DE LA PÁGINA */}
      <section className="relative overflow-hidden rounded-2xl bg-pulse-lime px-6 py-12 text-pulse-bg sm:px-12 sm:py-16">
        <p className="mb-4 text-xs font-bold uppercase tracking-widest">
          Haz que suceda
        </p>

        <h2 className="max-w-2xl font-titulo text-3xl font-bold sm:text-5xl">
          La vida está hecha de momentos.
          Haz que cuenten.
        </h2>

        <Link
          to={RUTAS.eventos}
          className="mt-7 inline-flex min-h-12 items-center gap-3 rounded-lg bg-pulse-bg px-6 font-semibold text-white transition-colors hover:bg-[#303030]"
        >
          Encuentra tu evento
          <IconoFlechaDiagonal className="size-5" />
        </Link>
      </section>
    </div>
  );
}

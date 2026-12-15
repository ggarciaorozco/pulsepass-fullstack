
import { useState } from "react";
import { useSearchParams } from "react-router";
import { useQuery } from "@tanstack/react-query";
import clsx from "clsx";

import {
  listarEventos,
  eventosPorArtista,
} from "../api/catalogo";

import type { CategoriaEvento } from "../api/tipos";

import { Cargando } from "../componentes/Cargando";
import { EstadoError } from "../componentes/EstadoError";
import { EstadoVacio } from "../componentes/EstadoVacio";
import { TarjetaEvento } from "../componentes/TarjetaEvento";
import { IconoBuscar } from "../componentes/iconos";

import {
  ETIQUETA_CATEGORIA,
  normalizar,
} from "../lib/formato";

export default function CatalogoEventos() {
  const [params, setParams] = useSearchParams();

  const texto = params.get("q") ?? "";
  const categoria = params.get("categoria") ?? "";
  const artista = params.get("artista") ?? "";

  const [orden, setOrden] = useState("proximos");
  const [soloProximos, setSoloProximos] = useState(true);

  function actualizarParametro(
    clave: string,
    valor: string,
  ) {
    setParams(
      (anteriores) => {
        const nuevos = new URLSearchParams(anteriores);

        if (valor) {
          nuevos.set(clave, valor);
        } else {
          nuevos.delete(clave);
        }

        return nuevos;
      },
      { replace: true },
    );
  }

  const { data, isPending, isError, refetch } =
    useQuery({
      queryKey: ["eventos", artista],
      queryFn: () =>
        artista
          ? eventosPorArtista(artista)
          : listarEventos(),
    });

  const busqueda = normalizar(texto.trim());

  const eventos = (data ?? [])
    .filter((e) => {
      if (categoria && e.category !== categoria) {
        return false;
      }

      if (
        soloProximos &&
        new Date(e.eventDate).getTime() <= Date.now()
      ) {
        return false;
      }

      if (!busqueda) return true;

      const contenido = normalizar(
        [
          e.name,
          e.sede.city,
          e.sede.name,
          ...e.artistas.map((a) => a.stageName),
        ].join(" "),
      );

      return contenido.includes(busqueda);
    })
    .sort((a, b) => {
      if (orden === "nombre") {
        return a.name.localeCompare(b.name, "es");
      }

      const diferencia =
        new Date(a.eventDate).getTime() -
        new Date(b.eventDate).getTime();

      return orden === "recientes"
        ? -diferencia
        : diferencia;
    });

  const categorias: {
    valor: CategoriaEvento | "";
    etiqueta: string;
  }[] = [
    { valor: "", etiqueta: "Todos" },
    ...Object.entries(ETIQUETA_CATEGORIA).map(
      ([valor, etiqueta]) => ({
        valor: valor as CategoriaEvento,
        etiqueta,
      }),
    ),
  ];

  return (
    <div className="pb-10">

      {/* Encabezado */}
      <section className="mb-10 pt-6 sm:pt-10">
        <p className="pp-kicker mb-4">
          Descubre algo nuevo
        </p>

        <h1 className="max-w-3xl font-titulo text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
          Encuentra tu próxima{" "}
          <span className="text-pulse-lime">
            experiencia.
          </span>
        </h1>

        <p className="mt-5 max-w-xl text-base leading-relaxed text-pulse-muted">
          Explora eventos de música, cultura,
          deportes, tecnología y mucho más.
        </p>
      </section>

      {/* Búsqueda */}
      <div className="relative mb-6">
        <IconoBuscar className="pointer-events-none absolute left-5 top-1/2 size-5 -translate-y-1/2 text-pulse-muted" />

        <input
          type="search"
          aria-label="Buscar eventos"
          placeholder="Busca eventos, artistas o ciudades"
          value={texto}
          onChange={(e) =>
            actualizarParametro("q", e.target.value)
          }
          className="h-14 w-full rounded-xl border border-pulse-border bg-pulse-surface pl-14 pr-5 text-pulse-text placeholder:text-pulse-muted focus:border-pulse-lime"
        />
      </div>

      {/* Categorías */}
      <div
        aria-label="Categorías de eventos"
        className="mb-8 flex flex-wrap gap-2"
      >
        {categorias.map((c) => (
          <button
            key={c.valor}
            type="button"
            aria-pressed={categoria === c.valor}
            onClick={() =>
              actualizarParametro(
                "categoria",
                c.valor,
              )
            }
            className={clsx(
              "min-h-10 rounded-full border px-5 py-2 text-sm font-medium transition-colors",
              categoria === c.valor
                ? "border-pulse-lime bg-pulse-lime text-pulse-bg"
                : "border-pulse-border bg-pulse-surface text-pulse-muted hover:border-pulse-lime hover:text-pulse-text",
            )}
          >
            {c.etiqueta}
          </button>
        ))}
      </div>

      {/* Artista seleccionado */}
      {artista && (
        <div className="mb-6 flex flex-wrap items-center gap-3 text-sm">
          <span className="text-pulse-muted">
            Eventos de:
          </span>

          <button
            type="button"
            aria-label={`Quitar filtro de ${artista}`}
            onClick={() =>
              actualizarParametro("artista", "")
            }
            className="rounded-full border border-pulse-lime px-4 py-2 text-pulse-lime"
          >
            {artista} ×
          </button>
        </div>
      )}

      {/* Resultados y orden */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-t border-pulse-border pt-6">
        <div>
          <h2 className="font-titulo text-xl font-bold">
            Explorar eventos
          </h2>

          {!isPending && !isError && (
            <p className="mt-1 text-sm text-pulse-muted">
              {eventos.length} eventos encontrados
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <label className="flex cursor-pointer items-center gap-2 text-sm text-pulse-muted">
            <input
              type="checkbox"
              checked={soloProximos}
              onChange={(e) =>
                setSoloProximos(e.target.checked)
              }
              className="size-4 accent-pulse-lime"
            />
            Solo próximos
          </label>

          <select
            aria-label="Ordenar eventos"
            value={orden}
            onChange={(e) => setOrden(e.target.value)}
            className="rounded-lg border border-pulse-border bg-pulse-surface px-4 py-2.5 text-sm text-pulse-text"
          >
            <option value="proximos">
              Fecha ascendente
            </option>
            <option value="recientes">
              Fecha descendente
            </option>
            <option value="nombre">
              Nombre A-Z
            </option>
          </select>
        </div>
      </div>

      {/* Tarjetas */}
      {isPending ? (
        <Cargando mensaje="Cargando eventos..." />
      ) : isError ? (
        <EstadoError
          mensaje="No pudimos cargar los eventos."
          onReintentar={() => refetch()}
        />
      ) : eventos.length === 0 ? (
        <div className="rounded-xl border border-pulse-border bg-pulse-surface py-12">
          <EstadoVacio mensaje="No hay eventos que coincidan con tu búsqueda." />

          <div className="mt-5 flex justify-center">
            <button
              type="button"
              onClick={() => {
                setParams({}, { replace: true });
                setSoloProximos(false);
              }}
              className="rounded-lg bg-pulse-lime px-5 py-3 text-sm font-semibold text-pulse-bg"
            >
              Limpiar filtros
            </button>
          </div>
        </div>
      ) : (
        <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {eventos.map((e) => (
            <li key={e.eventCode}>
              <TarjetaEvento evento={e} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

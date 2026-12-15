
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";

import { listarArtistas } from "../api/catalogo";
import { Cargando } from "../componentes/Cargando";
import { EstadoError } from "../componentes/EstadoError";
import { EstadoVacio } from "../componentes/EstadoVacio";
import { TarjetaArtista } from "../componentes/TarjetaArtista";
import { IconoBuscar } from "../componentes/iconos";
import { normalizar } from "../lib/formato";

export default function ListaArtistas() {
  const [busqueda, setBusqueda] = useState("");
  const [genero, setGenero] = useState("");

  const {
    data,
    isPending,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["artistas"],
    queryFn: listarArtistas,
  });

  const generos = [
    ...new Set(
      (data ?? [])
        .map((a) => a.genre)
        .filter(Boolean),
    ),
  ].sort((a, b) => a.localeCompare(b, "es"));

  const texto = normalizar(busqueda.trim());

  const artistas = (data ?? [])
    .filter((a) => {
      if (genero && a.genre !== genero) {
        return false;
      }

      const contenido = normalizar(
        `${a.stageName} ${a.genre} ${a.country}`,
      );

      return contenido.includes(texto);
    })
    .sort((a, b) =>
      a.stageName.localeCompare(b.stageName, "es"),
    );

  return (
    <div className="pb-12">

      <section className="mb-10 pt-6 sm:pt-10">
        <p className="pp-kicker mb-4">
          Talento en escena
        </p>

        <h1 className="max-w-3xl font-titulo text-4xl font-bold sm:text-6xl">
          Conoce a los{" "}
          <span className="text-pulse-lime">
            artistas.
          </span>
        </h1>

        <p className="mt-5 max-w-xl leading-relaxed text-pulse-muted">
          Descubre nuevos talentos y encuentra los
          próximos eventos de tus artistas favoritos.
        </p>
      </section>

      {/* Buscador */}
      <div className="relative mb-6">
        <IconoBuscar className="pointer-events-none absolute left-5 top-1/2 size-5 -translate-y-1/2 text-pulse-muted" />

        <input
          type="search"
          aria-label="Buscar artistas"
          placeholder="Nombre, género o país"
          value={busqueda}
          onChange={(e) =>
            setBusqueda(e.target.value)
          }
          className="h-14 w-full rounded-xl border border-pulse-border bg-pulse-surface pl-14 pr-5 placeholder:text-pulse-muted"
        />
      </div>

      {/* Filtro por género */}
      <div className="mb-8 flex flex-wrap gap-2">
        {["", ...generos].map((g) => (
          <button
            key={g}
            type="button"
            aria-pressed={genero === g}
            onClick={() => setGenero(g)}
            className={`min-h-10 rounded-full border px-5 py-2 text-sm font-medium transition-colors ${
              genero === g
                ? "border-pulse-lime bg-pulse-lime text-pulse-bg"
                : "border-pulse-border bg-pulse-surface text-pulse-muted hover:border-pulse-lime"
            }`}
          >
            {g || "Todos"}
          </button>
        ))}
      </div>

      <div className="mb-8 flex items-center justify-between gap-3 border-t border-pulse-border pt-6">
        <h2 className="font-titulo text-xl font-bold">
          Explorar artistas
        </h2>

        {!isPending && !isError && (
          <p className="text-sm text-pulse-muted">
            {artistas.length} artistas
          </p>
        )}
      </div>

      {isPending ? (
        <Cargando mensaje="Cargando artistas..." />
      ) : isError ? (
        <EstadoError
          mensaje="No pudimos cargar los artistas."
          onReintentar={() => refetch()}
        />
      ) : artistas.length === 0 ? (
        <div className="py-10">
          <EstadoVacio mensaje="No encontramos artistas que coincidan con tu búsqueda." />

          <div className="mt-5 flex justify-center">
            <button
              type="button"
              onClick={() => {
                setBusqueda("");
                setGenero("");
              }}
              className="rounded-lg bg-pulse-lime px-5 py-3 text-sm font-semibold text-pulse-bg"
            >
              Limpiar filtros
            </button>
          </div>
        </div>
      ) : (
        <ul className="grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3 lg:grid-cols-5">
          {artistas.map((artista) => (
            <li key={artista.id}>
              <TarjetaArtista artista={artista} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}


import { Link } from "react-router";
import type { Artista } from "../api/tipos";
import { RUTAS } from "../lib/rutas";
import { IconoFlechaDiagonal } from "./iconos";

const colores = [
  "bg-[#394825] text-[#d8fa55]",
  "bg-[#293c47] text-[#b5dff7]",
  "bg-[#49382c] text-[#f6c797]",
  "bg-[#40334c] text-[#dfc3f7]",
  "bg-[#244239] text-[#a4e8d1]",
  "bg-[#483337] text-[#f2b8c5]",
];

export function TarjetaArtista({
  artista,
}: {
  artista: Artista;
}) {
  const iniciales = artista.stageName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((palabra) => palabra.charAt(0))
    .join("")
    .toUpperCase();

  const color =
    colores[Math.abs(artista.id) % colores.length];

  return (
    <Link
      to={RUTAS.artista(artista.id)}
      className="group block min-w-0 text-center"
    >
      <div
        className={`relative mx-auto aspect-square w-full max-w-48 overflow-hidden rounded-full ${color}`}
      >
        <div className="absolute inset-0 grid place-items-center">
          <span
            aria-hidden="true"
            className="font-titulo text-4xl font-bold tracking-tight sm:text-5xl"
          >
            {iniciales}
          </span>
        </div>

        <div className="absolute inset-3 rounded-full border border-current opacity-20" />

        <span className="absolute bottom-3 right-3 grid size-9 place-items-center rounded-full bg-pulse-lime text-pulse-bg transition-transform group-hover:-translate-y-1">
          <IconoFlechaDiagonal className="size-4" />
        </span>
      </div>

      <h3 className="mt-4 font-titulo text-base font-bold transition-colors group-hover:text-pulse-lime">
        {artista.stageName}
      </h3>

      <p className="mt-1 text-xs text-pulse-muted">
        {artista.genre || "Artista"}
      </p>

      {artista.country && (
        <p className="mt-1 text-xs text-pulse-muted">
          {artista.country}
        </p>
      )}
    </Link>
  );
}

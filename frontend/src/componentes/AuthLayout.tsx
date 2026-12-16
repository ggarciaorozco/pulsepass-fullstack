
import type { ReactNode } from "react";
import { Link } from "react-router";
import { RUTAS } from "../lib/rutas";
import { IMAGEN_HERO } from "../lib/imagenes";
import { IconoPulso } from "./iconos";

interface AuthLayoutProps {
  titulo: string;
  subtitulo: string;
  kicker: string;
  children: ReactNode;
}

export function AuthLayout({
  titulo,
  subtitulo,
  kicker,
  children,
}: AuthLayoutProps) {
  return (
    <div className="mx-auto grid max-w-6xl overflow-hidden rounded-3xl border border-pulse-border bg-pulse-surface lg:grid-cols-[0.9fr_1.1fr]">

      {/* PANEL VISUAL */}
      <aside className="relative isolate hidden min-h-[650px] flex-col justify-between overflow-hidden p-10 lg:flex">

        <img
          src={IMAGEN_HERO}
          alt=""
          className="absolute inset-0 -z-20 h-full w-full object-cover"
        />

        <div className="absolute inset-0 -z-10 bg-linear-to-t from-black via-black/50 to-black/30" />

        <Link
          to={RUTAS.inicio}
          className="flex items-center gap-2 text-white"
        >
          <IconoPulso className="size-8 text-pulse-lime" />

          <span className="font-titulo text-2xl font-bold">
            pulsepass.
          </span>
        </Link>

        <div>
          <p className="pp-kicker mb-5">
            Más que un evento
          </p>

          <h2 className="font-titulo text-5xl font-bold leading-tight tracking-tight text-white">
            Los mejores momentos se viven en directo.
          </h2>

          <p className="mt-6 font-titulo text-xl font-medium text-pulse-lime">
            Siente el pulso.
          </p>

          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/70">
            Descubre nuevas experiencias, conecta
            con lo que te apasiona y vive momentos
            inolvidables.
          </p>
        </div>

        <p className="text-xs text-white/50">
          PulsePass · Vive el momento.
        </p>

      </aside>

      {/* FORMULARIO */}
      <section className="flex flex-col justify-center px-6 py-10 sm:px-10 lg:px-12">

        <p className="pp-kicker mb-4">
          {kicker}
        </p>

        <h1 className="font-titulo text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
          {titulo}
        </h1>

        <p className="mb-8 mt-4 text-sm leading-relaxed text-pulse-muted">
          {subtitulo}
        </p>

        {children}

      </section>

    </div>
  );
}

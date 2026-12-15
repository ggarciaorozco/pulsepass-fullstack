
import { Link } from "react-router";
import { RUTAS } from "../lib/rutas";
import { IconoPulso } from "../componentes/iconos";

export function Footer() {
  return (
    <footer className="mt-12 border-t border-pulse-border bg-pulse-bg">
      <div className="mx-auto max-w-7xl px-5 pb-6 pt-12 sm:px-8 lg:px-10">

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">

          <div className="lg:col-span-2">
            <Link
              to={RUTAS.inicio}
              className="inline-flex items-center gap-2.5"
            >
              <span className="grid size-10 place-items-center rounded-lg bg-pulse-lime text-pulse-bg">
                <IconoPulso className="size-6" />
              </span>

              <span className="font-titulo text-2xl font-bold tracking-[-0.06em]">
                pulsepass
                <span className="text-pulse-lime">.</span>
              </span>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-pulse-muted">
              Conectamos personas con experiencias.
              Descubre eventos, encuentra tus artistas
              favoritos y vive algo diferente.
            </p>
          </div>

          <div>
            <h3 className="mb-5 text-sm font-semibold">
              Explorar
            </h3>

            <nav
              aria-label="Explorar"
              className="flex flex-col gap-3 text-sm text-pulse-muted"
            >
              <Link
                to={RUTAS.eventos}
                className="hover:text-pulse-lime"
              >
                Eventos
              </Link>

              <Link
                to={RUTAS.artistas}
                className="hover:text-pulse-lime"
              >
                Artistas
              </Link>

              <Link
                to={RUTAS.sedes}
                className="hover:text-pulse-lime"
              >
                Sedes
              </Link>
            </nav>
          </div>

          <div>
            <h3 className="mb-5 text-sm font-semibold">
              Sobre PulsePass
            </h3>

            <p className="text-sm leading-relaxed text-pulse-muted">
              Plataforma de gestión de eventos y
              entradas digitales.
            </p>

            <p className="mt-3 text-xs text-pulse-muted">
              Proyecto académico — Universidad del Magdalena.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-pulse-border pt-6 text-xs text-pulse-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} PulsePass.
            Proyecto académico.
          </p>

          <p>Diseñado para vivir experiencias.</p>
        </div>
      </div>
    </footer>
  );
}

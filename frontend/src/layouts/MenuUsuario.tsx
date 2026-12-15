
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import {
  IconoChevron,
  IconoUsuario,
  IconoTicket,
  IconoSalir,
} from "../componentes/iconos";
import { useSalir } from "../funcionalidades/auth/hooks";
import { rolEfectivo } from "../funcionalidades/auth/roles";
import type { UsuarioAutenticado } from "../funcionalidades/auth/tipos";
import { RUTAS } from "../lib/rutas";

interface MenuUsuarioProps {
  usuario: UsuarioAutenticado;
}

export function MenuUsuario({
  usuario,
}: MenuUsuarioProps) {
  const [abierto, setAbierto] = useState(false);
  const contenedor = useRef<HTMLDivElement>(null);
  const disparador = useRef<HTMLButtonElement>(null);

  const salir = useSalir();
  const rol = rolEfectivo(usuario.roles);
  const esUser = rol === "USER";

  const iniciales =
    `${usuario.firstName.charAt(0)}${usuario.lastName.charAt(0)}`.toUpperCase();

  const nombreRol = {
    USER: "Usuario",
    STAFF: "Operador",
    ADMIN: "Administrador",
  }[rol];

  useEffect(() => {
    if (!abierto) return;

    function alPulsar(e: MouseEvent) {
      if (
        contenedor.current &&
        e.target instanceof Node &&
        !contenedor.current.contains(e.target)
      ) {
        setAbierto(false);
      }
    }

    document.addEventListener("mousedown", alPulsar);

    return () =>
      document.removeEventListener("mousedown", alPulsar);
  }, [abierto]);

  const claseItem =
    "flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm text-pulse-text transition-colors hover:bg-pulse-elevated";

  return (
    <div
      ref={contenedor}
      className="relative"
      onKeyDown={(e) => {
        if (e.key === "Escape" && abierto) {
          setAbierto(false);
          disparador.current?.focus();
        }
      }}
    >
      <button
        ref={disparador}
        type="button"
        aria-expanded={abierto}
        aria-controls="menu-usuario"
        onClick={() => setAbierto((v) => !v)}
        className="flex min-h-11 items-center gap-3 rounded-xl border border-pulse-border px-3 py-2 hover:bg-pulse-elevated"
      >
        <span
          aria-hidden="true"
          className="grid size-9 place-items-center rounded-full bg-pulse-lime text-xs font-bold text-pulse-bg"
        >
          {iniciales}
        </span>

        <span className="text-left">
          <span className="block max-w-28 truncate text-sm font-semibold">
            {usuario.firstName}
          </span>

          <span className="block text-[10px] text-pulse-muted">
            {nombreRol}
          </span>
        </span>

        <IconoChevron
          className={`size-4 text-pulse-muted transition-transform ${
            abierto ? "rotate-180" : ""
          }`}
        />
      </button>

      {abierto && (
        <div
          id="menu-usuario"
          className="absolute right-0 z-50 mt-3 w-64 rounded-xl border border-pulse-border bg-pulse-surface p-2 shadow-2xl"
        >
          <div className="mb-2 border-b border-pulse-border px-3 py-3">
            <p className="truncate font-semibold">
              {usuario.firstName} {usuario.lastName}
            </p>

            <p className="mt-1 truncate text-xs text-pulse-muted">
              {usuario.email}
            </p>
          </div>

          <ul>
            <li>
              <Link
                to={RUTAS.cuenta}
                className={claseItem}
                onClick={() => setAbierto(false)}
              >
                <IconoUsuario className="size-4" />
                Mi cuenta
              </Link>
            </li>

            {esUser && (
              <li>
                <Link
                  to={RUTAS.misTickets}
                  className={claseItem}
                  onClick={() => setAbierto(false)}
                >
                  <IconoTicket className="size-4" />
                  Mis tickets
                </Link>
              </li>
            )}

            <li className="mt-2 border-t border-pulse-border pt-2">
              <button
                type="button"
                className={`${claseItem} !text-red-400`}
                onClick={() => {
                  setAbierto(false);
                  salir();
                }}
              >
                <IconoSalir className="size-4" />
                Salir
              </button>
            </li>
          </ul>
        </div>
      )}
    </div>
  );
}

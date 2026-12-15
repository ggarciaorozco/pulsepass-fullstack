
import { useState } from "react";
import { Link, NavLink } from "react-router";
import clsx from "clsx";
import { Boton } from "../componentes/Boton";
import { EnlaceBoton } from "../componentes/EnlaceBoton";
import {
  IconoCerrar,
  IconoMenu,
  IconoPulso,
} from "../componentes/iconos";
import {
  useAuth,
  useSalir,
} from "../funcionalidades/auth/hooks";
import { rolEfectivo } from "../funcionalidades/auth/roles";
import type { Rol } from "../funcionalidades/auth/tipos";
import { RUTAS } from "../lib/rutas";
import { MenuUsuario } from "./MenuUsuario";

interface Enlace {
  texto: string;
  a: string;
}

const ENLACES_PUBLICOS: Enlace[] = [
  { texto: "Eventos", a: RUTAS.eventos },
  { texto: "Artistas", a: RUTAS.artistas },
  { texto: "Sedes", a: RUTAS.sedes },
];

function enlacesPorRol(rol: Rol | null): Enlace[] {
  const operacion: Enlace[] = [
    { texto: "Validar ingreso", a: RUTAS.validacion },
    {
      texto: "Tickets pagados",
      a: RUTAS.ticketsPagados(),
    },
  ];

  switch (rol) {
    case "USER":
      return [
        { texto: "Mis tickets", a: RUTAS.misTickets },
      ];

    case "STAFF":
      return operacion;

    case "ADMIN":
      return [
        ...operacion,
        {
          texto: "Administrar eventos",
          a: RUTAS.adminEventos,
        },
      ];

    default:
      return [];
  }
}

function claseEnlace({
  isActive,
}: {
  isActive: boolean;
}) {
  return clsx(
    "block whitespace-nowrap rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
    isActive
      ? "bg-pulse-elevated text-pulse-lime"
      : "text-pulse-muted hover:text-pulse-text hover:bg-pulse-elevated",
  );
}

export function Navbar() {
  const { sesion } = useAuth();
  const salir = useSalir();
  const [menuAbierto, setMenuAbierto] = useState(false);

  const rol =
    sesion.estado === "autenticado"
      ? rolEfectivo(sesion.usuario.roles)
      : null;

  const enlaces = [
    ...ENLACES_PUBLICOS,
    ...enlacesPorRol(rol),
  ];

  const esOperador = rol === "ADMIN" || rol === "STAFF";

  const escritorio = esOperador
    ? "2xl:flex"
    : "lg:flex";

  const ocultarMovil = esOperador
    ? "2xl:hidden"
    : "lg:hidden";

  const cerrarMenu = () => setMenuAbierto(false);

  return (
    <header className="sticky top-0 z-40 border-b border-pulse-border bg-pulse-bg/95 backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-5 px-5 sm:px-8 lg:px-10">

        {/* Logo */}
        <Link
          to={RUTAS.inicio}
          onClick={cerrarMenu}
          aria-label="PulsePass"
          className="flex shrink-0 items-center gap-2.5"
        >
          <span className="grid size-10 place-items-center rounded-lg bg-pulse-lime text-pulse-bg">
            <IconoPulso className="size-6" />
          </span>

          <span className="font-titulo text-2xl font-bold tracking-[-0.06em]">
            pulsepass
            <span className="text-pulse-lime">.</span>
          </span>
        </Link>

        {/* Navegación de escritorio */}
        <nav
          aria-label="Principal"
          className={clsx(
            "hidden items-center gap-1",
            escritorio,
          )}
        >
          {enlaces.map((e) => (
            <NavLink
              key={e.a}
              to={e.a}
              className={claseEnlace}
            >
              {e.texto}
            </NavLink>
          ))}
        </nav>

        {/* Acciones de escritorio */}
        <div
          className={clsx(
            "hidden shrink-0 items-center",
            escritorio,
          )}
        >
          {sesion.estado === "autenticado" ? (
            <MenuUsuario usuario={sesion.usuario} />
          ) : sesion.estado === "anonimo" ? (
            <div className="flex items-center gap-2">
              <EnlaceBoton
                variante="fantasma"
                to={RUTAS.login}
              >
                Ingresar
              </EnlaceBoton>

              <EnlaceBoton to={RUTAS.registro}>
                Registrarse
              </EnlaceBoton>
            </div>
          ) : null}
        </div>

        {/* Botón móvil */}
        <button
          type="button"
          aria-label={
            menuAbierto ? "Cerrar menú" : "Abrir menú"
          }
          aria-expanded={menuAbierto}
          aria-controls="menu-movil"
          onClick={() => setMenuAbierto((v) => !v)}
          className={clsx(
            "grid size-11 place-items-center rounded-lg border border-pulse-border text-pulse-text hover:bg-pulse-elevated",
            ocultarMovil,
          )}
        >
          {menuAbierto ? (
            <IconoCerrar className="size-5" />
          ) : (
            <IconoMenu className="size-5" />
          )}
        </button>
      </div>

      {/* Navegación móvil */}
      {menuAbierto && (
        <div
          id="menu-movil"
          className={clsx(
            "max-h-[75vh] overflow-y-auto border-t border-pulse-border bg-pulse-bg px-5 py-5",
            ocultarMovil,
          )}
        >
          <nav
            aria-label="Principal móvil"
            className="flex flex-col gap-1"
          >
            {enlaces.map((e) => (
              <NavLink
                key={e.a}
                to={e.a}
                onClick={cerrarMenu}
                className={claseEnlace}
              >
                {e.texto}
              </NavLink>
            ))}
          </nav>

          <div className="mt-5 flex flex-wrap gap-3 border-t border-pulse-border pt-5">
            {sesion.estado === "autenticado" ? (
              <>
                <EnlaceBoton
                  variante="secundario"
                  to={RUTAS.cuenta}
                  onClick={cerrarMenu}
                >
                  Mi cuenta
                </EnlaceBoton>

                <Boton
                  variante="secundario"
                  onClick={() => {
                    cerrarMenu();
                    salir();
                  }}
                >
                  Salir
                </Boton>
              </>
            ) : sesion.estado === "anonimo" ? (
              <>
                <EnlaceBoton
                  variante="secundario"
                  to={RUTAS.login}
                  onClick={cerrarMenu}
                >
                  Ingresar
                </EnlaceBoton>

                <EnlaceBoton
                  to={RUTAS.registro}
                  onClick={cerrarMenu}
                >
                  Registrarse
                </EnlaceBoton>
              </>
            ) : null}
          </div>
        </div>
      )}
    </header>
  );
}

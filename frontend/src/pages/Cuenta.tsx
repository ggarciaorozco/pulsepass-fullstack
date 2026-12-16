
import { useState } from "react";
import type { ComponentType, SVGProps } from "react";
import { Link } from "react-router";
import { useQuery } from "@tanstack/react-query";

import {
  useAuth,
  useSalir,
} from "../funcionalidades/auth/hooks";

import {
  usuarioPorEmail,
  usuarioPorNombre,
} from "../api/auth";

import { Cargando } from "../componentes/Cargando";
import { EstadoError } from "../componentes/EstadoError";

import {
  IconoTicket,
  IconoCalendario,
  IconoUsuario,
  IconoSalir,
  IconoFlechaDerecha,
} from "../componentes/iconos";

import { RUTAS } from "../lib/rutas";

interface AccesoRapido {
  titulo: string;
  descripcion: string;
  ruta: string;
  Icono: ComponentType<SVGProps<SVGSVGElement>>;
}

const etiquetasRol = {
  USER: "Usuario",
  STAFF: "Personal de eventos",
  ADMIN: "Administrador",
};

function dato(valor?: string | null) {
  return valor?.trim() || "Sin registrar";
}

function fechaNacimiento(valor?: string | null) {
  if (!valor) return "Sin registrar";

  const fecha = new Date(valor);

  if (Number.isNaN(fecha.getTime())) {
    return "Sin registrar";
  }

  return new Intl.DateTimeFormat("es-CO", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(fecha);
}

export default function Cuenta() {
  const { sesion, tieneRol } = useAuth();

  const salir = useSalir();

  const email =
    sesion.estado === "autenticado"
      ? sesion.usuario.email
      : "";

  const username =
    sesion.estado === "autenticado"
      ? sesion.usuario.username
      : "";

  const [verificar, setVerificar] =
    useState(false);

  const q = useQuery({
    queryKey: ["cuenta", email],
    queryFn: () => usuarioPorEmail(email),
    enabled: !!email,
  });

  const u = useQuery({
    queryKey: ["cuenta-nombre", email],
    queryFn: () => usuarioPorNombre(username),
    enabled: verificar && !!email && !!username,
  });

  if (q.isPending) {
    return <Cargando mensaje="Cargando tu perfil..." />;
  }

  if (q.isError) {
    return (
      <EstadoError
        mensaje={q.error.message}
        onReintentar={() => q.refetch()}
      />
    );
  }

  const usuario = q.data;

  const nombreCompleto =
    `${usuario.firstName} ${usuario.lastName}`.trim() ||
    usuario.username;

  const iniciales = (
    `${usuario.firstName.charAt(0)}${usuario.lastName.charAt(0)}` ||
    usuario.username.slice(0, 2)
  ).toUpperCase();

  const informacion = [
    {
      etiqueta: "Nombres",
      valor: dato(usuario.firstName),
    },
    {
      etiqueta: "Apellidos",
      valor: dato(usuario.lastName),
    },
    {
      etiqueta: "Correo electrónico",
      valor: usuario.email,
    },
    {
      etiqueta: "Nombre de usuario",
      valor: usuario.username,
    },
    {
      etiqueta: "Fecha de nacimiento",
      valor: fechaNacimiento(usuario.birthDate),
    },
    {
      etiqueta: "Teléfono",
      valor: dato(usuario.phone),
    },
    {
      etiqueta: "Ciudad",
      valor: dato(usuario.city),
    },
    {
      etiqueta: "Identificación de cuenta",
      valor: `#${usuario.id}`,
    },
  ];

  const accesos: AccesoRapido[] = [
  {
      titulo: "Explorar eventos",
      descripcion: "Descubre nuevas experiencias.",
      ruta: RUTAS.eventos,
      Icono: IconoCalendario,
    },
  ];

  if (tieneRol("USER")) {
    accesos.unshift({
      titulo: "Mis entradas",
      descripcion: "Consulta tus entradas digitales.",
      ruta: "/mis-tickets",
      Icono: IconoTicket,
    });
  }

  if (tieneRol("STAFF") || tieneRol("ADMIN")) {
    accesos.unshift({
      titulo: "Validar ingreso",
      descripcion: "Comprueba entradas de eventos.",
      ruta: RUTAS.validacion,
      Icono: IconoTicket,
    });
  }

  if (tieneRol("ADMIN")) {
    accesos.unshift({
      titulo: "Administrar eventos",
      descripcion: "Gestiona la cartelera de PulsePass.",
      ruta: RUTAS.adminEventos,
      Icono: IconoUsuario,
    });
  }

  return (
    <div className="mx-auto max-w-6xl pb-12">

      <header className="mb-10">

        <p className="pp-kicker mb-3">
          Tu espacio personal
        </p>

        <h1 className="font-titulo text-4xl font-bold tracking-tight sm:text-5xl">
          Mi cuenta<span className="text-pulse-lime">.</span>
        </h1>

        <p className="mt-4 text-pulse-muted">
          Consulta tu información y accede a tus experiencias.
        </p>

      </header>

      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">

        {/* PERFIL */}
        <section className="overflow-hidden rounded-2xl border border-pulse-border bg-pulse-surface">

          <div className="h-24 bg-linear-to-r from-pulse-lime to-[#8ca92c]" />

          <div className="px-6 pb-8 sm:px-8">

            <div className="relative -mt-12 mb-6">

              <div className="grid size-24 place-items-center rounded-full border-4 border-pulse-surface bg-pulse-bg font-titulo text-3xl font-bold text-pulse-lime">
                {iniciales}
              </div>

            </div>

            <h2 className="break-words font-titulo text-3xl font-bold">
              {nombreCompleto}
            </h2>

            <p className="mt-2 break-all text-sm text-pulse-muted">
              @{usuario.username}
            </p>

            <div className="mt-4 flex flex-wrap gap-2">

              {usuario.roles.map((rol) => (
                <span
                  key={rol}
                  className="rounded-full bg-pulse-lime/10 px-3 py-1.5 text-xs font-semibold text-pulse-lime"
                >
                  {etiquetasRol[rol]}
                </span>
              ))}

            </div>

            <div className="mt-8 border-t border-pulse-border pt-8">

              <h3 className="mb-6 font-titulo text-xl font-bold">
                Información personal
              </h3>

              <dl className="grid gap-x-8 gap-y-6 sm:grid-cols-2">

                {informacion.map((item) => (
                  <div
                    key={item.etiqueta}
                    className="min-w-0"
                  >

                    <dt className="mb-2 text-xs text-pulse-muted">
                      {item.etiqueta}
                    </dt>

                    <dd className="break-words text-sm font-medium">
                      {item.valor}
                    </dd>

                  </div>
                ))}

              </dl>

            </div>

            {/* CONSULTA EXISTENTE */}
            <div className="mt-8 border-t border-pulse-border pt-6">

              <button
                type="button"
                onClick={() => {
                  if (verificar) {
                    void u.refetch();
                  } else {
                    setVerificar(true);
                  }
                }}
                disabled={verificar && u.isFetching}
                className="text-sm font-medium text-pulse-lime hover:underline"
              >
                Verificar nombre de usuario
              </button>

              {verificar && (
                <div
                  aria-live="polite"
                  className="mt-4 rounded-lg bg-pulse-elevated p-4 text-sm"
                >
                  {u.isPending || u.isFetching
                    ? "Verificando..."
                    : u.isError
                      ? u.error.message
                      : u.data.id === usuario.id
                        ? `Usuario encontrado: @${u.data.username}`
                        : "La consulta devolvió una cuenta diferente."}
                </div>
              )}

            </div>

          </div>

        </section>

        {/* ACCESOS RÁPIDOS */}
        <aside className="space-y-4">

          <h2 className="mb-5 font-titulo text-xl font-bold">
            Accesos rápidos
          </h2>

          {accesos.map((a) => (
            <Link
              key={a.ruta}
              to={a.ruta}
              className="group flex items-center gap-4 rounded-xl border border-pulse-border bg-pulse-surface p-4 transition-colors hover:border-pulse-lime"
            >

              <div className="grid size-12 shrink-0 place-items-center rounded-lg bg-pulse-elevated text-pulse-lime">
                <a.Icono className="size-6" />
              </div>

              <div className="min-w-0 flex-1">

                <p className="font-semibold">
                  {a.titulo}
                </p>

                <p className="mt-1 text-xs text-pulse-muted">
                  {a.descripcion}
                </p>

              </div>

              <IconoFlechaDerecha className="size-4 shrink-0 text-pulse-muted group-hover:text-pulse-lime" />

            </Link>
          ))}

          <button
            type="button"
            onClick={() => salir()}
            className="flex w-full items-center gap-4 rounded-xl border border-pulse-border bg-pulse-surface p-4 text-left transition-colors hover:border-red-400"
          >

            <div className="grid size-12 shrink-0 place-items-center rounded-lg bg-red-500/10 text-red-400">
              <IconoSalir className="size-6" />
            </div>

            <div>
              <p className="font-semibold text-red-400">
                Cerrar sesión
              </p>

              <p className="mt-1 text-xs text-pulse-muted">
                Salir de tu cuenta.
              </p>
            </div>

          </button>

        </aside>

      </div>

    </div>
  );
}

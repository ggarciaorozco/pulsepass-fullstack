
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router";

import { listarEventosAdmin } from "../api/catalogo";
import { Campo } from "../componentes/Campo";
import { Selector } from "../componentes/Selector";
import { Badge } from "../componentes/Badge";
import { EnlaceBoton } from "../componentes/EnlaceBoton";
import { Cargando } from "../componentes/Cargando";
import { EstadoError } from "../componentes/EstadoError";

import {
  IconoCalendario,
  IconoTicket,
  IconoPulso,
  IconoFlechaDiagonal,
} from "../componentes/iconos";

import {
  ETIQUETA_ESTADO,
  ETIQUETA_CATEGORIA,
  normalizar,
  formatearFechaHora,
  esEventoProximo,
} from "../lib/formato";

import { imagenEvento } from "../lib/imagenes";
import { RUTAS } from "../lib/rutas";

export default function AdminEventos() {
  const [busqueda, setBusqueda] = useState("");
  const [estado, setEstado] = useState("");
  const [categoria, setCategoria] = useState("");
  const [orden, setOrden] = useState("proximos");
  const [fecha, setFecha] = useState("");

  const q = useQuery({
    queryKey: ["eventos", "admin"],
    queryFn: listarEventosAdmin,
    refetchInterval: 30000,
  });

  const todos = q.data ?? [];

  const publicados = todos.filter(
    (e) => e.status === "PUBLISHED",
  ).length;

  const borradores = todos.filter(
    (e) => e.status === "DRAFT",
  ).length;

  const proximos = todos.filter(
    (e) =>
      e.status === "PUBLISHED" &&
      esEventoProximo(e.eventDate),
  ).length;

  const indicadores = [
    {
      titulo: "Total de eventos",
      valor: todos.length,
      descripcion: "Eventos registrados",
      Icono: IconoCalendario,
    },
    {
      titulo: "Publicados",
      valor: publicados,
      descripcion: "Estado publicado",
      Icono: IconoPulso,
    },
    {
      titulo: "Borradores",
      valor: borradores,
      descripcion: "Pendientes de publicación",
      Icono: IconoTicket,
    },
    {
      titulo: "Próximos publicados",
      valor: proximos,
      descripcion: "Con fecha futura",
      Icono: IconoCalendario,
    },
  ];

  const distribucionCategorias = Object.entries(
    ETIQUETA_CATEGORIA,
  ).map(([clave, nombre]) => ({
    clave,
    nombre,
    cantidad: todos.filter(
      (e) => e.category === clave,
    ).length,
  }));

  const distribucionEstados = Object.entries(
    ETIQUETA_ESTADO,
  ).map(([clave, nombre]) => ({
    clave,
    nombre: clave === "PUBLISHED" ? "Publicado" : nombre,
    cantidad: todos.filter(
      (e) => e.status === clave,
    ).length,
  }));

  const coloresEstado: Record<string, string> = {
    DRAFT: "#A3A3A3",
    PUBLISHED: "#D8FA55",
    SOLD_OUT: "#FBBF24",
    CANCELLED: "#F87171",
    FINISHED: "#60A5FA",
  };

  const eventos = todos
    .filter((e) => {
      const texto = normalizar(
        `${e.name} ${e.eventCode} ${e.sede.name} ${e.sede.city}`,
      );

      return (
        texto.includes(normalizar(busqueda.trim())) &&
        (!estado || e.status === estado) &&
        (!categoria || e.category === categoria) &&
        (
          !fecha ||
          (fecha === "futuros" &&
            esEventoProximo(e.eventDate)) ||
          (fecha === "pasados" &&
            !esEventoProximo(e.eventDate))
        )
      );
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

  function limpiarFiltros() {
    setBusqueda("");
    setEstado("");
    setCategoria("");
    setFecha("");
    setOrden("proximos");
  }

  if (q.isPending) {
    return <Cargando mensaje="Cargando panel administrativo..." />;
  }

  if (q.isError) {
    return (
      <EstadoError
        mensaje={q.error.message}
        onReintentar={() => q.refetch()}
      />
    );
  }

  return (
    <div className="pp-panel space-y-10 pb-12">

      {/* ENCABEZADO */}
      <header className="flex flex-wrap items-end justify-between gap-5">

        <div>
          <p className="pp-kicker mb-3">
            Centro de administración
          </p>

          <h1 className="font-titulo text-4xl font-bold tracking-tight sm:text-5xl">
            Panel de control
            <span className="text-pulse-lime">.</span>
          </h1>

          <p className="mt-3 text-pulse-muted">
            Supervisa y administra todos los eventos de PulsePass.
          </p>
        </div>

        <EnlaceBoton to={RUTAS.adminNuevo}>
          + Crear evento
        </EnlaceBoton>

      </header>

      {/* INDICADORES */}
      <section
        aria-label="Indicadores generales"
        className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >

        {indicadores.map((item) => (
          <article
            key={item.titulo}
            className="pp-stat-card"
          >

            <div className="mb-5 flex items-center justify-between">

              <span className="text-sm text-pulse-muted">
                {item.titulo}
              </span>

              <div className="grid size-11 place-items-center rounded-xl bg-pulse-lime/10 text-pulse-lime">
                <item.Icono className="size-5" />
              </div>

            </div>

            <p className="font-titulo text-4xl font-bold">
              {item.valor}
            </p>

            <p className="mt-2 text-xs text-pulse-muted">
              {item.descripcion}
            </p>

          </article>
        ))}

      </section>

      {/* GRÁFICAS */}
      <section className="grid gap-6 lg:grid-cols-2">

        <article className="pp-dashboard-panel">

          <h2 className="font-titulo text-xl font-bold">
            Eventos por categoría
          </h2>

          <p className="mb-8 mt-2 text-sm text-pulse-muted">
            Distribución de la cartelera.
          </p>

          <div className="space-y-5">

            {distribucionCategorias.map((item) => {

              const porcentaje = todos.length
                ? (item.cantidad / todos.length) * 100
                : 0;

              return (
                <div key={item.clave}>

                  <div className="mb-2 flex justify-between gap-3 text-sm">

                    <span>{item.nombre}</span>

                    <span className="text-pulse-muted">
                      {item.cantidad} · {porcentaje.toFixed(0)}%
                    </span>

                  </div>

                  <div className="pp-chart-track">

                    <div
                      className="pp-chart-fill"
                      style={{ width: `${porcentaje}%` }}
                    />

                  </div>

                </div>
              );
            })}

          </div>

        </article>

        <article className="pp-dashboard-panel">

          <h2 className="font-titulo text-xl font-bold">
            Estado de los eventos
          </h2>

          <p className="mb-8 mt-2 text-sm text-pulse-muted">
            Situación actual de los eventos registrados.
          </p>

          <div className="space-y-5">

            {distribucionEstados.map((item) => {

              const porcentaje = todos.length
                ? (item.cantidad / todos.length) * 100
                : 0;

              return (
                <div key={item.clave}>

                  <div className="mb-2 flex justify-between gap-3 text-sm">

                    <span>{item.nombre}</span>

                    <span className="text-pulse-muted">
                      {item.cantidad} · {porcentaje.toFixed(0)}%
                    </span>

                  </div>

                  <div className="pp-chart-track">

                    <div
                      className="pp-chart-fill"
                      style={{
                        width: `${porcentaje}%`,
                        backgroundColor:
                          coloresEstado[item.clave] ?? "#A3A3A3",
                      }}
                    />

                  </div>

                </div>
              );
            })}

          </div>

        </article>

      </section>

      {/* GESTIÓN DE EVENTOS */}
      <section className="pp-dashboard-panel">

        <header className="mb-6">

          <h2 className="font-titulo text-2xl font-bold">
            Gestión de eventos
          </h2>

          <p className="mt-2 text-sm text-pulse-muted">
            Encuentra y administra los eventos de la plataforma.
          </p>

        </header>

        {/* FILTROS */}
        <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

          <Campo
            etiqueta="Buscar evento"
            type="search"
            placeholder="Nombre, código o sede"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            className="sm:col-span-2 xl:col-span-4"
          />

          <Selector
            etiqueta="Estado"
            value={estado}
            onChange={(e) => setEstado(e.target.value)}
          >
            <option value="">Todos los estados</option>

            {Object.entries(ETIQUETA_ESTADO).map(
              ([clave, nombre]) => (
                <option key={clave} value={clave}>
                  {clave === "PUBLISHED" ? "Publicado" : nombre}
                </option>
              ),
            )}

          </Selector>

          <Selector
            etiqueta="Categoría"
            value={categoria}
            onChange={(e) => setCategoria(e.target.value)}
          >
            <option value="">Todas las categorías</option>

            {Object.entries(ETIQUETA_CATEGORIA).map(
              ([clave, nombre]) => (
                <option key={clave} value={clave}>
                  {nombre}
                </option>
              ),
            )}

          </Selector>

          <Selector
            etiqueta="Fecha"
            value={fecha}
            onChange={(e) => setFecha(e.target.value)}
          >
            <option value="">Todas las fechas</option>
            <option value="futuros">Eventos futuros</option>
            <option value="pasados">Eventos pasados</option>
          </Selector>

          <Selector
            etiqueta="Ordenar por"
            value={orden}
            onChange={(e) => setOrden(e.target.value)}
          >
            <option value="proximos">Fecha ascendente</option>
            <option value="recientes">Fecha descendente</option>
            <option value="nombre">Nombre A-Z</option>
          </Selector>

        </div>

        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">

          <p role="status" className="text-sm text-pulse-muted">
            Mostrando {eventos.length} de {todos.length} eventos
          </p>

          <button
            type="button"
            onClick={limpiarFiltros}
            className="text-sm font-medium text-pulse-lime hover:underline"
          >
            Limpiar filtros
          </button>

        </div>

        {/* RESULTADOS */}
        {eventos.length === 0 ? (

          <div className="rounded-xl border border-dashed border-pulse-border px-6 py-14 text-center">

            <IconoCalendario className="mx-auto mb-4 size-10 text-pulse-muted" />

            <h3 className="font-titulo text-xl font-bold">
              No se encontraron eventos
            </h3>

            <p className="mt-2 text-sm text-pulse-muted">
              Crea un evento o modifica los filtros de búsqueda.
            </p>

            <button
              type="button"
              onClick={limpiarFiltros}
              className="mt-5 text-sm text-pulse-lime hover:underline"
            >
              Restablecer filtros
            </button>

          </div>

        ) : (

          <div className="overflow-x-auto">

            <table className="pp-admin-table">

              <thead>
                <tr>
                  <th scope="col">Evento</th>
                  <th scope="col">Estado</th>
                  <th scope="col">Fecha y hora</th>
                  <th scope="col">Sede</th>
                  <th scope="col">Acciones</th>
                </tr>
              </thead>

              <tbody>

                {eventos.map((e) => (

                  <tr key={e.eventCode}>

                    <td>

                      <div className="flex min-w-56 items-center gap-4">

                        <img
                          src={imagenEvento(e.category)}
                          alt=""
                          loading="lazy"
                          className="size-16 shrink-0 rounded-lg object-cover"
                        />

                        <div className="min-w-0">

                          <p className="font-semibold">
                            {e.name}
                          </p>

                          <p className="mt-1 text-xs text-pulse-muted">
                            {ETIQUETA_CATEGORIA[e.category]}
                          </p>

                          <p className="mt-1 font-mono text-xs text-pulse-muted">
                            {e.eventCode}
                          </p>

                        </div>

                      </div>

                    </td>

                    <td>

                      <Badge tono={e.status}>
                        {e.status === "PUBLISHED"
                          ? "Publicado"
                          : ETIQUETA_ESTADO[e.status]}
                      </Badge>

                      {!esEventoProximo(e.eventDate) && (
                        <p className="mt-2 text-xs text-pulse-muted">
                          Fecha pasada
                        </p>
                      )}

                    </td>

                    <td className="min-w-40">
                      {formatearFechaHora(e.eventDate)}
                    </td>

                    <td className="min-w-36">

                      <p>{e.sede.name}</p>

                      <p className="mt-1 text-xs text-pulse-muted">
                        {e.sede.city}
                      </p>

                    </td>

                    <td>

                      <div className="flex min-w-32 flex-col gap-3">

                        <Link
                          to={RUTAS.adminEvento(
                            encodeURIComponent(e.eventCode),
                          )}
                          className="inline-flex items-center gap-2 font-semibold text-pulse-lime hover:underline"
                        >
                          Gestionar
                          <IconoFlechaDiagonal className="size-4" />
                        </Link>

                        {e.status === "PUBLISHED" && (
                          <Link
                            to={RUTAS.evento(
                              encodeURIComponent(e.eventCode),
                            )}
                            className="text-xs text-pulse-muted hover:text-pulse-text"
                          >
                            Ver evento público
                          </Link>
                        )}

                      </div>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        )}

      </section>

    </div>
  );
}

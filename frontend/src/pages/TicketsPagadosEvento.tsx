import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { useQuery } from "@tanstack/react-query";
import { pagados } from "../api/operaciones";
import { obtenerEvento } from "../api/catalogo";
import { Campo } from "../componentes/Campo";
import { Boton } from "../componentes/Boton";
import { RUTAS } from "../lib/rutas";

const moneda = new Intl.NumberFormat("es-CO", {
  style: "currency",
  currency: "COP",
  maximumFractionDigits: 0,
});

const tipos = {
  GENERAL: "General",
  VIP: "VIP",
  BACKSTAGE: "Backstage",
  STUDENT: "Estudiante",
};

export default function TicketsPagadosEvento() {
  const { eventCode = "" } = useParams();

  const [input, setInput] = useState(eventCode);
  const [busqueda, setBusqueda] = useState("");
  const [estado, setEstado] = useState("TODOS");
  const [tipo, setTipo] = useState("TODOS");

  const nav = useNavigate();

  const q = useQuery({
    queryKey: ["pagados", eventCode],
    queryFn: () => pagados(eventCode),
    enabled: !!eventCode,
    refetchInterval: 15000,
  });

  const evento = useQuery({
    queryKey: ["evento", eventCode],
    queryFn: () => obtenerEvento(eventCode),
    enabled: !!eventCode,
  });

  const entradas = q.data ?? [];

  const total = entradas.length;

  const utilizadas = entradas.filter(
    (t) => t.status === "USED"
  ).length;

  const pendientes = entradas.filter(
    (t) => t.status === "PAID"
  ).length;

  const ingresos = entradas.reduce(
    (suma, t) => suma + t.price,
    0
  );

  const asistencia =
    total > 0 ? (utilizadas / total) * 100 : 0;

  const texto = busqueda.trim().toLowerCase();

  const filtradas = entradas
    .filter((t) => {
      const coincideBusqueda =
        t.ticketCode.toLowerCase().includes(texto) ||
        t.userEmail.toLowerCase().includes(texto);

      const coincideEstado =
        estado === "TODOS" || t.status === estado;

      const coincideTipo =
        tipo === "TODOS" || t.type === tipo;

      return (
        coincideBusqueda &&
        coincideEstado &&
        coincideTipo
      );
    })
    .sort(
      (a, b) =>
        new Date(b.purchaseDate).getTime() -
        new Date(a.purchaseDate).getTime()
    );

  const estadisticas = [
    {
      etiqueta: "Entradas vendidas",
      valor: total,
      detalle: "Pagadas y utilizadas",
    },
    {
      etiqueta: "Asistentes registrados",
      valor: utilizadas,
      detalle: "Ingresos confirmados",
    },
    {
      etiqueta: "Pendientes de ingreso",
      valor: pendientes,
      detalle: "Entradas sin utilizar",
    },
    {
      etiqueta: "Valor de entradas",
      valor: moneda.format(ingresos),
      detalle: "Importe registrado en el sistema",
    },
  ];

  return (
    <div className="space-y-8">

      {/* Encabezado */}

      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="pp-kicker">
            STAFF / CONTROL DE ACCESO
          </p>

          <h1 className="mt-2 text-4xl font-bold sm:text-5xl">
            Control de asistentes
            <span className="text-[#d8fa55]">.</span>
          </h1>

          <p className="mt-3 text-[#a3a3a3]">
            Supervisa las entradas y la asistencia
            de tus eventos.
          </p>
        </div>

        <Link
          to={RUTAS.validacion}
          className="rounded-xl bg-[#d8fa55] px-5 py-3
          font-semibold text-[#101010] transition
          hover:bg-[#b8db38]"
        >
          Validar entrada
        </Link>
      </header>

      {/* Consulta de evento */}

      <section className="pp-panel space-y-5">
        <div>
          <p className="pp-kicker">01 / EVENTO</p>

          <h2 className="mt-2 text-xl font-bold">
            Selecciona un evento
          </h2>

          <p className="mt-1 text-sm text-[#a3a3a3]">
            Introduce el código del evento que deseas
            consultar.
          </p>
        </div>

        <form
          className="flex flex-col gap-3 sm:flex-row sm:items-end"
          onSubmit={(e) => {
            e.preventDefault();

            const codigo = input.trim();

            if (!codigo) return;

            setBusqueda("");
            setEstado("TODOS");
            setTipo("TODOS");

            if (codigo === eventCode) {
              void q.refetch();
              void evento.refetch();
            } else {
              nav(RUTAS.ticketsPagados(codigo));
            }
          }}
        >
          <div className="flex-1">
            <Campo
              etiqueta="Código del evento"
              placeholder="Ej. CMF-2027"
              value={input}
              required
              onChange={(e) => setInput(e.target.value)}
            />
          </div>

          <Boton type="submit">
            Consultar evento
          </Boton>
        </form>

        {evento.data && (
          <div className="rounded-xl border border-[#343434]
          bg-[#252525] p-5">

            <p className="text-xs font-semibold text-[#d8fa55]">
              EVENTO SELECCIONADO
            </p>

            <h3 className="mt-2 text-2xl font-bold">
              {evento.data.name}
            </h3>

            <p className="mt-2 text-sm text-[#a3a3a3]">
              {evento.data.eventCode}
              {" · "}
              {evento.data.sede.city}
              {" · "}
              {evento.data.sede.name}
            </p>

            <p className="mt-2 text-sm">
              {new Date(
                evento.data.eventDate
              ).toLocaleString("es-CO")}
            </p>
          </div>
        )}
      </section>

      {!eventCode && (
        <div className="pp-panel py-14 text-center">
          <h2 className="text-xl font-bold">
            Consulta tus asistentes
          </h2>

          <p className="mt-2 text-[#a3a3a3]">
            Selecciona un evento para visualizar
            sus estadísticas y entradas.
          </p>
        </div>
      )}

      {eventCode && q.isPending && (
        <div role="status" className="pp-panel">
          Cargando entradas del evento...
        </div>
      )}

      {eventCode && q.isError && (
        <div className="pp-panel space-y-4">
          <p role="alert" className="text-red-400">
            {q.error.message}
          </p>

          <Boton onClick={() => void q.refetch()}>
            Reintentar
          </Boton>
        </div>
      )}

      {eventCode && q.isSuccess && (
        <>
          {/* Estadísticas */}

          <section>
            <div className="mb-4 flex flex-wrap items-center
            justify-between gap-3">

              <div>
                <p className="pp-kicker">
                  02 / ESTADÍSTICAS
                </p>

                <h2 className="mt-2 text-2xl font-bold">
                  Resumen del evento
                </h2>
              </div>

              <Boton
                onClick={() => void q.refetch()}
                disabled={q.isFetching}
              >
                {q.isFetching
                  ? "Actualizando..."
                  : "Actualizar datos"}
              </Boton>
            </div>

            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
              {estadisticas.map((item) => (
                <article
                  key={item.etiqueta}
                  className="pp-stat-card min-w-0"
                >
                  <p className="text-sm text-[#a3a3a3]">
                    {item.etiqueta}
                  </p>

                  <p className="mt-3 break-words text-xl
                  font-bold text-[#d8fa55] sm:text-2xl">
                    {item.valor}
                  </p>

                  <p className="mt-2 text-xs text-[#a3a3a3]">
                    {item.detalle}
                  </p>
                </article>
              ))}
            </div>

            <div className="pp-panel mt-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold">
                    Asistencia registrada
                  </h3>

                  <p className="mt-1 text-sm text-[#a3a3a3]">
                    {utilizadas} de {total} entradas utilizadas
                  </p>
                </div>

                <span className="text-3xl font-bold text-[#d8fa55]">
                  {asistencia.toFixed(1)}%
                </span>
              </div>

              <div
                role="progressbar"
                aria-label="Porcentaje de asistencia"
                aria-valuenow={asistencia}
                aria-valuemin={0}
                aria-valuemax={100}
                className="mt-5 h-3 overflow-hidden
                rounded-full bg-[#343434]"
              >
                <div
                  className="h-full rounded-full bg-[#d8fa55]
                  transition-all duration-500"
                  style={{ width: `${asistencia}%` }}
                />
              </div>

              <p className="mt-3 text-xs text-[#a3a3a3]">
                Actualización automática cada 15 segundos.
              </p>
            </div>
          </section>

          {/* Filtros */}

          <section className="pp-panel space-y-5">
            <div>
              <p className="pp-kicker">
                03 / ASISTENTES
              </p>

              <h2 className="mt-2 text-2xl font-bold">
                Listado de entradas
              </h2>
            </div>

            <div className="grid gap-3 md:grid-cols-3">
              <Campo
                etiqueta="Buscar entrada"
                placeholder="Código o correo electrónico"
                value={busqueda}
                onChange={(e) =>
                  setBusqueda(e.target.value)
                }
              />

              <label className="space-y-2 text-sm">
                <span>Estado</span>

                <select
                  value={estado}
                  onChange={(e) => setEstado(e.target.value)}
                  className="pp-staff-select"
                >
                  <option value="TODOS">Todos</option>
                  <option value="PAID">Pendientes</option>
                  <option value="USED">Utilizados</option>
                </select>
              </label>

              <label className="space-y-2 text-sm">
                <span>Tipo de entrada</span>

                <select
                  value={tipo}
                  onChange={(e) => setTipo(e.target.value)}
                  className="pp-staff-select"
                >
                  <option value="TODOS">Todos</option>
                  <option value="GENERAL">General</option>
                  <option value="VIP">VIP</option>
                  <option value="BACKSTAGE">Backstage</option>
                  <option value="STUDENT">Estudiante</option>
                </select>
              </label>
            </div>

            <div className="flex flex-wrap items-center
            justify-between gap-3">

              <p className="text-sm text-[#a3a3a3]">
                Mostrando {filtradas.length} de {total} entradas
              </p>

              <button
                type="button"
                className="text-sm text-[#d8fa55] hover:underline"
                onClick={() => {
                  setBusqueda("");
                  setEstado("TODOS");
                  setTipo("TODOS");
                }}
              >
                Limpiar filtros
              </button>
            </div>

            {/* Tabla */}

            {filtradas.length === 0 ? (
              <div className="py-12 text-center">
                <h3 className="font-semibold">
                  {total === 0
                    ? "No hay entradas vendidas"
                    : "No se encontraron resultados"}
                </h3>

                <p className="mt-2 text-sm text-[#a3a3a3]">
                  {total === 0
                    ? "Las entradas aparecerán cuando se registren compras."
                    : "Prueba cambiando los filtros."}
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="pp-staff-table">
                  <thead>
                    <tr>
                      <th scope="col">Entrada</th>
                      <th scope="col">Asistente</th>
                      <th scope="col">Tipo</th>
                      <th scope="col">Estado</th>
                      <th scope="col">Valor</th>
                      <th scope="col">Fecha de compra</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filtradas.map((t) => (
                      <tr key={t.ticketCode}>
                        <td>
                          <span className="font-mono text-xs
                          text-[#d8fa55]">
                            {t.ticketCode}
                          </span>
                        </td>

                        <td>{t.userEmail}</td>

                        <td>{tipos[t.type]}</td>

                        <td>
                          <span
                            className={`pp-staff-status ${
                              t.status === "USED"
                                ? "pp-staff-used"
                                : "pp-staff-pending"
                            }`}
                          >
                            {t.status === "USED"
                              ? "Utilizado"
                              : "Pendiente"}
                          </span>
                        </td>

                        <td>{moneda.format(t.price)}</td>

                        <td>
                          {new Date(
                            t.purchaseDate
                          ).toLocaleDateString("es-CO")}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </>
      )}
    </div>
  );
}

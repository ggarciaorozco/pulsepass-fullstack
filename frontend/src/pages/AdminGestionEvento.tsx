
import { useState } from "react";
import { useParams } from "react-router";
import {
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import { obtenerEvento, listarArtistas } from "../api/catalogo";
import { publicar, asociar, finalizar } from "../api/operaciones";

import { CodigoEvento } from "../componentes/CodigoEvento";
import { EnlaceBoton } from "../componentes/EnlaceBoton";
import { Boton } from "../componentes/Boton";
import { Badge } from "../componentes/Badge";
import { Selector } from "../componentes/Selector";
import { Modal } from "../componentes/Modal";

import {
  ETIQUETA_ESTADO,
  ETIQUETA_CATEGORIA,
  formatearFechaHora,
} from "../lib/formato";

import { imagenEvento } from "../lib/imagenes";
import { RUTAS } from "../lib/rutas";

export default function AdminGestionEvento() {
  const { eventCode = "" } = useParams();

  const [id, setId] = useState("");
  const [modal, setModal] = useState<
    "publicar" | "finalizar" | null
  >(null);

  const qc = useQueryClient();

  const q = useQuery({
    queryKey: ["evento", eventCode],
    queryFn: () => obtenerEvento(eventCode),
    refetchInterval: 30000,
  });

  const a = useQuery({
    queryKey: ["artistas"],
    queryFn: listarArtistas,
  });

  const actualizar = () => {
    void qc.invalidateQueries({ queryKey: ["evento", eventCode] });
    void qc.invalidateQueries({ queryKey: ["eventos"] });
  };

  const p = useMutation({
    mutationFn: () => publicar(eventCode),
    onSuccess: () => {
      setModal(null);
      actualizar();
    },
  });

  const f = useMutation({
    mutationFn: () => finalizar(eventCode),
    onSuccess: () => {
      setModal(null);
      actualizar();
    },
  });

  const m = useMutation({
    mutationFn: () => asociar(eventCode, Number(id)),
    onSuccess: () => {
      setId("");
      actualizar();
    },
  });

  const cerrarModal = () => {
    if (!p.isPending && !f.isPending) {
      setModal(null);
    }
  };

  if (q.isPending) {
    return <p className="p-8">Cargando evento...</p>;
  }

  if (q.isError) {
    return (
      <div className="space-y-4 p-8">
        <p role="alert">{q.error.message}</p>
        <Boton onClick={() => q.refetch()}>
          Reintentar
        </Boton>
      </div>
    );
  }

  const evento = q.data;

  const editable =
    evento.status !== "FINISHED" &&
    evento.status !== "CANCELLED";

  const puedeFinalizar =
    (evento.status === "PUBLISHED" ||
      evento.status === "SOLD_OUT") &&
    new Date(evento.eventDate).getTime() <= Date.now();

  const disponibles = a.data?.filter(
    (artista) =>
      !evento.artistas.some((x) => x.id === artista.id)
  );

  return (
    <div className="mx-auto max-w-6xl space-y-8">

      <EnlaceBoton
        variante="fantasma"
        to={RUTAS.adminEventos}
      >
        ← Volver al panel
      </EnlaceBoton>

      {/* CABECERA */}

      <section className="relative overflow-hidden rounded-3xl
                          border border-pulse-border">

        <img
          src={imagenEvento(evento.category)}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-black/80" />

        <div className="relative space-y-4 p-8 md:p-12">

          <p className="pp-kicker">
            ADMINISTRACIÓN / GESTIÓN DE EVENTOS
          </p>

          <div className="flex flex-wrap items-center gap-3">

            <Badge tono={evento.status}>
              {ETIQUETA_ESTADO[evento.status]}
            </Badge>

            <CodigoEvento codigo={evento.eventCode} />

          </div>

          <h1 className="text-4xl font-bold text-white md:text-5xl">
            {evento.name}
          </h1>

          <p className="text-pulse-muted">
            {ETIQUETA_CATEGORIA[evento.category]}
            {" · "}
            {evento.sede.city}
          </p>

        </div>

      </section>

      <div className="grid items-start gap-6 lg:grid-cols-3">

        <div className="space-y-6 lg:col-span-2">

          {/* INFORMACIÓN */}

          <section className="pp-dashboard-panel space-y-5 p-6">

            <p className="pp-kicker">01 / INFORMACIÓN</p>

            <h2 className="text-xl font-bold">
              Detalles del evento
            </h2>

            <p className="text-pulse-muted">
              {evento.description || "Sin descripción."}
            </p>

            <div className="grid gap-4 sm:grid-cols-2">

              <div className="rounded-xl bg-pulse-bg p-4">
                <p className="text-xs text-pulse-muted">
                  FECHA DE INICIO
                </p>
                <p className="mt-2 font-semibold">
                  {formatearFechaHora(evento.eventDate)}
                </p>
              </div>

              <div className="rounded-xl bg-pulse-bg p-4">
                <p className="text-xs text-pulse-muted">
                  FECHA DE FINALIZACIÓN
                </p>
                <p className="mt-2 font-semibold">
                  {evento.endDate
                    ? formatearFechaHora(evento.endDate)
                    : "No registrada"}
                </p>
              </div>

              <div className="rounded-xl bg-pulse-bg p-4">
                <p className="text-xs text-pulse-muted">SEDE</p>
                <p className="mt-2 font-semibold">
                  {evento.sede.name}
                </p>
              </div>

              <div className="rounded-xl bg-pulse-bg p-4">
                <p className="text-xs text-pulse-muted">
                  EDAD MÍNIMA
                </p>
                <p className="mt-2 font-semibold">
                  {evento.minimumAge} años
                </p>
              </div>

            </div>

          </section>

          {/* ARTISTAS */}

          <section className="pp-dashboard-panel space-y-5 p-6">

            <p className="pp-kicker">02 / PROGRAMACIÓN</p>

            <h2 className="text-xl font-bold">
              Artistas asociados ({evento.artistas.length})
            </h2>

            {evento.artistas.length === 0 && (
              <p className="text-sm text-pulse-muted">
                Todavía no hay artistas asociados.
              </p>
            )}

            {evento.artistas.map((x) => (
              <div
                key={x.id}
                className="flex items-center gap-4 rounded-xl
                           border border-pulse-border p-4"
              >
                <div className="flex h-12 w-12 items-center
                                justify-center rounded-full
                                bg-pulse-lime font-bold text-black">
                  {x.stageName.slice(0, 2).toUpperCase()}
                </div>

                <div>
                  <p className="font-semibold">{x.stageName}</p>
                  <p className="text-sm text-pulse-muted">
                    {x.genre || "Artista"}
                  </p>
                </div>
              </div>
            ))}

            {editable && (
              <div className="space-y-3">

                <Selector
                  etiqueta="Asociar nuevo artista"
                  value={id}
                  disabled={a.isPending || a.isError}
                  onChange={(e) => setId(e.target.value)}
                >
                  <option value="">Selecciona un artista</option>

                  {disponibles?.map((x) => (
                    <option key={x.id} value={x.id}>
                      {x.stageName}
                    </option>
                  ))}
                </Selector>

                {a.isError && (
                  <button
                    className="text-red-400"
                    onClick={() => a.refetch()}
                  >
                    Reintentar carga de artistas
                  </button>
                )}

                <Boton
                  disabled={!id || m.isPending}
                  cargando={m.isPending}
                  onClick={() => m.mutate()}
                >
                  Asociar artista
                </Boton>

              </div>
            )}

            {m.isError && (
              <p role="alert" className="text-red-400">
                {m.error.message}
              </p>
            )}

            {m.isSuccess && (
              <p role="status" className="text-pulse-lime">
                Artista asociado correctamente.
              </p>
            )}

          </section>

        </div>

        {/* PANEL DE ACCIONES */}

        <aside className="pp-dashboard-panel space-y-5 p-6
                          lg:sticky lg:top-24">

          <p className="pp-kicker">03 / CONTROL</p>

          <h2 className="text-xl font-bold">
            Estado del evento
          </h2>

          <Badge tono={evento.status}>
            {ETIQUETA_ESTADO[evento.status]}
          </Badge>

          {evento.status === "DRAFT" && (
            <>
              <p className="text-sm text-pulse-muted">
                El evento está en borrador y todavía no es público.
              </p>

              <Boton
                onClick={() => {
                  p.reset();
                  setModal("publicar");
                }}
              >
                Publicar evento
              </Boton>
            </>
          )}

          {(evento.status === "PUBLISHED" ||
            evento.status === "SOLD_OUT") && (
            <>
              <p className="text-sm text-pulse-muted">
                {evento.endDate
                  ? "La finalización automática está habilitada."
                  : "Este evento no tiene fecha de finalización registrada."}
              </p>

              <Boton
                variante="secundario"
                disabled={!puedeFinalizar}
                onClick={() => {
                  f.reset();
                  setModal("finalizar");
                }}
              >
                Finalizar evento
              </Boton>

              {!puedeFinalizar && (
                <p className="text-xs text-pulse-muted">
                  Solo puedes finalizar eventos que ya hayan comenzado.
                </p>
              )}
            </>
          )}

          {evento.status === "FINISHED" && (
            <div className="rounded-xl border border-blue-500/30
                            bg-blue-500/10 p-4">
              <p className="font-semibold text-blue-400">
                Evento finalizado
              </p>
              <p className="mt-2 text-sm text-pulse-muted">
                El historial del evento y sus entradas se conserva.
              </p>
            </div>
          )}

          {evento.status === "CANCELLED" && (
            <p className="text-sm text-red-400">
              Este evento ha sido cancelado.
            </p>
          )}

          <div className="border-t border-pulse-border pt-4">
            <EnlaceBoton
              variante="secundario"
              to={RUTAS.ticketsPagados(eventCode)}
            >
              Consultar entradas pagadas
            </EnlaceBoton>
          </div>

        </aside>

      </div>

      {/* CONFIRMACIÓN */}

      <Modal
        abierto={modal !== null}
        titulo={
          modal === "publicar"
            ? "Publicar evento"
            : "Finalizar evento"
        }
        onCerrar={cerrarModal}
      >

        <div className="space-y-4">

          <p>
            {modal === "publicar"
              ? "¿Confirmas que deseas publicar este evento?"
              : "¿Confirmas que el evento ya terminó? Esta acción cambiará su estado a finalizado."}
          </p>

          {modal === "finalizar" && (
            <p className="text-sm text-pulse-muted">
              El evento dejará de aparecer en la cartelera activa.
              Sus entradas e historial no serán eliminados.
              Esta acción no se puede revertir desde el panel.
            </p>
          )}

          {modal === "publicar" && p.isError && (
            <p role="alert" className="text-red-400">
              {p.error.message}
            </p>
          )}

          {modal === "finalizar" && f.isError && (
            <p role="alert" className="text-red-400">
              {f.error.message}
            </p>
          )}

          <div className="flex flex-wrap gap-3">

            <Boton
              cargando={p.isPending || f.isPending}
              disabled={p.isPending || f.isPending}
              onClick={() => {
                if (modal === "publicar") p.mutate();
                if (modal === "finalizar") f.mutate();
              }}
            >
              Confirmar
            </Boton>

            <Boton
              variante="secundario"
              disabled={p.isPending || f.isPending}
              onClick={cerrarModal}
            >
              Volver
            </Boton>

          </div>

        </div>

      </Modal>

    </div>
  );
}


import { useState } from "react";
import {
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import { useNavigate } from "react-router";
import { listarSedes, Categoria } from "../api/catalogo";
import { crear, EventoForm } from "../api/operaciones";
import { Campo } from "../componentes/Campo";
import { Selector } from "../componentes/Selector";
import { Boton } from "../componentes/Boton";
import { EnlaceBoton } from "../componentes/EnlaceBoton";
import { ETIQUETA_CATEGORIA } from "../lib/formato";
import { RUTAS } from "../lib/rutas";

export default function AdminCrearEvento() {
  const nav = useNavigate();
  const qc = useQueryClient();

  const [inicio, setInicio] = useState("");
  const [fin, setFin] = useState("");
  const [errores, setErrores] = useState<Record<string, string>>({});

  const q = useQuery({
    queryKey: ["sedes"],
    queryFn: listarSedes,
  });

  const m = useMutation({
    mutationFn: crear,
    onSuccess: (e) => {
      void qc.invalidateQueries({ queryKey: ["eventos"] });
      nav(RUTAS.adminEvento(e.eventCode));
    },
  });

  return (
    <div className="mx-auto max-w-4xl space-y-8">

      <EnlaceBoton
        variante="fantasma"
        to={RUTAS.adminEventos}
      >
        ← Volver al panel
      </EnlaceBoton>

      <header>
        <p className="pp-kicker">ADMINISTRACIÓN / EVENTOS</p>

        <h1 className="mt-3 text-4xl font-bold md:text-5xl">
          Crear evento<span className="text-pulse-lime">.</span>
        </h1>

        <p className="mt-3 text-pulse-muted">
          Configura una nueva experiencia para la comunidad PulsePass.
        </p>
      </header>

      <form
        className="space-y-6"
        onSubmit={(e) => {
          e.preventDefault();

          const datos = Object.fromEntries(
            new FormData(e.currentTarget)
          );

          const resultado = EventoForm.safeParse(datos);

          setErrores({});
          m.reset();

          if (!resultado.success) {
            const nuevosErrores: Record<string, string> = {};

            for (const issue of resultado.error.issues) {
              nuevosErrores[String(issue.path[0])] = issue.message;
            }

            setErrores(nuevosErrores);
            return;
          }

          m.mutate(resultado.data);
        }}
      >

        {/* INFORMACIÓN GENERAL */}

        <section className="pp-dashboard-panel space-y-5 p-6">

          <div>
            <p className="pp-kicker">01 / INFORMACIÓN</p>
            <h2 className="mt-2 text-xl font-bold">
              Información general
            </h2>
            <p className="mt-1 text-sm text-pulse-muted">
              Define la identidad del evento.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">

            <Campo
              etiqueta="Código del evento"
              name="eventCode"
              placeholder="CARIBBEAN-FEST-2027"
              maxLength={50}
              error={errores.eventCode}
              required
            />

            <Selector
              etiqueta="Categoría"
              name="category"
              error={errores.category}
            >
              {Categoria.options.map((x) => (
                <option key={x} value={x}>
                  {ETIQUETA_CATEGORIA[x]}
                </option>
              ))}
            </Selector>

          </div>

          <Campo
            etiqueta="Nombre del evento"
            name="name"
            placeholder="Nombre de la experiencia"
            maxLength={200}
            error={errores.name}
            required
          />

          <div className="space-y-2">
            <label
              htmlFor="descripcion-evento"
              className="text-sm font-medium"
            >
              Descripción
            </label>

            <textarea
              id="descripcion-evento"
              name="description"
              maxLength={1000}
              rows={5}
              placeholder="Describe qué podrán disfrutar los asistentes..."
              className="w-full rounded-xl border border-pulse-border
                         bg-pulse-bg p-4 text-pulse-text
                         outline-none focus:border-pulse-lime"
            />

            <p className="text-xs text-pulse-muted">
              Máximo 1000 caracteres.
            </p>

            {errores.description && (
              <p role="alert" className="text-sm text-red-400">
                {errores.description}
              </p>
            )}
          </div>

        </section>

        {/* FECHAS DEL EVENTO */}

        <section className="pp-dashboard-panel space-y-5 p-6">

          <div>
            <p className="pp-kicker">02 / PROGRAMACIÓN</p>
            <h2 className="mt-2 text-xl font-bold">
              Fecha y duración
            </h2>
            <p className="mt-1 text-sm text-pulse-muted">
              Define cuándo comienza y termina el evento.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">

            <Campo
              etiqueta="Fecha y hora de inicio"
              name="eventDate"
              type="datetime-local"
              value={inicio}
              onChange={(e) => setInicio(e.target.value)}
              error={errores.eventDate}
              required
            />

            <Campo
              etiqueta="Fecha y hora de finalización"
              name="endDate"
              type="datetime-local"
              value={fin}
              min={inicio || undefined}
              onChange={(e) => setFin(e.target.value)}
              error={errores.endDate}
              required
            />

          </div>

          <div className="rounded-xl border border-pulse-border
                          bg-pulse-bg p-4">

            <p className="text-sm font-medium text-pulse-lime">
              Finalización automática
            </p>

            <p className="mt-1 text-sm text-pulse-muted">
              PulsePass actualizará automáticamente el estado
              del evento cuando alcance su fecha de finalización.
            </p>

          </div>

        </section>

        {/* UBICACIÓN Y RESTRICCIONES */}

        <section className="pp-dashboard-panel space-y-5 p-6">

          <div>
            <p className="pp-kicker">03 / LOGÍSTICA</p>
            <h2 className="mt-2 text-xl font-bold">
              Ubicación y restricciones
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2">

            <Selector
              etiqueta="Sede del evento"
              name="venueCode"
              error={errores.venueCode}
              disabled={q.isPending || q.isError}
              required
            >
              <option value="">
                {q.isPending ? "Cargando sedes..." : "Selecciona una sede"}
              </option>

              {q.data?.map((s) => (
                <option value={s.code} key={s.code}>
                  {s.name} — {s.city}
                </option>
              ))}
            </Selector>

            <Campo
              etiqueta="Edad mínima"
              name="minimumAge"
              type="number"
              min={0}
              max={120}
              defaultValue={0}
              error={errores.minimumAge}
              required
            />

          </div>

          {q.isError && (
            <button
              type="button"
              className="text-sm text-red-400"
              onClick={() => q.refetch()}
            >
              Error al cargar sedes. Reintentar
            </button>
          )}

        </section>

        {/* ACCIONES */}

        {m.isError && (
          <p
            role="alert"
            className="rounded-xl border border-red-500/30
                       bg-red-500/10 p-4 text-red-400"
          >
            {m.error.message}
          </p>
        )}

        <div className="pp-dashboard-panel flex flex-wrap
                        items-center justify-between gap-4 p-6">

          <div>
            <p className="font-semibold">
              Guardar como borrador
            </p>
            <p className="text-sm text-pulse-muted">
              El evento no será visible públicamente hasta publicarlo.
            </p>
          </div>

          <Boton
            type="submit"
            disabled={!q.data?.length || m.isPending}
            cargando={m.isPending}
          >
            Crear evento →
          </Boton>

        </div>

      </form>
    </div>
  );
}

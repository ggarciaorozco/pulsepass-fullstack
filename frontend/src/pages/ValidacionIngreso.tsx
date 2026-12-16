
import { useState } from "react";
import { Link } from "react-router";

import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import { ticket, usar } from "../api/operaciones";
import { Campo } from "../componentes/Campo";
import { Boton } from "../componentes/Boton";
import { EscanerQR } from "../componentes/EscanerQR";
import { RUTAS } from "../lib/rutas";

type Modo = "QR" | "MANUAL";

const moneda = new Intl.NumberFormat("es-CO", {
  style: "currency",
  currency: "COP",
  maximumFractionDigits: 0,
});

const estados = {
  PAID: "Entrada pagada",
  USED: "Entrada ya utilizada",
  CANCELLED: "Entrada cancelada",
  RESERVED: "Entrada reservada",
};

export default function ValidacionIngreso() {
  const [modo, setModo] = useState<Modo>("QR");
  const [input, setInput] = useState("");
  const [code, setCode] = useState("");
  const [errorCodigo, setErrorCodigo] = useState("");

  const queryClient = useQueryClient();

  const q = useQuery({
    queryKey: ["ticket", code],
    queryFn: () => ticket(code),
    enabled: !!code,
    retry: false,
    staleTime: 0,
  });

  const m = useMutation({
    mutationFn: (codigo: string) => usar(codigo),

    onSuccess: (entrada) => {
      queryClient.setQueryData(
        ["ticket", entrada.ticketCode],
        entrada
      );

      void queryClient.invalidateQueries({
        queryKey: ["ticket", entrada.ticketCode],
      });

      void queryClient.invalidateQueries({
        queryKey: ["pagados", entrada.eventCode],
      });

      void queryClient.invalidateQueries({
        queryKey: ["tickets"],
      });
    },

    onError: () => {
      void q.refetch();
    },
  });

  const buscar = (valor: string) => {
    if (m.isPending) return;

    const codigo = valor.trim().toUpperCase();

    m.reset();
    setErrorCodigo("");

    if (!/^[A-Z0-9_-]{1,100}$/.test(codigo)) {
      setCode("");
      setErrorCodigo(
        "El código de entrada no es válido."
      );
      return;
    }

    setInput(codigo);
    setCode(codigo);

    if (codigo === code) {
      void q.refetch();
    }
  };

  const reiniciar = () => {
    if (m.isPending) return;

    m.reset();
    setCode("");
    setInput("");
    setErrorCodigo("");
  };

  const entrada = m.data ?? q.data;

  const puedeValidar =
    q.isSuccess &&
    !q.isFetching &&
    entrada?.status === "PAID" &&
    !m.isPending &&
    !m.isSuccess;

  return (
    <div className="mx-auto max-w-5xl space-y-8">

      <header className="flex flex-wrap items-end
      justify-between gap-4">

        <div>
          <p className="pp-kicker">
            STAFF / CONTROL DE ACCESO
          </p>

          <h1 className="mt-2 text-4xl font-bold
          sm:text-5xl">
            Validar ingreso
            <span className="text-[#d8fa55]">.</span>
          </h1>

          <p className="mt-3 text-[#a3a3a3]">
            Escanea una entrada o introduce su código
            para verificar el acceso.
          </p>
        </div>

        <Link
          to={RUTAS.ticketsPagados()}
          className="rounded-xl border border-[#343434]
          px-5 py-3 text-sm font-semibold
          hover:bg-[#252525]"
        >
          Control de asistentes
        </Link>
      </header>

      <div className="grid items-start gap-6 lg:grid-cols-2">

        {/* Métodos de búsqueda */}

        <section className="pp-panel space-y-5">

          <p className="pp-kicker">
            01 / IDENTIFICAR ENTRADA
          </p>

          <div className="grid grid-cols-2 gap-2">

            <button
              type="button"
              disabled={m.isPending}
              aria-pressed={modo === "QR"}
              onClick={() => {
                reiniciar();
                setModo("QR");
              }}
              className={`pp-scan-tab ${
                modo === "QR"
                  ? "pp-scan-tab-active"
                  : ""
              }`}
            >
              Escanear QR
            </button>

            <button
              type="button"
              disabled={m.isPending}
              aria-pressed={modo === "MANUAL"}
              onClick={() => {
                reiniciar();
                setModo("MANUAL");
              }}
              className={`pp-scan-tab ${
                modo === "MANUAL"
                  ? "pp-scan-tab-active"
                  : ""
              }`}
            >
              Código manual
            </button>
          </div>

          {modo === "QR" && !code && (
            <EscanerQR onDetectado={buscar} />
          )}

          {modo === "QR" && code && (
            <div className="rounded-xl border
            border-[#343434] bg-[#252525] p-6
            text-center">

              <p className="font-semibold text-[#d8fa55]">
                Código detectado
              </p>

              <p className="mt-3 break-all font-mono text-sm">
                {code}
              </p>

              <button
                type="button"
                disabled={m.isPending}
                onClick={reiniciar}
                className="mt-4 text-sm text-[#d8fa55]
                hover:underline"
              >
                Escanear otra entrada
              </button>
            </div>
          )}

          {modo === "MANUAL" && (
            <form
              className="space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                buscar(input);
              }}
            >
              <Campo
                etiqueta="Código de entrada"
                placeholder="TKT-XXXXXXXXXXXX"
                value={input}
                required
                disabled={m.isPending}
                onChange={(e) =>
                  setInput(e.target.value)
                }
              />

              <Boton
                type="submit"
                disabled={m.isPending}
              >
                Buscar entrada
              </Boton>
            </form>
          )}

          {errorCodigo && (
            <p role="alert" className="text-sm text-red-400">
              {errorCodigo}
            </p>
          )}

          <div className="rounded-xl bg-[#252525] p-4">
            <p className="text-sm font-semibold">
              Validación segura
            </p>

            <p className="mt-2 text-xs leading-relaxed
            text-[#a3a3a3]">
              Escanear un código no consume la entrada.
              Debes confirmar el ingreso después de
              verificar los datos del asistente.
            </p>
          </div>
        </section>

        {/* Resultado */}

        <section className="pp-panel space-y-5">

          <p className="pp-kicker">
            02 / RESULTADO DE VALIDACIÓN
          </p>

          {!code && (
            <div className="py-16 text-center">

              <p className="text-xl font-semibold">
                Esperando una entrada
              </p>

              <p className="mt-3 text-sm text-[#a3a3a3]">
                La información aparecerá aquí después
                de consultar un código.
              </p>
            </div>
          )}

          {code && q.isPending && (
            <p role="status" className="py-12 text-center">
              Consultando entrada...
            </p>
          )}

          {code && q.isError && !m.isSuccess && (
            <div
              role="alert"
              className="pp-validation-error"
            >
              <h2 className="text-xl font-bold">
                No se pudo consultar la entrada
              </h2>

              <p className="mt-2 text-sm">
                {q.error.message}
              </p>
            </div>
          )}

          {m.isSuccess && (
            <div
              role="status"
              className="pp-validation-success"
            >
              <div className="pp-validation-symbol">
                ✓
              </div>

              <h2 className="mt-3 text-2xl font-bold">
                Ingreso autorizado
              </h2>

              <p className="mt-2 text-sm">
                La entrada fue utilizada correctamente.
              </p>
            </div>
          )}

          {m.isError && (
            <div
              role="alert"
              className="pp-validation-error"
            >
              <h2 className="text-xl font-bold">
                Ingreso rechazado
              </h2>

              <p className="mt-2 text-sm">
                {m.error.message}
              </p>
            </div>
          )}

          {entrada && (q.isSuccess || m.isSuccess) && (
            <>

              {!m.isSuccess && !m.isError && (
                <div
                  className={
                    entrada.status === "PAID"
                      ? "pp-validation-ready"
                      : "pp-validation-error"
                  }
                >
                  <h2 className="text-xl font-bold">
                    {estados[entrada.status]}
                  </h2>

                  <p className="mt-2 text-sm">
                    {entrada.status === "PAID"
                      ? "Verifica los datos antes de confirmar el ingreso."
                      : "Esta entrada no permite registrar un nuevo ingreso."}
                  </p>
                </div>
              )}

              <div className="rounded-xl border
              border-[#343434] p-5">

                <p className="text-xs font-semibold
                text-[#a3a3a3]">
                  INFORMACIÓN DE LA ENTRADA
                </p>

                <h3 className="mt-3 text-2xl font-bold">
                  {entrada.eventName}
                </h3>

                <dl className="mt-5 space-y-4 text-sm">

                  {[
                    ["Código", entrada.ticketCode],
                    ["Asistente", entrada.userEmail],
                    ["Tipo", entrada.type],
                    ["Estado", estados[entrada.status]],
                    ["Valor", moneda.format(entrada.price)],
                    [
                      "Fecha del evento",
                      new Date(
                        entrada.eventDate
                      ).toLocaleString("es-CO"),
                    ],
                  ].map(([etiqueta, valor]) => (
                    <div
                      key={etiqueta}
                      className="flex flex-wrap
                      justify-between gap-2"
                    >
                      <dt className="text-[#a3a3a3]">
                        {etiqueta}
                      </dt>

                      <dd className="break-all font-medium">
                        {valor}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              {entrada.status === "PAID" && (
                <div className="space-y-3">

                  <button
                    type="button"
                    disabled={!puedeValidar}
                    onClick={() =>
                      m.mutate(entrada.ticketCode)
                    }
                    className="w-full rounded-xl
                    bg-[#d8fa55] px-5 py-4 font-bold
                    text-[#101010] hover:bg-[#b8db38]
                    disabled:cursor-not-allowed
                    disabled:opacity-50"
                  >
                    {m.isPending
                      ? "Validando ingreso..."
                      : "Confirmar ingreso"}
                  </button>

                  <p className="text-center text-xs
                  text-[#a3a3a3]">
                    Esta acción cambia permanentemente
                    el estado de la entrada a USED.
                  </p>
                </div>
              )}
            </>
          )}

          {code && !m.isPending && (
            <button
              type="button"
              onClick={reiniciar}
              className="w-full rounded-xl border
              border-[#343434] px-5 py-3
              font-semibold hover:bg-[#252525]"
            >
              Consultar otra entrada
            </button>
          )}
        </section>
      </div>
    </div>
  );
}

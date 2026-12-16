
import { useEffect, useRef, useState } from "react";
import { BrowserQRCodeReader } from "@zxing/browser";
import type { IScannerControls } from "@zxing/browser";
import { Boton } from "./Boton";

interface EscanerQRProps {
  onDetectado: (codigo: string) => void;
}

export function EscanerQR({
  onDetectado,
}: EscanerQRProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  const callbackRef = useRef(onDetectado);

  const [activo, setActivo] = useState(false);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    callbackRef.current = onDetectado;
  }, [onDetectado]);

  useEffect(() => {
    if (!activo) return;

    let cancelado = false;
    let detectado = false;

    let controles: IScannerControls | undefined;

    const lector = new BrowserQRCodeReader();

    const detenerVideo = () => {
      const video = videoRef.current;

      if (video?.srcObject instanceof MediaStream) {
        video.srcObject
          .getTracks()
          .forEach((track) => track.stop());

        video.srcObject = null;
      }
    };

    const iniciar = async () => {
      setError("");
      setCargando(true);

      try {
        if (!window.isSecureContext) {
          throw new Error(
            "La cámara requiere HTTPS o localhost."
          );
        }

        if (!navigator.mediaDevices?.getUserMedia) {
          throw new Error(
            "El navegador no permite acceder a la cámara."
          );
        }

        const video = videoRef.current;

        if (!video) {
          throw new Error(
            "No se pudo inicializar el video."
          );
        }

        controles = await lector.decodeFromConstraints(
          {
            audio: false,
            video: {
              facingMode: { ideal: "environment" },
              width: { ideal: 1280 },
              height: { ideal: 720 },
            },
          },
          video,
          (resultado, _error, control) => {
            if (cancelado || detectado) {
              return;
            }

            if (resultado) {
              detectado = true;

              const codigo = resultado.getText().trim();

              control.stop();

              setActivo(false);

              callbackRef.current(codigo);
            }
          }
        );

        if (cancelado || detectado) {
          controles.stop();
        }

      } catch (e) {
        if (!cancelado) {
          if (
            e instanceof Error &&
            e.name === "NotAllowedError"
          ) {
            setError(
              "Permiso de cámara denegado. " +
              "Autoriza el acceso o utiliza el código manual."
            );
          } else if (
            e instanceof Error &&
            e.name === "NotFoundError"
          ) {
            setError(
              "No se encontró una cámara disponible."
            );
          } else {
            setError(
              e instanceof Error
                ? e.message
                : "No se pudo activar la cámara."
            );
          }

          setActivo(false);
        }

      } finally {
        if (!cancelado) {
          setCargando(false);
        }
      }
    };

    void iniciar();

    return () => {
      cancelado = true;

      controles?.stop();

      detenerVideo();
    };
  }, [activo]);

  return (
    <div className="space-y-4">
      <div className="pp-scanner">
        <video
          ref={videoRef}
          autoPlay
          muted
          playsInline
          className={`pp-scanner-video ${
            activo ? "" : "invisible"
          }`}
        />

        <div className="pp-scanner-frame">
          <span />
          <span />
          <span />
          <span />

          {activo && !cargando && (
            <div className="pp-scanner-line" />
          )}
        </div>

        {!activo && (
          <div className="pp-scanner-placeholder">
            <svg
              width="55"
              height="55"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
            >
              <rect
                x="3"
                y="3"
                width="7"
                height="7"
                rx="1"
              />

              <rect
                x="14"
                y="3"
                width="7"
                height="7"
                rx="1"
              />

              <rect
                x="3"
                y="14"
                width="7"
                height="7"
                rx="1"
              />

              <path d="M14 14h3v3h-3zM21 14v7h-7" />
            </svg>

            <p>Cámara desactivada</p>
          </div>
        )}

        {activo && cargando && (
          <div className="pp-scanner-placeholder">
            <p>Iniciando cámara...</p>
          </div>
        )}
      </div>

      <p className="text-center text-sm text-[#a3a3a3]">
        Centra el código QR dentro del recuadro.
      </p>

      {error && (
        <p
          role="alert"
          className="rounded-xl border border-red-900
          bg-red-950/30 p-4 text-sm text-red-300"
        >
          {error}
        </p>
      )}

      <div className="flex justify-center">
        <Boton
          onClick={() => {
            if (activo) {
              setActivo(false);
              setCargando(false);
            } else {
              setError("");
              setActivo(true);
            }
          }}
        >
          {activo ? "Detener cámara" : "Activar cámara"}
        </Boton>
      </div>
    </div>
  );
}

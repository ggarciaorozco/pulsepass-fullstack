
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useLocation } from "react-router";

import { Aviso } from "../componentes/Aviso";
import { Boton } from "../componentes/Boton";
import { Campo } from "../componentes/Campo";
import { CampoPassword } from "../componentes/CampoPassword";
import { AuthLayout } from "../componentes/AuthLayout";

import { useAuth } from "../funcionalidades/auth/hooks";
import { RUTAS } from "../lib/rutas";

interface DatosLogin {
  email: string;
  password: string;
}

export default function Login() {
  const location = useLocation();

  const { iniciarSesion } = useAuth();

  const [errorServidor, setErrorServidor] =
    useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<DatosLogin>();

  const enviar = async (datos: DatosLogin) => {
    setErrorServidor(null);

    try {
      await iniciarSesion(
        datos.email.trim(),
        datos.password,
      );
    } catch (e) {
      setErrorServidor(
        e instanceof Error
          ? e.message
          : "No se pudo iniciar sesión",
      );
    }
  };

  return (
    <AuthLayout
      kicker="Tu próxima experiencia"
      titulo="Bienvenido de nuevo."
      subtitulo="Ingresa a tu cuenta y continúa viviendo experiencias inolvidables."
    >

      {location.state?.registrado && (
        <div className="mb-6">
          <Aviso tipo="exito">
            Tu cuenta fue creada correctamente.
            Ya puedes iniciar sesión.
          </Aviso>
        </div>
      )}

      <form
        onSubmit={handleSubmit(enviar)}
        noValidate
        className="space-y-6"
      >

        {errorServidor && (
          <Aviso tipo="error">
            {errorServidor}
          </Aviso>
        )}

        <Campo
          etiqueta="Correo o nombre de usuario"
          placeholder="Escribe tu correo o usuario"
          type="text"
          autoComplete="username"
          error={errors.email?.message}
          {...register("email", {
            required: "Escribe tu correo o usuario",
            validate: (v) =>
              !!v.trim() ||
              "Escribe tu correo o usuario",
          })}
        />

        <CampoPassword
          etiqueta="Contraseña"
          placeholder="Escribe tu contraseña"
          autoComplete="current-password"
          error={errors.password?.message}
          {...register("password", {
            required: "Escribe tu contraseña",
          })}
        />

        <Boton
          type="submit"
          cargando={isSubmitting}
          disabled={isSubmitting}
          className="min-h-14 w-full"
        >
          Iniciar sesión
        </Boton>

      </form>

      <div className="mt-8 border-t border-pulse-border pt-6 text-center">

        <p className="text-sm text-pulse-muted">
          ¿Todavía no tienes una cuenta?
        </p>

        <Link
          to={RUTAS.registro}
          className="mt-3 inline-block font-semibold text-pulse-lime hover:underline"
        >
          Crea tu cuenta
        </Link>

      </div>

    </AuthLayout>
  );
}

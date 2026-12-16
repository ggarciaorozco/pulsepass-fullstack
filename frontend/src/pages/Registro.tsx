
import { useForm, useWatch } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate } from "react-router";

import { registrar } from "../api/auth";

import { Campo } from "../componentes/Campo";
import { CampoPassword } from "../componentes/CampoPassword";
import { Boton } from "../componentes/Boton";
import { Aviso } from "../componentes/Aviso";
import { AuthLayout } from "../componentes/AuthLayout";

import { RUTAS } from "../lib/rutas";

const schema = z.object({
  username: z
    .string()
    .regex(
      /^[A-Za-z0-9._-]{3,50}$/,
      "Usa entre 3 y 50 caracteres: letras, números, puntos, guiones o guiones bajos.",
    ),

  email: z
    .string()
    .email("Escribe un correo válido.")
    .max(150, "El correo es demasiado largo."),

  firstName: z
    .string()
    .min(1, "Escribe tus nombres.")
    .max(100),

  lastName: z
    .string()
    .min(1, "Escribe tus apellidos.")
    .max(100),

  birthDate: z
    .string()
    .refine(
      (v) => !!v && new Date(v) < new Date(),
      "Selecciona una fecha anterior a hoy.",
    ),

  password: z
    .string()
    .min(12, "Usa al menos 12 caracteres.")
    .max(72, "Usa máximo 72 caracteres.")
    .regex(
      /^(?=.*[A-Za-z])(?=.*\d).+$/,
      "Incluye letras y números.",
    ),

  phone: z
    .string()
    .max(30, "El teléfono es demasiado largo."),

  city: z
    .string()
    .max(100, "El nombre de la ciudad es demasiado largo."),
});

type DatosRegistro = z.infer<typeof schema>;

export default function Registro() {
  const nav = useNavigate();

  const {
    register,
    handleSubmit,
    control,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<DatosRegistro>({
    resolver: zodResolver(schema),

    defaultValues: {
      username: "",
      email: "",
      firstName: "",
      lastName: "",
      birthDate: "",
      password: "",
      phone: "",
      city: "",
    },
  });

  const password =
    useWatch({
      control,
      name: "password",
    }) ?? "";

  const requisitos = [
    {
      texto: "Entre 12 y 72 caracteres",
      cumple:
        password.length >= 12 &&
        password.length <= 72,
    },
    {
      texto: "Al menos una letra",
      cumple: /[A-Za-z]/.test(password),
    },
    {
      texto: "Al menos un número",
      cumple: /\d/.test(password),
    },
  ];

  const cumplidos = requisitos.filter(
    (r) => r.cumple,
  ).length;

  const enviar = async (datos: DatosRegistro) => {
    try {
      await registrar(datos);

      nav(RUTAS.login, {
        state: { registrado: true },
        replace: true,
      });
    } catch (e) {
      setError("root", {
        message:
          e instanceof Error
            ? e.message
            : "No pudimos crear tu cuenta.",
      });
    }
  };

  return (
    <AuthLayout
      kicker="Forma parte de la experiencia"
      titulo="Todo comienza aquí."
      subtitulo="Crea tu cuenta y descubre tu próximo evento favorito."
    >

      <form
        noValidate
        onSubmit={handleSubmit(enviar)}
        className="space-y-6"
      >

        {errors.root?.message && (
          <Aviso tipo="error">
            {errors.root.message}
          </Aviso>
        )}

        {/* INFORMACIÓN PERSONAL */}
        <section className="space-y-4">

          <h2 className="font-titulo text-lg font-bold">
            Información personal
          </h2>

          <div className="grid gap-4 sm:grid-cols-2">

            <Campo
              etiqueta="Nombres"
              placeholder="Tus nombres"
              autoComplete="given-name"
              error={errors.firstName?.message}
              {...register("firstName")}
            />

            <Campo
              etiqueta="Apellidos"
              placeholder="Tus apellidos"
              autoComplete="family-name"
              error={errors.lastName?.message}
              {...register("lastName")}
            />

          </div>

          <Campo
            etiqueta="Fecha de nacimiento"
            type="date"
            autoComplete="bday"
            error={errors.birthDate?.message}
            {...register("birthDate")}
          />

          <div className="grid gap-4 sm:grid-cols-2">

            <Campo
              etiqueta="Teléfono (opcional)"
              type="tel"
              placeholder="300 000 0000"
              autoComplete="tel"
              error={errors.phone?.message}
              {...register("phone")}
            />

            <Campo
              etiqueta="Ciudad (opcional)"
              placeholder="Santa Marta"
              autoComplete="address-level2"
              error={errors.city?.message}
              {...register("city")}
            />

          </div>

        </section>

        {/* INFORMACIÓN DE LA CUENTA */}
        <section className="space-y-4 border-t border-pulse-border pt-6">

          <h2 className="font-titulo text-lg font-bold">
            Información de tu cuenta
          </h2>

          <Campo
            etiqueta="Nombre de usuario"
            placeholder="Tu nombre de usuario"
            autoComplete="username"
            error={errors.username?.message}
            {...register("username")}
          />

          <Campo
            etiqueta="Correo electrónico"
            type="email"
            placeholder="correo@ejemplo.com"
            autoComplete="email"
            error={errors.email?.message}
            {...register("email")}
          />

          <CampoPassword
            etiqueta="Contraseña"
            placeholder="Crea una contraseña"
            autoComplete="new-password"
            error={errors.password?.message}
            {...register("password")}
          />

          {/* REQUISITOS */}
          <div className="rounded-xl border border-pulse-border bg-pulse-bg p-4">

            <p className="mb-3 text-xs font-medium text-pulse-muted">
              Requisitos de la contraseña
            </p>

            <div className="mb-4 flex gap-2">

              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className={`h-1.5 flex-1 rounded-full transition-colors ${
                    i < cumplidos
                      ? "bg-pulse-lime"
                      : "bg-pulse-border"
                  }`}
                />
              ))}

            </div>

            <ul className="space-y-2">

              {requisitos.map((r) => (
                <li
                  key={r.texto}
                  className={`flex items-center gap-2 text-xs ${
                    r.cumple
                      ? "text-pulse-lime"
                      : "text-pulse-muted"
                  }`}
                >
                  <span aria-hidden="true">
                    {r.cumple ? "✓" : "○"}
                  </span>

                  {r.texto}
                </li>
              ))}

            </ul>

          </div>

        </section>

        <Boton
          type="submit"
          cargando={isSubmitting}
          disabled={isSubmitting}
          className="min-h-14 w-full"
        >
          Crear mi cuenta
        </Boton>

      </form>

      <div className="mt-8 border-t border-pulse-border pt-6 text-center">

        <p className="text-sm text-pulse-muted">
          ¿Ya tienes una cuenta?
        </p>

        <Link
          to={RUTAS.login}
          className="mt-3 inline-block font-semibold text-pulse-lime hover:underline"
        >
          Inicia sesión
        </Link>

      </div>

    </AuthLayout>
  );
}

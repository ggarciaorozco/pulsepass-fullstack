
import { Navigate, Outlet } from "react-router";
import { Cargando } from "../componentes/Cargando";
import { useAuth } from "../funcionalidades/auth/hooks";
import { RUTAS } from "../lib/rutas";

export function SoloAnonimo() {
  const { sesion } = useAuth();

  if (sesion.estado === "cargando") {
    return <Cargando />;
  }

  if (sesion.estado === "autenticado") {
    return <Navigate to={RUTAS.inicio} replace />;
  }

  return <Outlet />;
}

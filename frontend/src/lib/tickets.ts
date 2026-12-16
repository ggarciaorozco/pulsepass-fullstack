
import type { Ticket } from "../api/operaciones";

export const ETIQUETA_TIPO_TICKET: Record<
  Ticket["type"],
  string
> = {
  GENERAL: "General",
  VIP: "VIP",
  BACKSTAGE: "Backstage",
  STUDENT: "Estudiante",
};

export const ETIQUETA_ESTADO_TICKET: Record<
  Ticket["status"],
  string
> = {
  PAID: "Pagada",
  USED: "Utilizada",
  CANCELLED: "Cancelada",
  RESERVED: "Reservada",
};

export const ESTILO_ESTADO_TICKET: Record<
  Ticket["status"],
  string
> = {
  PAID: "bg-pulse-lime/10 text-pulse-lime",
  USED: "bg-blue-500/10 text-blue-400",
  CANCELLED: "bg-red-500/10 text-red-400",
  RESERVED: "bg-amber-500/10 text-amber-400",
};

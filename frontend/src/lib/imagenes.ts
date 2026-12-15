
import type { CategoriaEvento } from "../api/tipos";

const IMAGENES_EVENTOS: Record<CategoriaEvento, string> = {
  MUSIC: "/images/events/music.jpg",
  SPORTS: "/images/events/sports.jpg",
  TECHNOLOGY: "/images/events/technology.jpg",
  EDUCATION: "/images/events/education.jpg",
  CULTURE: "/images/events/culture.jpg",
  ENTERTAINMENT: "/images/events/entertainment.jpg",
};

export const IMAGEN_HERO = "/images/hero.jpg";

export function imagenEvento(
  categoria: CategoriaEvento,
): string {
  return IMAGENES_EVENTOS[categoria];
}


import { Outlet } from "react-router";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";

export function Layout() {
  return (
    <div className="dark pp-shell flex min-h-screen flex-col bg-pulse-bg text-pulse-text">
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-pulse-lime focus:px-4 focus:py-2 focus:font-semibold focus:text-pulse-bg"
      >
        Saltar al contenido
      </a>

      <Navbar />

      <main
        id="contenido"
        className="mx-auto w-full max-w-7xl flex-1 px-5 py-6 sm:px-8 sm:py-10 lg:px-10"
      >
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}

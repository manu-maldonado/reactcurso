import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { ChevronDown } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinkClass = ({ isActive }) =>
    `rounded-lg px-3 py-2 text-sm transition ${
      isActive
        ? "bg-primary/10 text-primary"
        : "text-muted-foreground hover:bg-secondary hover:text-foreground"
    }`;

  return (
    <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-8">
      <Link to="/" className="text-lg font-bold tracking-tight text-foreground">
        Karla Tovar :P<span className="text-primary">.</span>
      </Link>

      <div className="flex flex-wrap items-center gap-2">
        <NavLink to="/" end className={navLinkClass}>
          Home
        </NavLink>

        <NavLink to="/cuaderno" className={navLinkClass}>
          Cuaderno
        </NavLink>

        {/* Dropdown */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-muted-foreground transition hover:bg-secondary hover:text-foreground"
          >
            Mis Entregables
            <ChevronDown
              size={16}
              className={`transition-transform duration-200 ${
                isOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {isOpen && (
            <>
              <div
                className="fixed inset-0 z-10"
                onClick={() => setIsOpen(false)}
              />

              <div className="flex flex-col absolute right-0 top-full z-20 mt-2 w-56 overflow-hidden rounded-xl border border-border bg-card p-1 shadow-xl">
                <NavLink
                  to="/mini-catalogo"
                  onClick={() => setIsOpen(false)}
                  className={navLinkClass}
                >
                  Mini Catálogo
                </NavLink>

                <NavLink
                  to="/catalogo-rutas"
                  onClick={() => setIsOpen(false)}
                  className={navLinkClass}
                >
                  Catálogo con Rutas
                </NavLink>

                <NavLink
                  to="/productos-api"
                  onClick={() => setIsOpen(false)}
                  className={navLinkClass}
                >
                 API Externa
                </NavLink>
              </div>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

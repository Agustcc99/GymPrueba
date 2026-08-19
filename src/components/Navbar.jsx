import { useEffect, useState } from "react";

import { NAV_LINKS } from "../data/content.js";
import { useScrolled } from "../hooks/useScrolled.js";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const solid = useScrolled(40);

  // Con el drawer abierto, Escape lo cierra: es la salida que espera el teclado.
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={"k-nav" + (solid || open ? " k-nav--solid" : "")}>
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <a href="#top" className="flex items-baseline gap-2 no-underline">
            <span className="k-display text-xl sm:text-2xl text-white">KRONOS</span>
            <span className="k-tick" />
            <span className="k-mono k-micro text-ash">STRENGTH</span>
          </a>

          <nav className="hidden md:flex items-center gap-9" aria-label="Principal">
            {NAV_LINKS.map((n) => (
              <a key={n.href} href={n.href} className="k-navlink">
                {n.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:block">
            <a href="#membresias" className="k-btn">
              Reservar prueba
            </a>
          </div>

          <button
            type="button"
            className="md:hidden p-2 -mr-2 bg-transparent border-0 cursor-pointer"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            aria-controls="menu-movil"
            onClick={() => setOpen((v) => !v)}
          >
            <span className={"k-burger block" + (open ? " k-burger--open" : "")}>
              <span />
              <span />
              <span />
            </span>
          </button>
        </div>
      </div>

      <div id="menu-movil" className={"k-drawer md:hidden" + (open ? " k-drawer--open" : "")}>
        <div className="px-5 pb-7 pt-2 flex flex-col gap-1">
          {NAV_LINKS.map((n, i) => (
            <a
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              className="k-mono k-drawer__link flex items-center justify-between py-3 no-underline"
            >
              {n.label}
              <span className="text-ash text-[.65rem]">{String(i + 1).padStart(2, "0")}</span>
            </a>
          ))}
          <a
            href="#membresias"
            onClick={() => setOpen(false)}
            className="k-btn k-btn--solid mt-5 justify-center"
          >
            Reservar prueba
          </a>
        </div>
      </div>
    </header>
  );
}

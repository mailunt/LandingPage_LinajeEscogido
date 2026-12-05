"use client";

import React, { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Logo } from "./Logo";
import { handleSmoothScroll } from "@/lib/smoothScroll";

const NAV_LINKS = [
  { label: "INICIO", href: "#inicio", targetId: "inicio" },
  { label: "QUIÉNES SOMOS", href: "#quienes-somos", targetId: "quienes-somos" },
  { label: "CURSOS", href: "#cursos", targetId: "cursos" },
  { label: "DATOS CURIOSOS", href: "#datos-curiosos", targetId: "datos-curiosos" },
  { label: "CONTACTO", href: "#contacto", targetId: "contacto" },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 16);
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-ivory/95 backdrop-blur-md border-b border-stone-line shadow-sm py-3"
          : "bg-ivory/85 backdrop-blur-sm border-b border-stone-line/70 py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-4">
        {/* Izquierda: Logo circular + texto institucional */}
        <a
          href="#inicio"
          onClick={(e) => {
            handleSmoothScroll(e, "inicio");
            setMobileMenuOpen(false);
          }}
          className="group focus:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-lg"
        >
          <Logo size="md" variant="onLight" showText priority />
        </a>

        {/* Centro: Enlaces en mayúsculas con espaciado amplio */}
        <nav
          aria-label="Navegación principal"
          className="hidden xl:flex items-center gap-8"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleSmoothScroll(e, item.targetId)}
              className="relative text-[11px] font-semibold uppercase tracking-[0.22em] text-navy/80 hover:text-navy transition-colors duration-200 py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-gold hover:after:w-full after:transition-all after:duration-300"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Derecha: Botón redondeado con borde fino */}
        <div className="hidden sm:flex items-center gap-3">
          <a
            href="#visita"
            onClick={(e) => handleSmoothScroll(e, "visita")}
            className="inline-flex items-center gap-2 rounded-full border border-navy/80 bg-transparent px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-navy transition-all duration-300 hover:bg-navy hover:text-ivory hover:border-navy active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <span>PLANIFICA TU VISITA</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-gold" />
          </a>
        </div>

        {/* Botón Menú Móvil / Tablet */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú de navegación"}
          className="xl:hidden inline-flex items-center justify-center p-2.5 rounded-full border border-stone-line text-navy hover:border-navy/40 hover:bg-ivory-warm active:scale-95 transition-all"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Panel Desplegable Responsivo con transición suave */}
      <div
        id="mobile-nav-drawer"
        aria-hidden={!mobileMenuOpen}
        className={`xl:hidden grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          mobileMenuOpen
            ? "grid-rows-[1fr] opacity-100 visible"
            : "grid-rows-[0fr] opacity-0 invisible pointer-events-none"
        }`}
      >
        <div className="overflow-hidden">
          <div className="bg-ivory border-t border-stone-line/60 px-6 pt-4 pb-7 mt-3">
            <nav className="flex flex-col divide-y divide-stone-line/60">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  tabIndex={mobileMenuOpen ? 0 : -1}
                  onClick={(e) => {
                    handleSmoothScroll(e, item.targetId);
                    setMobileMenuOpen(false);
                  }}
                  className="py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-navy/85 hover:text-gold-muted transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="mt-5 pt-2">
              <a
                href="#visita"
                tabIndex={mobileMenuOpen ? 0 : -1}
                onClick={(e) => {
                  handleSmoothScroll(e, "visita");
                  setMobileMenuOpen(false);
                }}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-navy bg-navy px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-ivory hover:bg-navy-deep active:scale-[0.98] transition-all"
              >
                <span>PLANIFICA TU VISITA</span>
                <ArrowUpRight className="w-4 h-4 text-gold" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Línea dorada fina de progreso de lectura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] bg-transparent overflow-hidden"
      >
        <div
          style={{ transform: `scaleX(${scrollProgress})` }}
          className="h-full w-full origin-left bg-gradient-to-r from-gold-muted via-gold-bright to-gold transition-transform duration-150 ease-out motion-reduce:transition-none"
        />
      </div>
    </header>
  );
}

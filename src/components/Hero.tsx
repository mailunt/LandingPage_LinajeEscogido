"use client";

import React from "react";
import { Clock, MapPin, ArrowRight } from "lucide-react";
import { handleSmoothScroll } from "@/lib/smoothScroll";
import { HeroParticleEmblem } from "./HeroParticleEmblem";

const SCHEDULES = [
  { day: "Domingos", time: "11:00 AM", note: "Reunión General" },
  { day: "Miércoles", time: "6:00 PM", note: "Mitad de Semana" },
  { day: "Viernes", time: "6:00 PM", note: "Oración y Comunión" },
];

export function Hero() {
  return (
    <section
      id="inicio"
      className="scroll-mt-24 relative overflow-hidden pt-10 pb-20 sm:pt-16 sm:pb-28 lg:pt-20 lg:pb-32 border-b border-stone-line"
    >
      {/* Sutil luz ambiental cálida con respiración lenta */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 w-[34rem] h-[34rem] rounded-full bg-gold/10 blur-3xl animate-ambient-drift"
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Columna Izquierda (Asimétrica: 7 columnas) */}
          <div className="lg:col-span-7 flex flex-col items-start">
            {/* Micro-etiqueta superior */}
            <div
              style={{ animationDelay: "40ms" }}
              className="animate-editorial-in inline-flex items-center gap-2.5 rounded-full border border-gold/45 bg-ivory-warm/90 px-4 py-1.5 mb-7"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-gold" />
              <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.22em] text-navy/85">
                IGLESIA CRISTIANA · LINAJE ESCOGIDO — 1 PEDRO 2:9
              </span>
            </div>

            {/* Título gigante en tipografía Serif */}
            <h1
              style={{ animationDelay: "120ms" }}
              className="animate-editorial-in font-serif text-4xl sm:text-6xl lg:text-[4.15rem] leading-[1.06] font-semibold tracking-tight text-navy mb-6"
            >
              Elegidos para{" "}
              <span className="italic font-normal text-gold-muted">servir</span>,{" "}
              llamados para impactar.
            </h1>

            {/* Párrafo introductorio cálido */}
            <p
              style={{ animationDelay: "200ms" }}
              className="animate-editorial-in text-base sm:text-lg leading-relaxed text-navy/80 max-w-2xl mb-9 font-normal"
            >
              Somos una comunidad de puertas abiertas en{" "}
              <strong className="font-semibold text-navy">
                Tezonco, Iztapalapa
              </strong>
              : un hogar cercano y contemplativo donde puedes conocer a Dios de
              manera genuina, echar raíces profundas en la fe y encontrar una
              familia dispuesta a caminar contigo.
            </p>

            {/* Botones de acción editorial */}
            <div
              style={{ animationDelay: "280ms" }}
              className="animate-editorial-in flex flex-wrap items-center gap-4 mb-11"
            >
              <a
                href="#visita"
                onClick={(e) => handleSmoothScroll(e, "visita")}
                className="group inline-flex items-center gap-2.5 rounded-full bg-navy px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-ivory transition-all duration-300 hover:bg-navy-deep hover:shadow-editorial active:scale-[0.98]"
              >
                <span>Te esperamos este domingo</span>
                <ArrowRight className="w-4 h-4 text-gold transition-transform duration-300 group-hover:translate-x-0.5" />
              </a>
              <a
                href="#cursos"
                onClick={(e) => handleSmoothScroll(e, "cursos")}
                className="inline-flex items-center gap-2 rounded-full border border-navy/25 bg-white/70 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-navy transition-all duration-300 hover:border-gold hover:bg-white active:scale-[0.98]"
              >
                <span>Ver cursos y formación</span>
              </a>
            </div>

            {/* Bloque de Horarios Destacados + Ubicación Breve */}
            <div
              style={{ animationDelay: "360ms" }}
              className="animate-editorial-in w-full rounded-2xl border border-stone-line bg-white/90 p-5 sm:p-6 shadow-card transition-shadow duration-300 hover:shadow-editorial"
            >
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-stone-line/80">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-navy">
                  <Clock className="w-4 h-4 text-gold" />
                  <span>Nuestros Horarios de Reunión</span>
                </div>
                <span className="hidden sm:inline-block text-[11px] text-stone-muted italic font-serif">
                  Entrada libre y familiar
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:divide-x sm:divide-stone-line/80">
                {SCHEDULES.map((item, idx) => (
                  <div
                    key={item.day}
                    className={idx > 0 ? "sm:pl-5 pt-3 sm:pt-0 border-t sm:border-t-0 border-stone-line/60" : ""}
                  >
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-muted">
                      {item.day}
                    </p>
                    <p className="font-serif text-2xl font-semibold text-navy mt-0.5">
                      {item.time}
                    </p>
                    <p className="text-xs text-stone-muted mt-0.5">{item.note}</p>
                  </div>
                ))}
              </div>

              <div className="mt-5 pt-4 border-t border-stone-line/80 flex flex-wrap items-center justify-between gap-2 text-xs text-navy/80">
                <div className="inline-flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-gold shrink-0" />
                  <span>
                    <strong className="font-semibold text-navy">Ubicación:</strong>{" "}
                    Pino MZ40 LT8, El Molino, Tezonco, Iztapalapa, 09960, CDMX.
                  </span>
                </div>
                <a
                  href="#visita"
                  onClick={(e) => handleSmoothScroll(e, "visita")}
                  className="text-[11px] font-semibold uppercase tracking-[0.18em] text-navy underline decoration-gold underline-offset-4 hover:text-gold-muted transition-colors"
                >
                  Ver mapa e indicaciones
                </a>
              </div>
            </div>
          </div>

          {/* Columna Derecha (Asimétrica: 5 columnas) — Arco Arquitectónico con Escultura de Partículas 3D */}
          <div
            style={{ animationDelay: "220ms" }}
            className="animate-editorial-in lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="group relative w-full max-w-md">
              {/* Marco exterior con desfase editorial */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-t-full rounded-b-3xl border border-gold/40 pointer-events-none transition-transform duration-700 ease-out group-hover:scale-[1.015]"
              />

              {/* Escultura interactiva de partículas halftone muestreada de /logo.png */}
              <HeroParticleEmblem />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

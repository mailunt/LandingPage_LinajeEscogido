import React from "react";
import { Feather, BookOpen } from "lucide-react";
import { Reveal } from "./Reveal";

/**
 * SECCIÓN: QUIÉNES SOMOS & NUESTRA HISTORIA
 * Contenedores visuales estáticos (no editables en el navegador) con borde
 * punteado sutil y únicamente la leyenda centrada en su interior.
 */
export function AboutHistory() {
  return (
    <section
      id="quienes-somos"
      className="scroll-mt-24 py-20 sm:py-28 bg-ivory-warm/70 border-b border-stone-line"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Encabezado de sección editorial */}
        <Reveal className="max-w-2xl mb-14 sm:mb-16">
          <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-muted mb-3">
            01 · Identidad y Memoria
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-navy tracking-tight leading-tight">
            Raíces que sostienen nuestro llamado
          </h2>
          <div className="mt-5 h-[1px] w-24 bg-gold" />
        </Reveal>

        {/* Dos Bloques Editoriales Estáticos Lado a Lado */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Bloque 1: Quiénes Somos */}
          <Reveal delay={80} className="h-full">
            <article className="h-full flex flex-col rounded-2xl border border-stone-line bg-white p-7 sm:p-10 shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/50 hover:shadow-editorial">
              <div className="flex items-center justify-between mb-6 pb-5 border-b border-stone-line/70">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-gold-muted block mb-1">
                    Esencia y Visión
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-navy">
                    Quiénes Somos
                  </h3>
                </div>
                <div className="w-11 h-11 rounded-full border border-stone-line bg-ivory flex items-center justify-center text-navy">
                  <Feather className="w-4 h-4 text-gold-muted" />
                </div>
              </div>

              {/* Contenedor estático limpio con borde punteado sutil y leyenda centrada */}
              <div className="flex-1 min-h-[220px] rounded-xl border border-dashed border-navy/25 bg-ivory/50 p-6 flex items-center justify-center text-center select-none">
                <span className="text-sm sm:text-base italic text-stone-muted/85">
                  [Espacio reservado para redacción institucional]
                </span>
              </div>
            </article>
          </Reveal>

          {/* Bloque 2: Nuestra Historia */}
          <Reveal delay={180} className="h-full">
            <article className="h-full flex flex-col rounded-2xl border border-stone-line bg-white p-7 sm:p-10 shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/50 hover:shadow-editorial">
              <div className="flex items-center justify-between mb-6 pb-5 border-b border-stone-line/70">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-gold-muted block mb-1">
                    Camino y Testimonio
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-navy">
                    Nuestra Historia
                  </h3>
                </div>
                <div className="w-11 h-11 rounded-full border border-stone-line bg-ivory flex items-center justify-center text-navy">
                  <BookOpen className="w-4 h-4 text-gold-muted" />
                </div>
              </div>

              {/* Contenedor estático limpio con borde punteado sutil y leyenda centrada */}
              <div className="flex-1 min-h-[220px] rounded-xl border border-dashed border-navy/25 bg-ivory/50 p-6 flex items-center justify-center text-center select-none">
                <span className="text-sm sm:text-base italic text-stone-muted/85">
                  [Espacio reservado para redacción institucional]
                </span>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

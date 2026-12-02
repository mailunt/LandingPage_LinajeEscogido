"use client";

import React, { useState } from "react";
import { Feather, BookOpen } from "lucide-react";

/**
 * SECCIÓN: QUIÉNES SOMOS & NUESTRA HISTORIA
 * REGLA ESTRICTA: Los contenedores de texto descriptivo permanecen completamente
 * en blanco (sin texto inventado ni Lorem Ipsum), mostrando únicamente el
 * indicador sutil "[Espacio reservado para redacción institucional]" y permitiendo
 * escritura directa opcional para previsualización o llenado por los líderes.
 */
export function AboutHistory() {
  const [quienesSomosText, setQuienesSomosText] = useState("");
  const [nuestraHistoriaText, setNuestraHistoriaText] = useState("");

  return (
    <section
      id="quienes-somos"
      className="py-20 sm:py-28 bg-ivory-warm/70 border-b border-stone-line"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Encabezado de sección editorial */}
        <div className="max-w-2xl mb-14 sm:mb-16">
          <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-muted mb-3">
            01 · Identidad y Memoria
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-navy tracking-tight leading-tight">
            Raíces que sostienen nuestro llamado
          </h2>
          <div className="mt-5 h-[1px] w-24 bg-gold" />
        </div>

        {/* Dos Bloques Editoriales Lado a Lado */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Bloque 1: Quiénes Somos */}
          <article className="flex flex-col rounded-2xl border border-stone-line bg-white p-7 sm:p-10 shadow-card transition-all duration-300 hover:border-gold/50">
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

            {/* Contenedor estrictamente vacío con borde punteado sutil */}
            <div className="relative flex-1 min-h-[240px] rounded-xl border border-dashed border-navy/25 bg-ivory/45 p-6 transition-colors focus-within:border-gold focus-within:bg-ivory/75">
              <label htmlFor="editable-quienes-somos" className="sr-only">
                Quiénes Somos — Espacio reservado para redacción institucional
              </label>
              <textarea
                id="editable-quienes-somos"
                value={quienesSomosText}
                onChange={(e) => setQuienesSomosText(e.target.value)}
                placeholder="[Espacio reservado para redacción institucional]"
                className="w-full h-full min-h-[190px] resize-none bg-transparent text-sm sm:text-base leading-relaxed text-navy placeholder:text-stone-muted/75 placeholder:italic focus:outline-none"
              />
            </div>
          </article>

          {/* Bloque 2: Nuestra Historia */}
          <article className="flex flex-col rounded-2xl border border-stone-line bg-white p-7 sm:p-10 shadow-card transition-all duration-300 hover:border-gold/50">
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

            {/* Contenedor estrictamente vacío con borde punteado sutil */}
            <div className="relative flex-1 min-h-[240px] rounded-xl border border-dashed border-navy/25 bg-ivory/45 p-6 transition-colors focus-within:border-gold focus-within:bg-ivory/75">
              <label htmlFor="editable-nuestra-historia" className="sr-only">
                Nuestra Historia — Espacio reservado para redacción institucional
              </label>
              <textarea
                id="editable-nuestra-historia"
                value={nuestraHistoriaText}
                onChange={(e) => setNuestraHistoriaText(e.target.value)}
                placeholder="[Espacio reservado para redacción institucional]"
                className="w-full h-full min-h-[190px] resize-none bg-transparent text-sm sm:text-base leading-relaxed text-navy placeholder:text-stone-muted/75 placeholder:italic focus:outline-none"
              />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

"use client";

import React, { useState } from "react";
import { ChevronDown, Instagram, Quote, Sprout, ArrowUpRight } from "lucide-react";
import { Reveal } from "./Reveal";

interface CuriosityItem {
  id: string;
  category: string;
  question: string;
  answer: string;
  scripture: string;
}

interface ReflectionCard {
  id: string;
  theme: string;
  quote: string;
  caption: string;
  verse: string;
}

const CURIOSITIES: CuriosityItem[] = [
  {
    id: "raices",
    category: "Simbolismo y Diseño",
    question: "¿Por qué nuestro emblema une las letras 'LE' con raíces profundas?",
    answer:
      "En la tradición bíblica, un árbol que resiste la sequía no depende de lo visible en la superficie, sino de la profundidad de sus raíces junto a corrientes de agua viva. Las raíces doradas bajo nuestro monograma nos recuerdan que todo impacto comunitario comienza con una vida interior cimentada en Dios.",
    scripture: "Jeremías 17:7–8",
  },
  {
    id: "semilla-mostaza",
    category: "Historia Bíblica",
    question: "La semilla de mostaza: de lo casi invisible al refugio compartido",
    answer:
      "En la Galilea del siglo I, la semilla de mostaza negra medía apenas entre 1 y 2 milímetros, pero al germinar podía superar los tres metros de altura y ofrecer sombra a las aves. Jesús utilizó esta imagen cotidiana para enseñar que el Reino de Dios transforma barrios y familias desde comienzos humildes y fieles.",
    scripture: "Mateo 13:31–32",
  },
  {
    id: "linaje-escogido",
    category: "Identidad Bíblica",
    question: "¿Qué significa 'Linaje Escogido' en la primera carta de Pedro?",
    answer:
      "Lejos de hablar de exclusividad o privilegio distante, el apóstol Pedro escribía a comunidades sencillas dispersas en Asia Menor para recordarles su dignidad en Cristo: un pueblo llamado de las tinieblas a la luz admirable con la vocación de anunciar esperanza, consuelo y reconciliación.",
    scripture: "1 Pedro 2:9",
  },
  {
    id: "comunidad-tezonco",
    category: "Vida en Comunidad",
    question: "La mesa abierta como origen de las primeras iglesias locales",
    answer:
      "Las primeras comunidades cristianas se reunían en hogares cercanos donde compartir el pan, orar unos por otros y sostener al vecino eran parte de una misma adoración. Esa misma calidez inspira cada reunión nuestra en El Molino, Tezonco: nadie llega como extraño.",
    scripture: "Hechos 2:46–47",
  },
];

const REFLECTIONS: ReflectionCard[] = [
  {
    id: "paciencia",
    theme: "Paciencia en el proceso",
    quote:
      "Dios nunca tiene prisa con lo que desea hacer eterno; lo que tarda en florecer está echando raíces más firmes bajo tierra.",
    caption: "Confiar en los tiempos del Sembrador también es adorar.",
    verse: "Santiago 5:7",
  },
  {
    id: "roca",
    theme: "Cimientos sobre la Roca",
    quote:
      "La paz verdadera no es la ausencia de vientos fuertes, sino saber sobre qué Roca descansa los cimientos de tu casa.",
    caption: "Oír la Palabra y vivirla construye refugio duradero.",
    verse: "Mateo 7:24–25",
  },
  {
    id: "eterno",
    theme: "El valor de lo eterno",
    quote:
      "En un mundo que mide todo por la prisa y lo pasajero, detenerse a amar, servir y orar es invertir en lo que jamás pierde valor.",
    caption: "Mirar más allá de lo inmediato devuelve paz al corazón.",
    verse: "2 Corintios 4:18",
  },
  {
    id: "crecimiento",
    theme: "Crecimiento constante",
    quote:
      "Un paso pequeño dado en fidelidad hoy vale más que mil intenciones postergadas; la gracia de Dios renueva tu caminar cada mañana.",
    caption: "Constancia silenciosa que da fruto a su tiempo.",
    verse: "Filipenses 1:6",
  },
];

export function CuriositiesReflections() {
  const [openId, setOpenId] = useState<string>("raices");

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? "" : id));
  };

  return (
    <section
      id="datos-curiosos"
      className="scroll-mt-24 py-20 sm:py-28 bg-ivory-warm/65 border-b border-stone-line"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Encabezado Principal */}
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 sm:mb-16">
          <div className="max-w-2xl">
            <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-muted mb-3">
              03 · Cultura Bíblica y Contemplación
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-navy tracking-tight leading-tight">
              Datos Curiosos y Reflexiones
            </h2>
          </div>

          <a
            href="https://www.instagram.com/iclinaje_escogido/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 self-start lg:self-auto rounded-full border border-navy/25 bg-white px-5 py-2.5 text-xs font-semibold tracking-wider text-navy transition-all duration-300 hover:border-gold hover:shadow-sm active:scale-[0.98]"
          >
            <Instagram className="w-4 h-4 text-gold-muted" />
            <span>Síguenos en @iclinaje_escogido</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-navy/60" />
          </a>
        </Reveal>

        {/* Layout Dividido: Acordeón de Datos Curiosos (Izquierda) + Reflexiones de la Semana (Derecha) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Columna 1: Acordeón Elegante de Datos Curiosos (5 columnas) */}
          <Reveal delay={80} className="lg:col-span-5">
            <div className="flex items-center gap-2.5 mb-5">
              <Sprout className="w-4 h-4 text-gold-muted" />
              <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-navy">
                Datos Curiosos · Raíces e Historia
              </h3>
            </div>

            <div className="space-y-3.5">
              {CURIOSITIES.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <div
                    key={item.id}
                    className={`rounded-2xl border transition-all duration-300 bg-white ${
                      isOpen
                        ? "border-gold shadow-card"
                        : "border-stone-line hover:border-navy/30"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      aria-expanded={isOpen}
                      aria-controls={`curiosity-panel-${item.id}`}
                      className="w-full text-left px-6 py-5 flex items-start justify-between gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-2xl"
                    >
                      <div>
                        <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-muted mb-1">
                          {item.category}
                        </span>
                        <span className="font-serif text-lg sm:text-xl font-semibold text-navy leading-snug block">
                          {item.question}
                        </span>
                      </div>
                      <span
                        className={`mt-1 w-7 h-7 rounded-full border flex items-center justify-center shrink-0 transition-transform duration-300 ${
                          isOpen
                            ? "rotate-180 border-gold bg-gold/10 text-navy"
                            : "border-stone-line text-navy/60"
                        }`}
                      >
                        <ChevronDown className="w-4 h-4" />
                      </span>
                    </button>

                    <div
                      id={`curiosity-panel-${item.id}`}
                      aria-hidden={!isOpen}
                      className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="px-6 pb-6 pt-1 border-t border-stone-line/60">
                          <p className="text-sm text-navy/80 leading-relaxed mt-3">
                            {item.answer}
                          </p>
                          <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-muted">
                            Referencia · {item.scripture}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>

          {/* Columna 2: Galería Editorial "Reflexiones de la Semana" (7 columnas) */}
          <div className="lg:col-span-7">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2.5">
                <Quote className="w-4 h-4 text-gold-muted" />
                <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-navy">
                  Reflexiones de la Semana
                </h3>
              </div>
              <span className="text-xs text-stone-muted font-serif italic">
                Inspirado en @iclinaje_escogido
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {REFLECTIONS.map((card, idx) => {
                const isFeaturedDark = idx === 1;
                return (
                  <Reveal key={card.id} delay={120 + idx * 90} className="h-full">
                    <article
                      className={`h-full group relative rounded-2xl border p-7 flex flex-col justify-between min-h-[260px] transition-all duration-300 hover:-translate-y-1 ${
                        isFeaturedDark
                          ? "bg-navy text-ivory border-navy shadow-editorial"
                          : "bg-white text-navy border-stone-line shadow-card hover:border-gold hover:shadow-editorial"
                      }`}
                    >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-5">
                        <span
                          className={`text-[10px] font-semibold uppercase tracking-[0.2em] ${
                            isFeaturedDark ? "text-gold-soft" : "text-gold-muted"
                          }`}
                        >
                          {card.theme}
                        </span>
                        <span
                          className={`font-serif text-xs italic ${
                            isFeaturedDark ? "text-ivory/60" : "text-stone-muted"
                          }`}
                        >
                          0{idx + 1}
                        </span>
                      </div>

                      <blockquote
                        className={`font-serif text-xl sm:text-[1.35rem] leading-snug mb-4 ${
                          isFeaturedDark ? "text-ivory" : "text-navy"
                        }`}
                      >
                        “{card.quote}”
                      </blockquote>
                    </div>

                    <div
                      className={`pt-4 border-t flex items-center justify-between gap-2 text-xs ${
                        isFeaturedDark
                          ? "border-ivory/15 text-ivory/75"
                          : "border-stone-line/80 text-stone-muted"
                      }`}
                    >
                      <span className="line-clamp-1">{card.caption}</span>
                      <span
                        className={`shrink-0 font-semibold tracking-wider text-[10px] uppercase ${
                          isFeaturedDark ? "text-gold" : "text-navy"
                        }`}
                      >
                        {card.verse}
                      </span>
                    </div>
                  </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

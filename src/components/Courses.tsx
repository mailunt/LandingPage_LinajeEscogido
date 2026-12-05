"use client";

import React from "react";
import { Compass, HeartHandshake, Sparkles, ArrowUpRight } from "lucide-react";
import { handleSmoothScroll } from "@/lib/smoothScroll";
import { Reveal } from "./Reveal";

interface CourseItem {
  id: string;
  number: string;
  tag: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  icon: React.ComponentType<{ className?: string }>;
}

const COURSES: CourseItem[] = [
  {
    id: "fundamentos",
    number: "I",
    tag: "Cimientos Espirituales",
    title: "Fundamentos de Fe y Propósito",
    subtitle: "Valores, cimientos firmes y crecimiento integral",
    description:
      "Un recorrido cercano y reflexivo por las verdades esenciales del Evangelio para edificar una vida con dirección, carácter firme y raíces profundas en la Palabra.",
    highlights: [
      "Principios bíblicos aplicados a la vida diaria",
      "Descubrimiento de identidad y propósito en Dios",
      "Espacio abierto de diálogo, preguntas y acompañamiento",
    ],
    icon: Compass,
  },
  {
    id: "escuela-servicio",
    number: "II",
    tag: "Acción y Vocación",
    title: "Escuela de Servicio y Voluntariado",
    subtitle: "Impacto comunitario y labor social",
    description:
      "Formación práctica para transformar el amor al prójimo en servicio activo dentro de la congregación y hacia las familias de El Molino, Tezonco e Iztapalapa.",
    highlights: [
      "Desarrollo de dones y liderazgo servicial",
      "Brigadas de apoyo vecinal y acción solidaria",
      "Trabajo en equipo con calidez y excelencia",
    ],
    icon: HeartHandshake,
  },
  {
    id: "espacio-lanita",
    number: "III",
    tag: "Niñez, Juventud y Familia",
    title: 'Espacio Infantil y Juvenil con "Lanita"',
    subtitle: "Dinámicas creativas, valores y aprendizaje visual",
    description:
      'Un entorno seguro, alegre y pedagógico acompañado por "Lanita", diseñado para sembrar fe, empatía y creatividad en niños, adolescentes y familias enteras.',
    highlights: [
      "Narrativa visual, arte y dinámicas participativas",
      "Valores cristianos explicados para cada etapa",
      "Herramientas prácticas para reforzar en casa",
    ],
    icon: Sparkles,
  },
];

export function Courses() {
  const handleCourseSelect = (
    e: React.MouseEvent<HTMLAnchorElement>,
    courseTitle: string
  ) => {
    handleSmoothScroll(e, "contacto");
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("selectCourseInquiry", {
          detail: { courseTitle },
        })
      );
    }
  };

  return (
    <section
      id="cursos"
      className="scroll-mt-24 py-20 sm:py-28 bg-ivory border-b border-stone-line"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Encabezado Editorial */}
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 sm:mb-16">
          <div className="max-w-2xl">
            <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-muted mb-3">
              02 · Comunidad y Crecimiento
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-navy tracking-tight leading-tight">
              Cursos y espacios de formación
            </h2>
          </div>
          <p className="text-sm sm:text-base text-stone-muted max-w-md leading-relaxed">
            Creemos en una fe que se aprende en comunidad, se arraiga con paciencia y florece en el servicio cotidiano.
          </p>
        </Reveal>

        {/* Grid de Tarjetas Minimalistas */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {COURSES.map((course, idx) => {
            const Icon = course.icon;
            return (
              <Reveal key={course.id} delay={idx * 110} className="h-full">
                <article className="h-full group flex flex-col justify-between rounded-2xl border border-stone-line bg-white p-7 sm:p-8 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-editorial">
                <div>
                  {/* Cabecera de tarjeta */}
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-muted bg-ivory-warm px-3 py-1 rounded-full border border-gold/25">
                      {course.tag}
                    </span>
                    <div className="w-10 h-10 rounded-full border border-stone-line bg-ivory flex items-center justify-center text-navy transition-colors duration-300 group-hover:bg-navy group-hover:text-gold group-hover:border-navy">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Numeración romana sutil + Título */}
                  <span className="font-serif italic text-sm text-gold-muted block mb-1">
                    Eje {course.number}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-[1.65rem] font-semibold text-navy leading-snug mb-2">
                    {course.title}
                  </h3>
                  <p className="text-xs font-medium uppercase tracking-[0.14em] text-navy/60 mb-4">
                    {course.subtitle}
                  </p>

                  <p className="text-sm text-navy/80 leading-relaxed mb-6">
                    {course.description}
                  </p>

                  {/* Lista de pilares */}
                  <ul className="space-y-2.5 pt-5 border-t border-stone-line/70 mb-8">
                    {course.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-xs sm:text-[13px] text-stone-muted leading-relaxed"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-gold mt-1.5 shrink-0" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA de Inscripción / Solicitud */}
                <a
                  href="#contacto"
                  onClick={(e) => handleCourseSelect(e, course.title)}
                  className="w-full inline-flex items-center justify-between rounded-xl border border-navy/20 bg-ivory/70 px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-navy transition-all duration-300 group-hover:bg-navy group-hover:text-ivory group-hover:border-navy active:scale-[0.98]"
                >
                  <span>Solicitar información / Inscribirme</span>
                  <ArrowUpRight className="w-4 h-4 text-gold shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

"use client";

import React, { useState, useEffect } from "react";
import {
  Send,
  CheckCircle2,
  Instagram,
  Facebook,
  Youtube,
  Music,
  ArrowUpRight,
} from "lucide-react";
import { Logo } from "./Logo";
import { handleSmoothScroll } from "@/lib/smoothScroll";
import { Reveal } from "./Reveal";

const CONTACT_REASONS = [
  "Planificar visita",
  "Información de cursos",
  "Petición de oración",
  "Voluntariado",
] as const;

type ContactReason = (typeof CONTACT_REASONS)[number];

export function ContactFooter() {
  const [name, setName] = useState("");
  const [contactInfo, setContactInfo] = useState("");
  const [reason, setReason] = useState<ContactReason>("Planificar visita");
  const [message, setMessage] = useState("");
  const [selectedCourseNote, setSelectedCourseNote] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const onCourseSelect = (event: Event) => {
      const customEvent = event as CustomEvent<{ courseTitle?: string }>;
      const courseTitle = customEvent.detail?.courseTitle;
      setReason("Información de cursos");
      if (courseTitle) {
        setSelectedCourseNote(courseTitle);
        setMessage((prev) =>
          prev.trim().length > 0
            ? prev
            : `Hola, me gustaría recibir información e inscribirme en: ${courseTitle}.`
        );
      }
      setSubmitted(false);
    };

    window.addEventListener("selectCourseInquiry", onCourseSelect);
    return () => window.removeEventListener("selectCourseInquiry", onCourseSelect);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contactInfo.trim()) return;
    setSubmitted(true);
  };

  const resetForm = () => {
    setName("");
    setContactInfo("");
    setReason("Planificar visita");
    setMessage("");
    setSelectedCourseNote(null);
    setSubmitted(false);
  };

  return (
    <footer className="bg-navy text-ivory">
      {/* Bloque Superior: Formulario de Contacto + Comunidad Digital */}
      <section
        id="contacto"
        className="scroll-mt-24 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-20 pb-16 sm:pt-24 sm:pb-20"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Columna Izquierda: Comunidad Digital y Redes Oficiales (5 columnas) */}
          <Reveal className="lg:col-span-5">
            <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.24em] text-gold mb-3">
              05 · Contacto y Comunidad Digital
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-ivory tracking-tight leading-tight mb-5">
              Estamos aquí para escucharte y caminar juntos.
            </h2>
            <p className="text-sm sm:text-base text-ivory/75 leading-relaxed mb-9">
              Ya sea que desees planificar tu primera visita en Tezonco, sumarte a un curso, compartir una petición de oración o servir como voluntario, nos encantará conversar contigo.
            </p>

            {/* Tarjetas de Redes Sociales Oficiales */}
            <div className="space-y-3.5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-soft mb-2">
                Nuestros Canales Oficiales
              </p>

              {/* Instagram */}
              <a
                href="https://www.instagram.com/iclinaje_escogido/"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-xl border border-ivory/15 bg-navy-deep/70 p-4 transition-all duration-300 hover:border-gold hover:bg-navy-soft/50"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-full border border-gold/35 bg-navy flex items-center justify-center text-gold">
                    <Instagram className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-ivory">
                      Instagram · @iclinaje_escogido
                    </p>
                    <p className="text-xs text-ivory/65">
                      Reflexiones semanales, datos bíblicos y vida de la iglesia
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-gold transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              {/* Facebook */}
              <a
                href="https://www.facebook.com/share/1EBiUpByez/"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-xl border border-ivory/15 bg-navy-deep/70 p-4 transition-all duration-300 hover:border-gold hover:bg-navy-soft/50"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-full border border-gold/35 bg-navy flex items-center justify-center text-gold">
                    <Facebook className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-ivory">
                      Facebook · Iglesia Cristiana Linaje Escogido
                    </p>
                    <p className="text-xs text-ivory/65">
                      Avisos, transmisiones especiales y álbumes comunitarios
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-gold transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              {/* YouTube (Contenidos audiovisuales y música) */}
              <a
                href="https://www.youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-xl border border-ivory/15 bg-navy-deep/70 p-4 transition-all duration-300 hover:border-gold hover:bg-navy-soft/50"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-full border border-gold/35 bg-navy flex items-center justify-center text-gold">
                    <Youtube className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-semibold text-ivory">
                        YouTube Oficial
                      </p>
                      <span className="inline-flex items-center gap-1 rounded-full bg-gold/15 border border-gold/30 px-2 py-0.5 text-[10px] text-gold-soft">
                        <Music className="w-2.5 h-2.5" />
                        Audio y Música
                      </span>
                    </div>
                    <p className="text-xs text-ivory/65">
                      Contenidos audiovisuales, enseñanzas y nuestra música de adoración
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-gold transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </Reveal>

          {/* Columna Derecha: Formulario Limpio y Funcional (7 columnas) */}
          <Reveal delay={140} className="lg:col-span-7">
            <div className="rounded-2xl border border-ivory/15 bg-ivory text-navy p-7 sm:p-10 shadow-editorial">
              {submitted ? (
                <div className="py-10 text-center flex flex-col items-center">
                  <div className="w-14 h-14 rounded-full bg-gold/15 border border-gold flex items-center justify-center text-navy mb-5">
                    <CheckCircle2 className="w-7 h-7 text-gold-muted" />
                  </div>
                  <h3 className="font-serif text-3xl font-semibold text-navy mb-2">
                    ¡Gracias por escribirnos, {name}!
                  </h3>
                  <p className="text-sm sm:text-base text-stone-muted max-w-md leading-relaxed mb-6">
                    Hemos registrado tu mensaje bajo el motivo{" "}
                    <strong className="text-navy font-semibold">“{reason}”</strong>.
                    Nuestro equipo de bienvenida y seguimiento se pondrá en contacto contigo muy pronto a través de{" "}
                    <span className="underline decoration-gold">{contactInfo}</span>.
                  </p>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="rounded-full border border-navy px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-navy hover:bg-navy hover:text-ivory transition-colors"
                  >
                    Enviar otro mensaje
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="border-b border-stone-line pb-4">
                    <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-navy">
                      Escríbenos directamente
                    </h3>
                    <p className="text-xs sm:text-sm text-stone-muted mt-1">
                      Completa tus datos y te responderemos con calidez y prontitud.
                    </p>
                  </div>

                  {selectedCourseNote && reason === "Información de cursos" && (
                    <div className="rounded-xl border border-gold/45 bg-ivory-warm px-4 py-3 text-xs text-navy flex items-center justify-between gap-2">
                      <span>
                        Curso seleccionado:{" "}
                        <strong className="font-semibold">{selectedCourseNote}</strong>
                      </span>
                      <button
                        type="button"
                        onClick={() => setSelectedCourseNote(null)}
                        className="text-[11px] underline text-stone-muted hover:text-navy"
                      >
                        Cambiar
                      </button>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Nombre */}
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-navy mb-2"
                      >
                        Nombre completo *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Ej. Ana Martínez"
                        className="w-full rounded-xl border border-stone-line bg-ivory/60 px-4 py-3 text-sm text-navy placeholder:text-stone-muted/70 focus:border-gold focus:bg-white focus:outline-none transition-colors"
                      />
                    </div>

                    {/* Correo / WhatsApp */}
                    <div>
                      <label
                        htmlFor="contact-channel"
                        className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-navy mb-2"
                      >
                        Correo o WhatsApp *
                      </label>
                      <input
                        id="contact-channel"
                        type="text"
                        required
                        value={contactInfo}
                        onChange={(e) => setContactInfo(e.target.value)}
                        placeholder="55 0000 0000 o correo@ejemplo.com"
                        className="w-full rounded-xl border border-stone-line bg-ivory/60 px-4 py-3 text-sm text-navy placeholder:text-stone-muted/70 focus:border-gold focus:bg-white focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  {/* Motivo de contacto */}
                  <div>
                    <span
                      id="contact-reason-label"
                      className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-navy mb-2"
                    >
                      Motivo de contacto *
                    </span>
                    <div
                      role="radiogroup"
                      aria-labelledby="contact-reason-label"
                      className="grid grid-cols-1 sm:grid-cols-2 gap-2.5"
                    >
                      {CONTACT_REASONS.map((option) => {
                        const active = reason === option;
                        return (
                          <button
                            key={option}
                            type="button"
                            role="radio"
                            aria-checked={active}
                            onClick={() => setReason(option)}
                            className={`text-left rounded-xl border px-4 py-3 text-xs font-semibold tracking-wide transition-all active:scale-[0.98] ${
                              active
                                ? "border-navy bg-navy text-ivory shadow-sm"
                                : "border-stone-line bg-ivory/50 text-navy/80 hover:border-gold"
                            }`}
                          >
                            <span className="flex items-center justify-between">
                              <span>{option}</span>
                              <span
                                className={`w-2 h-2 rounded-full ${
                                  active ? "bg-gold" : "bg-stone-line"
                                }`}
                              />
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Mensaje opcional */}
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-navy mb-2"
                    >
                      Mensaje o comentario (opcional)
                    </label>
                    <textarea
                      id="contact-message"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Cuéntanos en qué horario planeas visitarnos, tu petición de oración o cualquier duda..."
                      className="w-full rounded-xl border border-stone-line bg-ivory/60 px-4 py-3 text-sm text-navy placeholder:text-stone-muted/70 focus:border-gold focus:bg-white focus:outline-none transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2.5 rounded-full bg-navy px-7 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-ivory transition-all duration-300 hover:bg-navy-deep hover:shadow-lg active:scale-[0.98]"
                  >
                    <span>Enviar mensaje</span>
                    <Send className="w-3.5 h-3.5 text-gold" />
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Línea divisoria dorada sutil */}
      <div className="gold-hairline h-[1px] w-full" />

      {/* Pie de Página Institucional Sobrio (#111344 / #0F123B) */}
      <div className="bg-navy-deep py-10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <a
            href="#inicio"
            onClick={(e) => handleSmoothScroll(e, "inicio")}
            className="group"
          >
            <Logo size="md" variant="onDark" showText />
          </a>

          <div className="flex flex-wrap gap-x-7 gap-y-2 text-[11px] font-medium uppercase tracking-[0.2em] text-ivory/75">
            <a
              href="#inicio"
              onClick={(e) => handleSmoothScroll(e, "inicio")}
              className="hover:text-gold transition-colors"
            >
              Inicio
            </a>
            <a
              href="#quienes-somos"
              onClick={(e) => handleSmoothScroll(e, "quienes-somos")}
              className="hover:text-gold transition-colors"
            >
              Quiénes Somos
            </a>
            <a
              href="#cursos"
              onClick={(e) => handleSmoothScroll(e, "cursos")}
              className="hover:text-gold transition-colors"
            >
              Cursos
            </a>
            <a
              href="#datos-curiosos"
              onClick={(e) => handleSmoothScroll(e, "datos-curiosos")}
              className="hover:text-gold transition-colors"
            >
              Datos Curiosos
            </a>
            <a
              href="#visita"
              onClick={(e) => handleSmoothScroll(e, "visita")}
              className="hover:text-gold transition-colors"
            >
              Visítanos
            </a>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 mt-8 pt-6 border-t border-ivory/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-ivory/60">
          <p>
            © {new Date().getFullYear()} Iglesia Cristiana Linaje Escogido · Pino MZ40 LT8, El Molino, Tezonco, Iztapalapa, 09960, CDMX.
          </p>
          <p className="font-serif italic text-gold-soft">
            “Elegidos para servir, llamados para impactar.” — 1 Pedro 2:9
          </p>
        </div>
      </div>
    </footer>
  );
}

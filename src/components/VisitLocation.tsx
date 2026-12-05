"use client";

import React from "react";
import { MapPin, Clock, Navigation, Smile, Train, Users } from "lucide-react";
import { handleSmoothScroll } from "@/lib/smoothScroll";
import { Reveal } from "./Reveal";

const VISIT_SCHEDULES = [
  {
    day: "Domingos",
    time: "11:00 AM",
    description: "Celebración general, alabanza y enseñanza bíblica para toda la familia.",
  },
  {
    day: "Miércoles",
    time: "6:00 PM",
    description: "Reunión de mitad de semana: estudio de la Palabra y fortalecimiento.",
  },
  {
    day: "Viernes",
    time: "6:00 PM",
    description: "Tarde de oración, comunión y búsqueda espiritual en unidad.",
  },
];

const FIRST_TIME_TIPS = [
  {
    icon: Smile,
    title: "Ven tal como eres",
    detail:
      "No existe código de vestimenta. Queremos que te sientas en casa, con total libertad y paz desde el primer saludo.",
  },
  {
    icon: Users,
    title: "Ambiente familiar y cercano",
    detail:
      "Nuestro equipo de bienvenida te orientará al llegar y te ayudará a ubicar espacios para niños, jóvenes y adultos.",
  },
  {
    icon: Train,
    title: "Fácil acceso en la zona oriente",
    detail:
      "Ubicados en Pino MZ40 LT8, El Molino, Tezonco, Iztapalapa, 09960, CDMX., con conexión accesible desde Av. Tláhuac y estación Tezonco (Línea 12).",
  },
];

export function VisitLocation() {
  const googleMapsDirectionsUrl =
    "https://www.google.com/maps/search/?api=1&query=Pino+MZ40+LT8+El+Molino+Tezonco+Iztapalapa+09960";

  return (
    <section
      id="visita"
      className="scroll-mt-24 py-20 sm:py-28 bg-ivory border-b border-stone-line"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Encabezado */}
        <Reveal className="max-w-2xl mb-14 sm:mb-16">
          <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-muted mb-3">
            04 · Casa Abierta
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-navy tracking-tight leading-tight">
            Ubicación y Planifica tu Visita
          </h2>
          <p className="mt-4 text-sm sm:text-base text-stone-muted leading-relaxed">
            Dar el primer paso hacia una nueva comunidad es sencillo. Aquí encontrarás todo lo necesario para visitarnos con confianza.
          </p>
        </Reveal>

        {/* Diseño Dividido */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Izquierda: Tarjeta con Dirección, Horarios e Indicaciones Amigables */}
          <Reveal delay={80} className="lg:col-span-6 flex">
          <div className="w-full rounded-2xl border border-stone-line bg-white p-7 sm:p-10 shadow-card flex flex-col justify-between transition-shadow duration-300 hover:shadow-editorial">
            <div>
              {/* Dirección Principal */}
              <div className="flex items-start gap-4 pb-6 mb-6 border-b border-stone-line/80">
                <div className="w-11 h-11 rounded-full bg-navy text-gold flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-muted block mb-1">
                    Dirección Oficial
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-navy leading-snug">
                    Pino MZ40 LT8, El Molino, Tezonco, Iztapalapa, 09960, CDMX.
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-muted mt-1">
                    Ciudad de México · Alcaldía Iztapalapa · C.P. 09960
                  </p>
                </div>
              </div>

              {/* Desglose Claro de Horarios */}
              <div className="mb-8">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-navy mb-4">
                  <Clock className="w-4 h-4 text-gold-muted" />
                  <span>Horarios de Reunión Semanal</span>
                </div>
                <div className="space-y-3">
                  {VISIT_SCHEDULES.map((item) => (
                    <div
                      key={item.day}
                      className="rounded-xl border border-stone-line/80 bg-ivory/60 px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5"
                    >
                      <div>
                        <span className="font-semibold text-sm text-navy">
                          {item.day}
                        </span>
                        <p className="text-xs text-stone-muted">{item.description}</p>
                      </div>
                      <span className="font-serif text-lg font-semibold text-navy sm:text-right shrink-0 bg-white px-3 py-1 rounded-lg border border-gold/30 self-start sm:self-center">
                        {item.time}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Indicaciones Amigables para Primera Vez */}
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-navy mb-4">
                  ¿Nos visitas por primera vez?
                </h4>
                <div className="space-y-4">
                  {FIRST_TIME_TIPS.map((tip) => {
                    const Icon = tip.icon;
                    return (
                      <div key={tip.title} className="flex items-start gap-3.5">
                        <div className="w-8 h-8 rounded-full border border-gold/40 bg-ivory-warm flex items-center justify-center shrink-0 mt-0.5">
                          <Icon className="w-4 h-4 text-navy" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-navy">{tip.title}</p>
                          <p className="text-xs text-stone-muted leading-relaxed mt-0.5">
                            {tip.detail}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-stone-line/80 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-stone-muted italic font-serif">
                ¿Deseas que alguien te reciba en la entrada?
              </span>
              <a
                href="#contacto"
                onClick={(e) => handleSmoothScroll(e, "contacto")}
                className="text-xs font-semibold uppercase tracking-[0.18em] text-navy underline decoration-gold underline-offset-4 hover:text-gold-muted transition-colors"
              >
                Avísanos tu visita →
              </a>
            </div>
          </div>
          </Reveal>

          {/* Derecha: Contenedor Estilizado para Mapa Interactivo + Botón "Cómo llegar" */}
          <Reveal delay={180} className="lg:col-span-6 flex">
          <div className="w-full flex flex-col rounded-2xl border border-stone-line bg-white p-4 sm:p-5 shadow-card transition-shadow duration-300 hover:shadow-editorial">
            <div className="relative flex-1 min-h-[380px] sm:min-h-[450px] w-full rounded-xl overflow-hidden border border-stone-line bg-ivory-warm">
              {/* Google Maps Embed Interactivo con Dirección Exacta */}
              <iframe
                title="Mapa de ubicación Iglesia Cristiana Linaje Escogido — Pino MZ40 LT8, El Molino, Tezonco, Iztapalapa, 09960, CDMX."
                src="https://maps.google.com/maps?q=Pino%20MZ40%20LT8%20El%20Molino%20Tezonco%20Iztapalapa%2009960%20CDMX&t=&z=16&ie=UTF8&iwloc=&output=embed"
                className="absolute inset-0 w-full h-full border-0 grayscale-[20%] contrast-[98%]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />

              {/* Tarjeta flotante editorial sobre el mapa */}
              <div className="pointer-events-none absolute top-4 left-4 right-4 sm:right-auto sm:max-w-xs rounded-xl border border-stone-line bg-ivory/95 backdrop-blur-md px-4 py-3 shadow-sm">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-muted">
                  Punto de Encuentro
                </p>
                <p className="font-serif text-base font-semibold text-navy leading-snug">
                  Iglesia Cristiana Linaje Escogido
                </p>
                <p className="text-xs text-stone-muted">
                  Pino MZ40 LT8, El Molino, Tezonco, Iztapalapa, 09960, CDMX.
                </p>
              </div>
            </div>

            {/* Pie del contenedor del mapa con botón directo "Cómo llegar / Abrir en Google Maps" */}
            <div className="pt-4 mt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-1">
              <div>
                <p className="text-xs font-semibold text-navy">
                  Pino MZ40 LT8, El Molino, Tezonco, 09960
                </p>
                <p className="text-[11px] text-stone-muted">
                  Abre indicaciones paso a paso en auto, transporte público o a pie.
                </p>
              </div>

              <a
                href={googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-navy px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-ivory transition-all duration-300 hover:bg-navy-deep hover:shadow-md active:scale-[0.98] shrink-0"
              >
                <Navigation className="w-3.5 h-3.5 text-gold" />
                <span>Cómo llegar · Google Maps</span>
              </a>
            </div>
          </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

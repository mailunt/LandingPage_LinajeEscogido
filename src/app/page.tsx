import React from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { AboutHistory } from "@/components/AboutHistory";
import { Courses } from "@/components/Courses";
import { CuriositiesReflections } from "@/components/CuriositiesReflections";
import { VisitLocation } from "@/components/VisitLocation";
import { ContactFooter } from "@/components/ContactFooter";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-ivory text-navy">
      {/* 1. Barra de Navegación (Header) */}
      <Navbar />

      {/* Contenido Principal Single-Page */}
      <main className="flex-1">
        {/* 2. Hero Section (Inicio) */}
        <Hero />

        {/* 3. Quiénes Somos & Nuestra Historia (Espacios estrictamente vacíos editables) */}
        <AboutHistory />

        {/* 4. Cursos y Formación (Comunidad y Crecimiento) */}
        <Courses />

        {/* 5. Datos Curiosos & Reflexiones (@iclinaje_escogido) */}
        <CuriositiesReflections />

        {/* 6. Ubicación y Planifica tu Visita */}
        <VisitLocation />
      </main>

      {/* 7. Contacto y Comunidad Digital (Footer) */}
      <ContactFooter />
    </div>
  );
}

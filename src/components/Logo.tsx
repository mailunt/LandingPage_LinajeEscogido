import React from "react";
import Image from "next/image";

interface LogoProps {
  size?: "sm" | "md" | "lg";
  variant?: "onLight" | "onDark";
  showText?: boolean;
  priority?: boolean;
  className?: string;
}

export function Logo({
  size = "md",
  variant = "onLight",
  showText = true,
  priority = false,
  className = "",
}: LogoProps) {
  const pixelSize = {
    sm: 40,
    md: 48,
    lg: 64,
  }[size];

  return (
    <div className={`inline-flex items-center gap-3.5 select-none ${className}`}>
      {/* Logotipo circular oficial: Monograma dorado "LE" con raíces sobre azul marino */}
      <div
        className={`relative shrink-0 rounded-full ring-1 ${
          variant === "onDark" ? "ring-gold/50" : "ring-navy/15"
        } overflow-hidden shadow-sm transition-transform duration-300 group-hover:scale-[1.03]`}
      >
        <Image
          src="/logo.png"
          alt="Iglesia Cristiana Linaje Escogido"
          width={pixelSize}
          height={pixelSize}
          priority={priority}
          className="rounded-full object-cover block"
        />
      </div>

      {/* Título institucional acompañante */}
      {showText && (
        <div className="flex flex-col leading-tight">
          <span
            className={`text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.24em] ${
              variant === "onDark" ? "text-gold-soft" : "text-navy/75"
            }`}
          >
            IGLESIA CRISTIANA
          </span>
          <span
            className={`font-serif text-lg sm:text-xl font-semibold tracking-wide ${
              variant === "onDark" ? "text-ivory" : "text-navy"
            }`}
          >
            Linaje Escogido
          </span>
        </div>
      )}
    </div>
  );
}

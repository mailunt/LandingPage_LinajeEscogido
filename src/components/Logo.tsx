import React from "react";

interface LogoProps {
  size?: "sm" | "md" | "lg";
  variant?: "onLight" | "onDark";
  showText?: boolean;
  className?: string;
}

export function Logo({
  size = "md",
  variant = "onLight",
  showText = true,
  className = "",
}: LogoProps) {
  const dimensions = {
    sm: "w-10 h-10",
    md: "w-12 h-12",
    lg: "w-16 h-16",
  }[size];

  return (
    <div className={`inline-flex items-center gap-3.5 select-none ${className}`}>
      {/* Emblema Circular: Fondo Azul Marino Profundo + Monograma "LE" Dorado con Raíces */}
      <div
        className={`relative ${dimensions} shrink-0 rounded-full bg-navy-deep shadow-sm ring-1 ${
          variant === "onDark" ? "ring-gold/50" : "ring-navy/15"
        } flex items-center justify-center overflow-hidden transition-transform duration-300 group-hover:scale-[1.03]`}
      >
        <svg
          viewBox="0 0 120 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
          aria-label="Logotipo Iglesia Cristiana Linaje Escogido"
        >
          <defs>
            <linearGradient id="goldMetallic" x1="20" y1="14" x2="100" y2="108" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#EAD18B" />
              <stop offset="45%" stopColor="#D4AF37" />
              <stop offset="80%" stopColor="#C9A24B" />
              <stop offset="100%" stopColor="#9D7A2B" />
            </linearGradient>
            <radialGradient id="navyDepth" cx="50%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#181C58" />
              <stop offset="100%" stopColor="#0D1033" />
            </radialGradient>
          </defs>

          {/* Círculo de fondo azul marino */}
          <circle cx="60" cy="60" r="60" fill="url(#navyDepth)" />

          {/* Anillo doble editorial dorado fino */}
          <circle
            cx="60"
            cy="60"
            r="54.5"
            stroke="url(#goldMetallic)"
            strokeWidth="1.4"
            strokeOpacity="0.88"
          />
          <circle
            cx="60"
            cy="60"
            r="50.5"
            stroke="url(#goldMetallic)"
            strokeWidth="0.6"
            strokeOpacity="0.4"
            strokeDasharray="2 3"
          />

          {/* Detalle superior sutil (estrella/destello contemplativo) */}
          <path
            d="M60 15L61.3 18.7L65 20L61.3 21.3L60 25L58.7 21.3L55 20L58.7 18.7L60 15Z"
            fill="url(#goldMetallic)"
            opacity="0.85"
          />

          {/* Monograma Serif "L" */}
          <path
            d="M33 32H43V34.2C40.5 34.4 39.8 35.4 39.8 38.2V67.8H54.5C58.2 67.8 60.2 66.2 61.6 62.2H63.8L62.2 71.5H33V69.3C35.2 69.1 35.8 68.2 35.8 65.5V38.2C35.8 35.4 35.2 34.4 33 34.2V32Z"
            fill="url(#goldMetallic)"
          />

          {/* Monograma Serif "E" entrelazado con elegancia */}
          <path
            d="M57 32H85.5L86.2 40.2H84C82.8 36.4 81.1 35.2 76.8 35.2H65.8V49.5H75.2C78.4 49.5 79.8 48.3 80.5 45.4H82.5V56.4H80.5C79.8 53.3 78.4 52.3 75.2 52.3H65.8V68.2H77.8C82.4 68.2 84.5 66.6 86.2 62.2H88.4L86.8 71.5H57V69.3C59.3 69.1 60.8 68.2 60.8 65.5V38.2C60.8 35.4 59.3 34.4 57 34.2V32Z"
            fill="url(#goldMetallic)"
          />

          {/* Línea de horizonte / suelo firme */}
          <path
            d="M28 73.5C40 72.2 80 72.2 92 73.5"
            stroke="url(#goldMetallic)"
            strokeWidth="1.3"
            strokeLinecap="round"
          />

          {/* Sistema de Raíces Orgánicas Doradas (Identidad Linaje Escogido) */}
          <path
            d="M60 73.5C60 79 59.5 85 60 95"
            stroke="url(#goldMetallic)"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M59.8 75C55 79.5 48 82.5 39 86.5C35.5 88 33 90.2 31.5 92"
            stroke="url(#goldMetallic)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M60.2 75C65 79.5 72 82.5 81 86.5C84.5 88 87 90.2 88.5 92"
            stroke="url(#goldMetallic)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M54 79.5C51.5 84.5 47.5 89.5 43.5 94.5"
            stroke="url(#goldMetallic)"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <path
            d="M66 79.5C68.5 84.5 72.5 89.5 76.5 94.5"
            stroke="url(#goldMetallic)"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <path
            d="M59.8 83C56.5 87.5 53.5 92 52 97"
            stroke="url(#goldMetallic)"
            strokeWidth="1.05"
            strokeLinecap="round"
          />
          <path
            d="M60.2 83C63.5 87.5 66.5 92 68 97"
            stroke="url(#goldMetallic)"
            strokeWidth="1.05"
            strokeLinecap="round"
          />
          <path
            d="M47 83.2C43 83.8 39.5 82.8 36.5 81.5"
            stroke="url(#goldMetallic)"
            strokeWidth="0.9"
            strokeLinecap="round"
          />
          <path
            d="M73 83.2C77 83.8 80.5 82.8 83.5 81.5"
            stroke="url(#goldMetallic)"
            strokeWidth="0.9"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Texto Institucional acompañante */}
      {showText && (
        <div className="flex flex-col leading-tight">
          <span
            className={`text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.24em] ${
              variant === "onDark" ? "text-gold-soft" : "text-navy/75"
            }`}
          >
            Iglesia Cristiana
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

import type React from "react";

const NAVBAR_OFFSET = 96;

/**
 * Desplazamiento suave controlado por JavaScript para enlaces de ancla en Next.js.
 * Resta 96 px (altura del Navbar fijo) para evitar que cubra el encabezado de la sección.
 */
export function handleSmoothScroll(
  e: React.MouseEvent<HTMLAnchorElement>,
  targetId: string
) {
  e.preventDefault();
  const element = document.getElementById(targetId);
  if (!element) return;

  const elementPosition = Math.max(
    0,
    element.getBoundingClientRect().top + window.scrollY - NAVBAR_OFFSET
  );

  window.scrollTo({
    top: elementPosition,
    behavior: "smooth",
  });
}

# Iglesia Cristiana Linaje Escogido — Sitio Oficial

Propuesta editorial, cálida y responsiva desarrollada con **Next.js (App Router)**, **React**, **TypeScript** y **Tailwind CSS** para **Iglesia Cristiana Linaje Escogido** (*Pino MZ40 LT8, El Molino, Tezonco, Iztapalapa, 09960, CDMX.*).

## Paleta e Identidad Visual
- **Fondo principal (Marfil / Crema cálido):** `#F8F5EE` / `#F5F0E6`
- **Primario / Texto y acentos oscuros (Azul marino profundo):** `#111344` / `#0F123B`
- **Acento metálico (Dorado / Ámbar cálido):** `#C9A24B` / `#D4AF37`
- **Tipografía:** *Cormorant Garamond* (encabezados editoriales) + *Plus Jakarta Sans* (interfaz y lectura).

## Ejecución Local

```bash
cd iglesia-linaje-escogido
npm install
npm run dev
```

Abre `http://localhost:3000` en tu navegador.

## Personalización Rápida para Líderes
1. **Quiénes Somos & Nuestra Historia:** Edita directamente `src/components/AboutHistory.tsx` (los campos están en blanco con `[Espacio reservado para redacción institucional]` listos para colocar el texto oficial).
2. **Fotografía Principal del Hero:** Coloca la foto de la congregación en `public/hero-comunidad.jpg` y actualiza el marco en arco dentro de `src/components/Hero.tsx`.
3. **Despliegue en Vercel:** Conecta esta carpeta directamente en Vercel (`Framework Preset: Next.js`) sin configuración adicional.

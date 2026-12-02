import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Iglesia Cristiana Linaje Escogido | El Molino, Tezonco, Iztapalapa",
  description:
    "Elegidos para servir, llamados para impactar. Comunidad cristiana abierta en El Molino, Tezonco, Iztapalapa, CDMX para conocer a Dios, crecer en la fe y encontrar familia.",
  keywords: [
    "Iglesia Cristiana Linaje Escogido",
    "Tezonco",
    "El Molino",
    "Iztapalapa",
    "CDMX",
    "Iglesia Cristiana",
    "Comunidad de fe",
    "1 Pedro 2:9",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,400;1,600&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-ivory text-navy antialiased selection:bg-gold selection:text-navy-deep">
        {children}
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const SITE_TITLE = "Iglesia Cristiana Linaje Escogido | El Molino, Tezonco, Iztapalapa";
const SITE_DESCRIPTION =
  "Elegidos para servir, llamados para impactar. Comunidad cristiana abierta en Pino MZ40 LT8, El Molino, Tezonco, Iztapalapa, 09960, CDMX.";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ??
      (process.env.VERCEL_URL
        ? `https://${process.env.VERCEL_URL}`
        : "http://localhost:3000")
  ),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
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
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    type: "website",
    locale: "es_MX",
    siteName: "Iglesia Cristiana Linaje Escogido",
    images: [
      {
        url: "/logo.png",
        width: 512,
        height: 512,
        alt: "Logotipo Iglesia Cristiana Linaje Escogido",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/logo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`scroll-smooth ${cormorantGaramond.variable} ${plusJakartaSans.variable}`}
    >
      <body className="min-h-screen bg-ivory text-navy antialiased selection:bg-gold selection:text-navy-deep">
        {children}
      </body>
    </html>
  );
}

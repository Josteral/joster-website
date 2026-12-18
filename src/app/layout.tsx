import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Silkscreen, VT323 } from "next/font/google";
import "./globals.css";

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const silkscreen = Silkscreen({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-pixel",
  display: "swap",
});

const vt323 = VT323({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-vt323",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://joster.site"),
  title: "José Terán — joster.site",
  description:
    "Sitio personal de José Terán (Joster): estudiante de Informática, TI y desarrollo web en theoideas. Estética retro Matrix × Star Wars en azul menta.",
  openGraph: {
    title: "José Terán — joster.site",
    description:
      "Estudiante de Informática, TI y desarrollo web en theoideas. Tecnología, fe y negocios con estética retro azul menta.",
    url: "https://joster.site",
    siteName: "joster.site",
    locale: "es_ES",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "José Terán — joster.site",
    description:
      "Estudiante de Informática, TI y desarrollo web en theoideas.",
    creator: "@Jose_Teran09",
  },
};

export const viewport: Viewport = {
  themeColor: "#02060b",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${jetbrainsMono.variable} ${silkscreen.variable} ${vt323.variable}`}
    >
      <body className="min-h-screen bg-[#02060b] text-[#e4fbff] antialiased">
        {/* Filtro SVG global para el modo Holograma Azul Menta estilo Star Wars */}
        <svg
          aria-hidden="true"
          className="pointer-events-none fixed h-0 w-0 overflow-hidden"
        >
          <defs>
            <filter
              id="starwars-mint-holo"
              colorInterpolationFilters="sRGB"
            >
              <feColorMatrix
                type="matrix"
                values="
                  0.10 0.20 0.08 0 0.00
                  0.32 0.62 0.20 0 0.05
                  0.34 0.66 0.28 0 0.10
                  0    0    0    1 0
                "
              />
            </filter>
          </defs>
        </svg>
        {children}
      </body>
    </html>
  );
}

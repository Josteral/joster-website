"use client";

import { useState } from "react";
import { MatrixStarfieldCanvas } from "./MatrixStarfieldCanvas";
import { HoloHeader } from "./HoloHeader";
import { HeroSection } from "./HeroSection";
import { ProjectsSection } from "./ProjectsSection";
import { AboutSection } from "./AboutSection";
import { Footer } from "./Footer";

export function SiteExperience() {
  const [hyperdrive, setHyperdrive] = useState(false);
  const [crtEnabled, setCrtEnabled] = useState(true);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#02060b] text-[#e4fbff]">
      {/* Fondo interactivo Matrix Azul Menta + Campo Estelar Star Wars */}
      <MatrixStarfieldCanvas hyperdrive={hyperdrive} />

      {/* Viñeta sutil para máxima legibilidad del contenido */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[1] bg-[radial-gradient(ellipse_at_top,rgba(14,165,233,0.08)_0%,rgba(2,6,11,0.52)_55%,rgba(2,6,11,0.88)_100%)]"
      />

      {/* Scanlines CRT opcionales */}
      {crtEnabled && (
        <div
          aria-hidden="true"
          className="crt-scanlines pointer-events-none fixed inset-0 z-30 opacity-75"
        />
      )}

      {/* Contenido principal */}
      <div className="relative z-10 flex min-h-screen flex-col">
        <HoloHeader
          hyperdrive={hyperdrive}
          onToggleHyperdrive={() => setHyperdrive((prev) => !prev)}
          crtEnabled={crtEnabled}
          onToggleCrt={() => setCrtEnabled((prev) => !prev)}
        />
        <main className="flex-1">
          <HeroSection />
          <ProjectsSection />
          <AboutSection
            hyperdrive={hyperdrive}
            onToggleHyperdrive={() => setHyperdrive((prev) => !prev)}
          />
        </main>
        <Footer />
      </div>
    </div>
  );
}

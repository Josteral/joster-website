"use client";

import { PROFILE } from "@/data/profile";

interface HoloHeaderProps {
  hyperdrive: boolean;
  onToggleHyperdrive: () => void;
  crtEnabled: boolean;
  onToggleCrt: () => void;
}

export function HoloHeader({
  hyperdrive,
  onToggleHyperdrive,
  crtEnabled,
  onToggleCrt,
}: HoloHeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b-2 border-[#12324f] bg-[#02060b]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        {/* Identificador HUD */}
        <a
          href="#inicio"
          className="group flex items-center gap-2.5 text-left focus:outline-none"
        >
          <span className="relative flex h-3 w-3 items-center justify-center">
            <span className="absolute inline-flex h-full w-full animate-ping bg-[#4fffe0] opacity-60" />
            <span className="relative inline-flex h-2.5 w-2.5 bg-[#4fffe0] shadow-[0_0_8px_#4fffe0]" />
          </span>
          <span className="font-pixel text-xs tracking-wider text-[#8affec] transition-colors group-hover:text-white sm:text-sm">
            {PROFILE.domain.toUpperCase()}
          </span>
        </a>

        {/* Navegación principal */}
        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-6 text-xs tracking-widest text-[#82b8d1] md:flex"
        >
          <a
            href="#inicio"
            className="font-pixel transition-colors hover:text-[#4fffe0]"
          >
            [INICIO]
          </a>
          <a
            href="#proyectos"
            className="font-pixel transition-colors hover:text-[#4fffe0]"
          >
            [PROYECTOS]
          </a>
          <a
            href="#sobre-mi"
            className="font-pixel transition-colors hover:text-[#4fffe0]"
          >
            [SOBRE MÍ]
          </a>
          <a
            href="#consola"
            className="font-pixel transition-colors hover:text-[#4fffe0]"
          >
            [TERMINAL]
          </a>
        </nav>

        {/* Controles retro del sistema */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleHyperdrive}
            aria-pressed={hyperdrive}
            className={`font-pixel cursor-pointer border-2 px-2.5 py-1.5 text-[10px] transition-colors sm:text-xs ${
              hyperdrive
                ? "border-[#4fffe0] bg-[#4fffe0]/20 text-[#b8fff3] shadow-[0_0_16px_rgba(79,255,224,0.35)]"
                : "border-[#163d60] bg-[#061422]/90 text-[#7eb8d6] hover:border-[#22d3ee] hover:text-[#8affec]"
            }`}
            title="Activar o desactivar el salto al hiperespacio"
          >
            {hyperdrive ? "★ HIPER: ON" : "☆ HIPER"}
          </button>

          <button
            type="button"
            onClick={onToggleCrt}
            aria-pressed={crtEnabled}
            className={`font-pixel hidden cursor-pointer border-2 px-2.5 py-1.5 text-[10px] transition-colors sm:inline-flex sm:text-xs ${
              crtEnabled
                ? "border-[#22d3ee] bg-[#0ea5e9]/15 text-[#9ceeff]"
                : "border-[#163d60] bg-[#061422]/90 text-[#6694ad] hover:border-[#22d3ee] hover:text-[#9ceeff]"
            }`}
            title="Alternar efecto retro de líneas CRT"
          >
            CRT:{crtEnabled ? "ON" : "OFF"}
          </button>
        </div>
      </div>
    </header>
  );
}

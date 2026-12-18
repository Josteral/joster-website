import { PROFILE } from "@/data/profile";
import { PixelStarfighter } from "./PixelArt";

export function Footer() {
  return (
    <footer className="relative z-10 border-t-2 border-[#12324f] bg-[#02060b]/90">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-7 text-center text-xs text-[#6ea4c2] sm:flex-row sm:px-6 sm:text-left">
        <div className="flex items-center gap-3">
          <PixelStarfighter className="h-4 w-7 shrink-0 opacity-85" />
          <p>
            © {new Date().getFullYear()}{" "}
            <span className="text-[#8affec]">{PROFILE.name}</span> ·{" "}
            <span className="font-pixel text-[10px] text-[#38bdf8]">
              {PROFILE.domain.toUpperCase()}
            </span>
          </p>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-[#568aa8]">
            HECHO CON PROPÓSITO Y ESTÉTICA RETRO AZUL MENTA
          </span>
          <a
            href="#inicio"
            className="font-pixel border border-[#184366] bg-[#051422] px-2.5 py-1 text-[10px] text-[#7efce8] transition-colors hover:border-[#4fffe0] hover:text-white"
          >
            ↑ SUBIR
          </a>
        </div>
      </div>
    </footer>
  );
}

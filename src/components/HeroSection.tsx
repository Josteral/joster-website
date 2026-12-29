"use client";

import { useState } from "react";
import { PROFILE } from "@/data/profile";
import { PixelHackerSprite, PixelSocialIcon } from "./PixelArt";

type AvatarMode = "pixel" | "holo" | "photo";

export function HeroSection() {
  const [avatarMode, setAvatarMode] = useState<AvatarMode>("pixel");

  return (
    <section
      id="inicio"
      className="relative mx-auto flex min-h-[calc(100vh-64px)] max-w-6xl items-center px-4 py-14 sm:px-6 lg:py-20"
    >
      <div className="grid w-full items-center gap-12 lg:grid-cols-[1.22fr_0.78fr] lg:gap-10">
        {/* Columna izquierda: Identidad, rol y enlaces */}
        <div className="space-y-7">
          {/* Eyebrow consola */}
          <div className="inline-flex items-center gap-2 border-2 border-[#164166] bg-[#04111d]/90 px-3 py-1.5 text-xs text-[#4fffe0] shadow-[3px_3px_0_0_rgba(14,165,233,0.3)]">
            <span className="font-pixel text-[11px] text-[#22d3ee]">&gt;_</span>
            <span className="tracking-wider">{PROFILE.eyebrow}</span>
          </div>

          {/* Título principal Pixel Art */}
          <div className="space-y-4">
            <p className="font-terminal text-xl tracking-[0.18em] text-[#38bdf8] uppercase sm:text-2xl">
              HOLONET // OPERADOR: {PROFILE.alias.toUpperCase()}
            </p>
            <h1 className="font-pixel holo-text-glow text-4xl leading-tight font-bold text-[#e6fffa] sm:text-5xl lg:text-6xl">
              {PROFILE.name}
            </h1>
            <p className="flex flex-wrap items-center gap-x-2 text-base leading-relaxed font-medium text-[#7efce8] sm:text-lg">
              <span>{PROFILE.role}</span>
              <span
                aria-hidden="true"
                className="animate-blink inline-block h-5 w-2.5 bg-[#4fffe0] align-middle"
              />
            </p>
          </div>

          {/* Breve bajada */}
          <p className="max-w-2xl text-sm leading-7 text-[#a9d5e8] sm:text-base">
            {PROFILE.tagline}
          </p>

          {/* Acciones principales */}
          <div className="flex flex-wrap items-center gap-4 pt-1">
            <a
              href="#proyectos"
              className="pixel-btn font-pixel px-5 py-3 text-xs sm:text-sm"
            >
              <span>VER PROYECTOS</span>
              <span aria-hidden="true">↓</span>
            </a>
            <a
              href="#sobre-mi"
              className="pixel-btn-secondary font-pixel px-5 py-3 text-xs sm:text-sm"
            >
              <span>SOBRE MÍ</span>
            </a>
            <a
              href="#consola"
              className="pixel-btn-secondary font-pixel px-5 py-3 text-xs sm:text-sm"
            >
              <span>TERMINAL</span>
              <span aria-hidden="true">&gt;_</span>
            </a>
          </div>

          {/* Enlaces sociales con íconos Pixel Art */}
          <div className="pt-2">
            <p className="mb-3 text-[11px] tracking-[0.2em] text-[#5e96b5] uppercase">
              // CANALES DE COMUNICACIÓN
            </p>
            <div className="flex flex-wrap gap-3">
              {PROFILE.socials.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2.5 border-2 border-[#143a5c] bg-[#05121f]/90 px-3.5 py-2 text-xs text-[#9bd4eb] transition-all hover:-translate-y-0.5 hover:border-[#4fffe0] hover:bg-[#082236] hover:text-[#b8fff3] hover:shadow-[0_0_18px_rgba(79,255,224,0.2)]"
                >
                  <PixelSocialIcon
                    id={social.id}
                    className="h-4 w-4 text-[#4fffe0] transition-transform group-hover:scale-110"
                  />
                  <span className="font-pixel text-[11px]">{social.label}</span>
                  <span className="text-[#5e99b8] group-hover:text-[#7efce8]">
                    {social.handle}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Columna derecha: Holoproyector Star Wars + Switch Pixel Hacker / Foto Holograma */}
        <div className="flex flex-col items-center">
          <div className="pixel-panel-mint w-full max-w-[360px] p-4 sm:p-5">
            {/* Barra superior de transmisión del holoproyector */}
            <div className="mb-3 flex items-center justify-between border-b border-[#164166] pb-2 text-[10px] tracking-widest text-[#69b5d4]">
              <span className="flex items-center gap-1.5 font-pixel text-[#4fffe0]">
                <span className="h-2 w-2 bg-[#4fffe0]" />
                HOLOPROYECTOR
              </span>
              <span>FREQ 44.8 MHz</span>
            </div>

            {/* Pantalla del holoproyector */}
            <div className="pixel-grid-bg relative aspect-square w-full overflow-hidden border-2 border-[#1b5078] bg-[#020a12]">
              {/* Haz de luz holográfico desde la base */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#4fffe0]/20 via-[#0ea5e9]/8 to-transparent"
              />

              {/* Contenido proyectado */}
              <div className="animate-holo-flicker relative z-10 flex h-full w-full items-center justify-center">
                {avatarMode === "pixel" ? (
                  <div className="animate-holo-float flex flex-col items-center">
                    <PixelHackerSprite className="h-56 w-56 drop-shadow-[0_0_18px_rgba(79,255,224,0.4)] sm:h-60 sm:w-60" />
                  </div>
                ) : (
                  <div className="relative h-full w-full">
                    <img
                      src={PROFILE.avatarPhoto}
                      alt="Foto de José Terán proyectada en estilo holograma azul menta"
                      className={`h-full w-full object-cover object-top transition-all duration-300 ${
                        avatarMode === "holo"
                          ? "holo-photo-projection opacity-90"
                          : "holo-photo-clear"
                      }`}
                    />
                    {/* Tinte de borde azul menta estilo proyección Star Wars */}
                    {avatarMode === "holo" && (
                      <>
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_45%,rgba(2,10,18,0.85)_100%)]"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(to_bottom,rgba(79,255,224,0.14)_0px,rgba(79,255,224,0.14)_1px,transparent_1px,transparent_4px)]"
                        />
                      </>
                    )}
                  </div>
                )}
              </div>

              {/* Línea de escaneo holográfico */}
              <div
                aria-hidden="true"
                className="animate-holo-scan pointer-events-none absolute inset-x-0 top-0 z-20 h-14 bg-gradient-to-b from-transparent via-[#4fffe0]/22 to-transparent"
              />

              {/* Retículas de esquina estilo HUD */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-2 left-2 z-20 h-3 w-3 border-t-2 border-l-2 border-[#4fffe0]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-2 right-2 z-20 h-3 w-3 border-t-2 border-r-2 border-[#4fffe0]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-2 left-2 z-20 h-3 w-3 border-b-2 border-l-2 border-[#4fffe0]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-2 bottom-2 z-20 h-3 w-3 border-r-2 border-b-2 border-[#4fffe0]"
              />

              {/* Etiqueta inferior dentro del visor */}
              <div className="pointer-events-none absolute right-2 bottom-2 left-2 z-20 flex items-center justify-between bg-[#020912]/80 px-2 py-1 text-[10px] text-[#7efce8]">
                <span className="font-pixel">
                  {avatarMode === "pixel"
                    ? "MODO: HACKER 8-BIT"
                    : avatarMode === "holo"
                      ? "MODO: HOLOGRAMA"
                      : "MODO: RETRATO"}
                </span>
                <span className="text-[#38bdf8]">REC ●</span>
              </div>
            </div>

            {/* Selector interactivo para comparar Hacker Pixel Art vs Foto Holograma */}
            <div className="mt-3.5 space-y-2">
              <div
                role="tablist"
                aria-label="Modo de proyección del avatar"
                className="grid grid-cols-3 gap-1.5"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={avatarMode === "pixel"}
                  onClick={() => setAvatarMode("pixel")}
                  className={`font-pixel cursor-pointer border-2 px-2 py-1.5 text-[10px] transition-colors ${
                    avatarMode === "pixel"
                      ? "border-[#4fffe0] bg-[#4fffe0]/20 text-[#c9fff6]"
                      : "border-[#143757] bg-[#04101c] text-[#73a9c7] hover:border-[#22d3ee] hover:text-[#9ef0ff]"
                  }`}
                >
                  PIXEL
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={avatarMode === "holo"}
                  onClick={() => setAvatarMode("holo")}
                  className={`font-pixel cursor-pointer border-2 px-2 py-1.5 text-[10px] transition-colors ${
                    avatarMode === "holo"
                      ? "border-[#4fffe0] bg-[#4fffe0]/20 text-[#c9fff6]"
                      : "border-[#143757] bg-[#04101c] text-[#73a9c7] hover:border-[#22d3ee] hover:text-[#9ef0ff]"
                  }`}
                >
                  HOLO FOTO
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={avatarMode === "photo"}
                  onClick={() => setAvatarMode("photo")}
                  className={`font-pixel cursor-pointer border-2 px-2 py-1.5 text-[10px] transition-colors ${
                    avatarMode === "photo"
                      ? "border-[#4fffe0] bg-[#4fffe0]/20 text-[#c9fff6]"
                      : "border-[#143757] bg-[#04101c] text-[#73a9c7] hover:border-[#22d3ee] hover:text-[#9ef0ff]"
                  }`}
                >
                  ORIGINAL
                </button>
              </div>
              <p className="text-center text-[11px] text-[#6ba4c2]">
                Cambia la señal entre avatar pixel art y proyección real
              </p>
            </div>
          </div>

          {/* Base física pixel art del holoproyector */}
          <div
            aria-hidden="true"
            className="mt-2 flex flex-col items-center gap-1"
          >
            <div className="h-2 w-48 border-x-2 border-b-2 border-[#22d3ee]/60 bg-[#082238] shadow-[0_0_16px_rgba(79,255,224,0.28)]" />
            <div className="h-1.5 w-60 bg-[#12324f]" />
          </div>
        </div>
      </div>
    </section>
  );
}

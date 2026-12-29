import React from "react";

interface IconProps {
  className?: string;
}

/**
 * Sprite Pixel Art 24x24: Hacker retro con capucha azul oscuro,
 * visor azul menta brillante (estilo Matrix) y consola holográfica.
 */
export function PixelHackerSprite({ className = "w-44 h-44" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      shapeRendering="crispEdges"
      className={className}
      role="img"
      aria-label="Avatar pixel art de hacker retro en azul menta"
    >
      {/* Partículas Matrix flotantes alrededor */}
      <rect x="2" y="3" width="1" height="1" fill="#4fffe0" opacity="0.85" />
      <rect x="2" y="5" width="1" height="1" fill="#22d3ee" opacity="0.5" />
      <rect x="3" y="8" width="1" height="1" fill="#0ea5e9" opacity="0.45" />
      <rect x="21" y="4" width="1" height="1" fill="#8affec" opacity="0.9" />
      <rect x="21" y="6" width="1" height="1" fill="#22d3ee" opacity="0.55" />
      <rect x="20" y="9" width="1" height="1" fill="#0ea5e9" opacity="0.45" />
      <rect x="4" y="2" width="1" height="1" fill="#22d3ee" opacity="0.6" />
      <rect x="19" y="2" width="1" height="1" fill="#4fffe0" opacity="0.7" />

      {/* Contorno exterior de la capucha (azul hielo / cian sutil) */}
      <rect x="8" y="2" width="8" height="1" fill="#22d3ee" />
      <rect x="6" y="3" width="2" height="1" fill="#22d3ee" />
      <rect x="16" y="3" width="2" height="1" fill="#22d3ee" />
      <rect x="5" y="4" width="1" height="7" fill="#0ea5e9" />
      <rect x="18" y="4" width="1" height="7" fill="#0ea5e9" />
      <rect x="4" y="11" width="1" height="4" fill="#0ea5e9" />
      <rect x="19" y="11" width="1" height="4" fill="#0ea5e9" />

      {/* Interior principal de la capucha (azules profundos) */}
      <rect x="8" y="3" width="8" height="2" fill="#0f2c48" />
      <rect x="6" y="4" width="12" height="7" fill="#0b2238" />
      <rect x="7" y="4" width="10" height="1" fill="#164066" />
      <rect x="5" y="11" width="14" height="5" fill="#0b2238" />
      <rect x="4" y="15" width="16" height="4" fill="#0f2c48" />

      {/* Pliegues / luces de la capucha y hombros */}
      <rect x="6" y="5" width="1" height="6" fill="#184770" />
      <rect x="17" y="5" width="1" height="6" fill="#071829" />
      <rect x="5" y="14" width="2" height="2" fill="#164066" />
      <rect x="17" y="14" width="2" height="2" fill="#164066" />
      <rect x="3" y="16" width="1" height="4" fill="#22d3ee" opacity="0.65" />
      <rect x="20" y="16" width="1" height="4" fill="#22d3ee" opacity="0.65" />
      <rect x="4" y="19" width="16" height="2" fill="#081a2c" />

      {/* Sombra del rostro bajo la capucha */}
      <rect x="8" y="6" width="8" height="6" fill="#020810" />
      <rect x="7" y="7" width="10" height="4" fill="#020810" />

      {/* Visor / Lentes Hacker retro estilo Matrix en azul menta */}
      <rect x="7" y="8" width="4" height="2" fill="#4fffe0" />
      <rect x="13" y="8" width="4" height="2" fill="#4fffe0" />
      <rect x="11" y="8" width="2" height="1" fill="#0ea5e9" />
      {/* Reflejo blanco-menta en el visor */}
      <rect x="8" y="8" width="2" height="1" fill="#d2fff7" />
      <rect x="14" y="8" width="2" height="1" fill="#d2fff7" />
      {/* Halo inferior del visor */}
      <rect x="8" y="10" width="3" height="1" fill="#0ea5e9" opacity="0.6" />
      <rect x="13" y="10" width="3" height="1" fill="#0ea5e9" opacity="0.6" />

      {/* Cuello / cremallera brillante azul menta */}
      <rect x="11" y="13" width="2" height="3" fill="#133a5e" />
      <rect x="11" y="14" width="1" height="1" fill="#4fffe0" opacity="0.7" />

      {/* Resplandor de la pantalla hacia el torso */}
      <rect x="7" y="15" width="10" height="1" fill="#4fffe0" opacity="0.25" />

      {/* Laptop / Consola Holográfica Pixel Art */}
      <rect x="6" y="16" width="12" height="5" fill="#184770" />
      <rect x="7" y="17" width="10" height="3" fill="#030c15" />
      {/* Emblema / código brillante en la tapa del equipo */}
      <rect x="9" y="18" width="2" height="1" fill="#4fffe0" />
      <rect x="12" y="18" width="3" height="1" fill="#22d3ee" />
      <rect x="10" y="19" width="4" height="1" fill="#0ea5e9" />
      {/* Borde superior luminoso */}
      <rect x="6" y="16" width="12" height="1" fill="#4fffe0" />
      {/* Base del teclado */}
      <rect x="4" y="21" width="16" height="1" fill="#22d3ee" />
      <rect x="5" y="22" width="14" height="1" fill="#0ea5e9" opacity="0.65" />
    </svg>
  );
}

/**
 * Holocrón estilo Star Wars en Pixel Art azul menta (para Josué 1:9).
 */
export function PixelHolocron({ className = "w-10 h-10" }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      {/* Marco octogonal/cúbico del holocrón */}
      <rect x="4" y="1" width="8" height="1" fill="#4fffe0" />
      <rect x="2" y="2" width="2" height="1" fill="#4fffe0" />
      <rect x="12" y="2" width="2" height="1" fill="#4fffe0" />
      <rect x="1" y="3" width="1" height="10" fill="#22d3ee" />
      <rect x="14" y="3" width="1" height="10" fill="#22d3ee" />
      <rect x="2" y="13" width="2" height="1" fill="#4fffe0" />
      <rect x="12" y="13" width="2" height="1" fill="#4fffe0" />
      <rect x="4" y="14" width="8" height="1" fill="#4fffe0" />

      {/* Cuerpo interior azul espacial */}
      <rect x="2" y="3" width="12" height="10" fill="#071e32" />
      <rect x="4" y="2" width="8" height="12" fill="#071e32" />

      {/* Filigranas internas geométricas */}
      <rect x="4" y="4" width="8" height="1" fill="#0ea5e9" />
      <rect x="4" y="11" width="8" height="1" fill="#0ea5e9" />
      <rect x="4" y="4" width="1" height="8" fill="#0ea5e9" />
      <rect x="11" y="4" width="1" height="8" fill="#0ea5e9" />

      {/* Núcleo luminoso azul menta */}
      <rect x="6" y="6" width="4" height="4" fill="#22d3ee" />
      <rect x="7" y="5" width="2" height="6" fill="#4fffe0" />
      <rect x="5" y="7" width="6" height="2" fill="#4fffe0" />
      <rect x="7" y="7" width="2" height="2" fill="#d9fff8" />
    </svg>
  );
}

/**
 * Nave estelar retro estilo Star Wars en Pixel Art.
 */
export function PixelStarfighter({ className = "w-8 h-5" }: IconProps) {
  return (
    <svg
      viewBox="0 0 18 10"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      {/* Cañones y alas */}
      <rect x="3" y="1" width="4" height="1" fill="#22d3ee" />
      <rect x="3" y="8" width="4" height="1" fill="#22d3ee" />
      <rect x="4" y="2" width="3" height="2" fill="#0ea5e9" />
      <rect x="4" y="6" width="3" height="2" fill="#0ea5e9" />
      {/* Fuselaje central */}
      <rect x="2" y="4" width="13" height="2" fill="#4fffe0" />
      <rect x="15" y="4" width="2" height="2" fill="#b8fff3" />
      {/* Cabina */}
      <rect x="8" y="3" width="3" height="1" fill="#8affec" />
      <rect x="8" y="6" width="3" height="1" fill="#8affec" />
      {/* Propulsores azul menta */}
      <rect x="0" y="4" width="2" height="2" fill="#38bdf8" />
      <rect x="1" y="3" width="1" height="1" fill="#4fffe0" />
      <rect x="1" y="6" width="1" height="1" fill="#4fffe0" />
    </svg>
  );
}

/**
 * Íconos sociales 12x12 en Pixel Art para GitHub, X e Instagram.
 */
export function PixelSocialIcon({
  id,
  className = "w-4 h-4",
}: {
  id: "github" | "x" | "instagram";
  className?: string;
}) {
  if (id === "github") {
    return (
      <svg
        viewBox="0 0 12 12"
        shapeRendering="crispEdges"
        className={className}
        aria-hidden="true"
      >
        <rect x="2" y="1" width="2" height="2" fill="currentColor" />
        <rect x="8" y="1" width="2" height="2" fill="currentColor" />
        <rect x="2" y="3" width="8" height="5" fill="currentColor" />
        <rect x="1" y="4" width="10" height="3" fill="currentColor" />
        {/* Ojos oscuros */}
        <rect x="3" y="5" width="2" height="1" fill="#02060b" />
        <rect x="7" y="5" width="2" height="1" fill="#02060b" />
        {/* Base / cuerpo */}
        <rect x="3" y="8" width="6" height="3" fill="currentColor" />
        <rect x="5" y="9" width="2" height="2" fill="#02060b" />
        <rect x="1" y="9" width="2" height="1" fill="currentColor" />
      </svg>
    );
  }

  if (id === "x") {
    return (
      <svg
        viewBox="0 0 12 12"
        shapeRendering="crispEdges"
        className={className}
        aria-hidden="true"
      >
        <rect x="1" y="1" width="2" height="2" fill="currentColor" />
        <rect x="3" y="3" width="2" height="2" fill="currentColor" />
        <rect x="5" y="5" width="2" height="2" fill="currentColor" />
        <rect x="7" y="7" width="2" height="2" fill="currentColor" />
        <rect x="9" y="9" width="2" height="2" fill="currentColor" />
        <rect x="9" y="1" width="2" height="2" fill="currentColor" />
        <rect x="7" y="3" width="2" height="2" fill="currentColor" />
        <rect x="3" y="7" width="2" height="2" fill="currentColor" />
        <rect x="1" y="9" width="2" height="2" fill="currentColor" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 12 12"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="1" width="8" height="1" fill="currentColor" />
      <rect x="2" y="10" width="8" height="1" fill="currentColor" />
      <rect x="1" y="2" width="1" height="8" fill="currentColor" />
      <rect x="10" y="2" width="1" height="8" fill="currentColor" />
      {/* Lente central */}
      <rect x="4" y="4" width="4" height="1" fill="currentColor" />
      <rect x="4" y="7" width="4" height="1" fill="currentColor" />
      <rect x="4" y="4" width="1" height="4" fill="currentColor" />
      <rect x="7" y="4" width="1" height="4" fill="currentColor" />
      {/* Flash */}
      <rect x="8" y="3" width="1" height="1" fill="currentColor" />
    </svg>
  );
}

/**
 * Droide / Agente IA retro en Pixel Art 16x16 para el proyecto Rapidito.
 */
export function PixelDroidBot({ className = "w-11 h-11" }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      {/* Antena luminosa */}
      <rect x="7" y="1" width="2" height="1" fill="#8affec" />
      <rect x="7" y="2" width="2" height="2" fill="#22d3ee" />
      {/* Señal inalámbrica lateral */}
      <rect x="4" y="1" width="1" height="1" fill="#4fffe0" opacity="0.7" />
      <rect x="11" y="1" width="1" height="1" fill="#4fffe0" opacity="0.7" />

      {/* Cabeza del droide */}
      <rect x="3" y="4" width="10" height="1" fill="#4fffe0" />
      <rect x="2" y="5" width="12" height="6" fill="#0b253d" />
      <rect x="2" y="5" width="1" height="6" fill="#22d3ee" />
      <rect x="13" y="5" width="1" height="6" fill="#22d3ee" />
      <rect x="3" y="11" width="10" height="1" fill="#0ea5e9" />

      {/* Visor oscuro */}
      <rect x="4" y="6" width="8" height="4" fill="#020810" />
      {/* Ojos LED azul menta */}
      <rect x="5" y="7" width="2" height="2" fill="#4fffe0" />
      <rect x="9" y="7" width="2" height="2" fill="#4fffe0" />
      <rect x="5" y="7" width="1" height="1" fill="#e6fffa" />
      <rect x="9" y="7" width="1" height="1" fill="#e6fffa" />

      {/* Base / cuerpo con rayo de energía */}
      <rect x="5" y="12" width="6" height="2" fill="#0f2c48" />
      <rect x="6" y="12" width="4" height="1" fill="#22d3ee" />
      <rect x="4" y="14" width="8" height="1" fill="#184770" />
    </svg>
  );
}

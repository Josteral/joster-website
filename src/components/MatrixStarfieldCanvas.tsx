"use client";

import { useEffect, useRef } from "react";

interface MatrixStarfieldCanvasProps {
  hyperdrive: boolean;
}

interface Star {
  x: number;
  y: number;
  z: number;
  size: number;
  color: string;
}

const MATRIX_CHARS =
  "01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン◈◇◆▣▤▥0123456789ABCDEF";

const STAR_COLORS = ["#e4fbff", "#8affec", "#4fffe0", "#38bdf8", "#0284c7"];

export function MatrixStarfieldCanvas({
  hyperdrive,
}: MatrixStarfieldCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const hyperdriveRef = useRef(hyperdrive);

  useEffect(() => {
    hyperdriveRef.current = hyperdrive;
  }, [hyperdrive]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const fontSize = 15;
    let columns = Math.ceil(width / (fontSize * 1.45));
    let drops: number[] = [];
    let speeds: number[] = [];
    let stars: Star[] = [];

    const initScene = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      columns = Math.ceil(width / (fontSize * 1.45));
      drops = Array.from({ length: columns }, () =>
        Math.floor(Math.random() * -(height / fontSize))
      );
      speeds = Array.from(
        { length: columns },
        () => 0.45 + Math.random() * 0.75
      );

      const starCount = Math.min(130, Math.max(65, Math.floor(width / 12)));
      stars = Array.from({ length: starCount }, () => ({
        x: (Math.random() - 0.5) * width,
        y: (Math.random() - 0.5) * height,
        z: Math.random() * width,
        size: Math.random() > 0.75 ? 3 : 2,
        color: STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)],
      }));

      ctx.fillStyle = "#02060b";
      ctx.fillRect(0, 0, width, height);
    };

    initScene();

    // Si el usuario prefiere movimiento reducido, dibujamos un fondo estático elegante
    if (reducedMotion) {
      ctx.fillStyle = "#02060b";
      ctx.fillRect(0, 0, width, height);
      for (const s of stars) {
        const sx = s.x + width / 2;
        const sy = s.y + height / 2;
        ctx.fillStyle = s.color;
        ctx.globalAlpha = 0.65;
        ctx.fillRect(Math.round(sx), Math.round(sy), s.size, s.size);
      }
      ctx.globalAlpha = 1;
      return;
    }

    let animationId = 0;
    let lastTime = 0;
    let paused = false;

    const handleVisibility = () => {
      paused = document.hidden;
    };

    window.addEventListener("resize", initScene);
    document.addEventListener("visibilitychange", handleVisibility);

    const draw = (time: number) => {
      animationId = window.requestAnimationFrame(draw);
      if (paused) return;

      // Limitamos suavemente a ~30fps para estética retro auténtica y bajo consumo
      if (time - lastTime < 33) return;
      lastTime = time;

      const isHyper = hyperdriveRef.current;

      // Desvanecimiento sutil para estelas Matrix + Hiperespacio
      ctx.fillStyle = isHyper
        ? "rgba(2, 6, 11, 0.22)"
        : "rgba(2, 6, 11, 0.17)";
      ctx.fillRect(0, 0, width, height);

      // 1. Campo estelar pixelado (con salto al hiperespacio estilo Star Wars)
      const cx = width / 2;
      const cy = height / 2;
      const starSpeed = isHyper ? 24 : 1.8;

      for (const s of stars) {
        const prevZ = s.z;
        s.z -= starSpeed;
        if (s.z <= 1) {
          s.x = (Math.random() - 0.5) * width;
          s.y = (Math.random() - 0.5) * height;
          s.z = width;
          continue;
        }

        const sx = (s.x / s.z) * (width * 0.72) + cx;
        const sy = (s.y / s.z) * (width * 0.72) + cy;

        if (sx < -20 || sx > width + 20 || sy < -20 || sy > height + 20) {
          continue;
        }

        if (isHyper) {
          const px = (s.x / prevZ) * (width * 0.72) + cx;
          const py = (s.y / prevZ) * (width * 0.72) + cy;
          ctx.strokeStyle = s.color;
          ctx.lineWidth = s.size === 3 ? 2 : 1.5;
          ctx.globalAlpha = 0.85;
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(sx, sy);
          ctx.stroke();
        } else {
          ctx.fillStyle = s.color;
          const depthAlpha = Math.min(0.85, Math.max(0.18, 1 - s.z / width));
          ctx.globalAlpha = depthAlpha;
          const pxSize = s.z < width * 0.35 ? s.size : 2;
          ctx.fillRect(Math.round(sx), Math.round(sy), pxSize, pxSize);
        }
      }

      // 2. Lluvia Matrix en tonos azul menta, cian y azul profundo
      ctx.globalAlpha = 1;
      ctx.font = `600 ${fontSize}px monospace`;

      const colStep = fontSize * 1.45;
      for (let i = 0; i < drops.length; i++) {
        const x = Math.round(i * colStep);
        const y = Math.round(drops[i] * fontSize);

        if (y > -fontSize && y < height + fontSize) {
          const char =
            MATRIX_CHARS[Math.floor(Math.random() * MATRIX_CHARS.length)];

          // Cabeza luminosa azul menta o cian hielo
          const tone = i % 4;
          if (tone === 0) {
            ctx.fillStyle = "rgba(138, 255, 236, 0.55)";
          } else if (tone === 1) {
            ctx.fillStyle = "rgba(79, 255, 224, 0.42)";
          } else if (tone === 2) {
            ctx.fillStyle = "rgba(34, 211, 238, 0.36)";
          } else {
            ctx.fillStyle = "rgba(14, 165, 233, 0.32)";
          }

          ctx.fillText(char, x, y);

          // Destello ocasional en la punta de la cascada
          if (Math.random() > 0.92) {
            ctx.fillStyle = "rgba(218, 255, 249, 0.78)";
            ctx.fillText(char, x, y);
          }
        }

        drops[i] += isHyper ? speeds[i] * 2.1 : speeds[i] * 0.7;

        if (drops[i] * fontSize > height && Math.random() > 0.965) {
          drops[i] = Math.floor(Math.random() * -18);
        }
      }
    };

    animationId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener("resize", initScene);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}

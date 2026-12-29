"use client";

import { useState, type FormEvent } from "react";
import { PROFILE, PROJECTS } from "@/data/profile";
import { PixelHolocron, PixelStarfighter } from "./PixelArt";

interface AboutSectionProps {
  hyperdrive: boolean;
  onToggleHyperdrive: () => void;
}

interface TerminalLine {
  id: number;
  type: "cmd" | "out" | "accent";
  text: string;
}

const QUICK_COMMANDS = [
  "help",
  "rapidito",
  "whoami",
  "theoideas",
  "josue",
  "redes",
  "hyperdrive",
  "clear",
];

const INITIAL_HISTORY: TerminalLine[] = [
  {
    id: 1,
    type: "accent",
    text: "HOLONET OS v2.6 // Conexión cifrada establecida con joster.site",
  },
  {
    id: 2,
    type: "out",
    text: 'Escribe "help" o haz clic en un comando rápido para explorar.',
  },
];

export function AboutSection({
  hyperdrive,
  onToggleHyperdrive,
}: AboutSectionProps) {
  const [history, setHistory] = useState<TerminalLine[]>(INITIAL_HISTORY);
  const [input, setInput] = useState("");
  const [lineCounter, setLineCounter] = useState(3);

  const runCommand = (rawCmd: string) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === "clear") {
      setHistory([
        {
          id: lineCounter,
          type: "accent",
          text: 'Consola limpia. Escribe "help" para ver los comandos disponibles.',
        },
      ]);
      setLineCounter((c) => c + 1);
      return;
    }

    const nextLines: TerminalLine[] = [
      { id: lineCounter, type: "cmd", text: `joster@holonet:~$ ${cmd}` },
    ];
    let offset = 1;
    const push = (text: string, type: "out" | "accent" = "out") => {
      nextLines.push({ id: lineCounter + offset, type, text });
      offset += 1;
    };

    switch (cmd) {
      case "help":
        push("Comandos disponibles:", "accent");
        push("  rapidito    → Ver mi proyecto SaaS Rapidito");
        push("  whoami      → Resumen del operador");
        push("  theoideas   → Mi rol actual en TI y desarrollo");
        push("  josue       → Mostrar escritura Josué 1:9");
        push("  redes       → Enlaces a GitHub, X e Instagram");
        push("  hyperdrive  → Activar/desactivar salto al hiperespacio");
        push("  clear       → Limpiar pantalla");
        break;
      case "rapidito":
      case "proyectos": {
        const rapidito = PROJECTS[0];
        push(`${rapidito.name} — ${rapidito.subtitle}`, "accent");
        push(
          "Agente de IA multimodal multi-tenant para Instagram DM, Messenger y comentarios, con catálogo, cobros (tasa BCV) y alertas en Telegram."
        );
        push(`Web en vivo → ${rapidito.liveUrl}`);
        break;
      }
      case "whoami":
        push("José Terán (Joster) — Estudiante de Informática.", "accent");
        push(
          "Joven cristiano apasionado por la tecnología, el desarrollo web y los negocios, con el objetivo de construir algo grande para ayudar a otros."
        );
        break;
      case "theoideas":
        push("Misión actual: theoideas", "accent");
        push(
          "Apoyo en TI, asesoría tecnológica y desarrollo web. Aprendiendo todos los días y resolviendo retos reales con código y criterio práctico."
        );
        break;
      case "josue":
      case "josue 1:9":
        push(`"${PROFILE.scripture.text}"`, "accent");
        push(`— ${PROFILE.scripture.reference} (${PROFILE.scripture.version})`);
        break;
      case "redes":
      case "links":
        push("Canales activos:", "accent");
        for (const s of PROFILE.socials) {
          push(`  ${s.label.padEnd(10)} → ${s.url}`);
        }
        break;
      case "hyperdrive":
      case "hiperespacio":
        onToggleHyperdrive();
        push(
          hyperdrive
            ? "Desactivando motores de hiperespacio... volviendo a velocidad crucero."
            : "¡SALTO AL HIPERESPACIO ACTIVADO! Estelas azul menta al 100%.",
          "accent"
        );
        break;
      default:
        push(
          `Comando no reconocido: "${cmd}". Prueba con "help", "whoami" o "josue".`
        );
    }

    setHistory((prev) => [...prev.slice(-14), ...nextLines]);
    setLineCounter((c) => c + offset);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    runCommand(input);
    setInput("");
  };

  return (
    <section
      id="sobre-mi"
      className="relative mx-auto max-w-6xl space-y-10 px-4 pt-8 pb-20 sm:px-6"
    >
      {/* Encabezado de sección con nave pixel art */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-[#12324f] pb-4">
        <div className="flex items-center gap-3">
          <PixelStarfighter className="h-5 w-9 shrink-0" />
          <div>
            <p className="text-[11px] tracking-[0.22em] text-[#38bdf8] uppercase">
              // ARCHIVO PERSONAL :: SECTOR 02
            </p>
            <h2 className="font-pixel text-2xl text-[#e6fffa] sm:text-3xl">
              SOBRE MÍ
            </h2>
          </div>
        </div>
        <span className="border border-[#184469] bg-[#04121f]/90 px-3 py-1 text-xs text-[#69b5d4]">
          ACCESO: PÚBLICO // ID: JOSTER-09
        </span>
      </div>

      {/* Grid principal: Dossier + Holocrón Josué 1:9 */}
      <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
        {/* Dossier biográfico */}
        <article className="pixel-panel flex flex-col justify-between p-6 sm:p-7">
          <div className="space-y-6">
            <div className="flex items-center justify-between border-b border-[#12324f] pb-3">
              <span className="font-pixel text-xs text-[#4fffe0]">
                &gt; DOSSIER_OPERADOR.TXT
              </span>
              <span className="text-xs text-[#5d97b5]">REV 2026</span>
            </div>

            {/* Metadatos rápidos */}
            <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {PROFILE.dossierMeta.map((item) => (
                <div
                  key={item.label}
                  className="border border-[#123554] bg-[#030d17]/90 px-3.5 py-2.5"
                >
                  <dt className="text-[10px] tracking-[0.2em] text-[#5c94b3]">
                    {item.label}
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-[#d5f8ff]">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Biografía en español */}
            <div className="space-y-4 text-sm leading-7 text-[#b3dced] sm:text-base">
              {PROFILE.bioParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Nota inferior discreta */}
          <div className="mt-6 flex items-center justify-between border-t border-[#12324f] pt-4 text-xs text-[#639cb8]">
            <span>ESTADO: APRENDIENDO Y CONSTRUYENDO</span>
            <span className="font-pixel text-[#4fffe0]">[OK]</span>
          </div>
        </article>

        {/* Holocrón destacado: Josué 1:9 */}
        <aside
          aria-label="Escritura Josué 1:9"
          className="pixel-panel-mint flex flex-col justify-between p-6 sm:p-7"
        >
          <div className="space-y-5">
            <div className="flex items-center justify-between border-b border-[#1c5475] pb-3">
              <div className="flex items-center gap-3">
                <PixelHolocron className="h-10 w-10 shrink-0 drop-shadow-[0_0_12px_rgba(79,255,224,0.45)]" />
                <div>
                  <p className="text-[10px] tracking-[0.22em] text-[#4fffe0]">
                    HOLOCRÓN // BRÚJULA
                  </p>
                  <h3 className="font-pixel text-base text-white">
                    {PROFILE.scripture.reference}
                  </h3>
                </div>
              </div>
              <span className="border border-[#22d3ee]/45 bg-[#031320] px-2 py-0.5 text-[10px] text-[#7efce8]">
                {PROFILE.scripture.version}
              </span>
            </div>

            <blockquote className="relative border-l-4 border-[#4fffe0] bg-[#03101c]/75 py-4 pr-4 pl-5">
              <p className="text-base leading-8 font-medium text-[#e8fffb] sm:text-lg">
                «{PROFILE.scripture.text}»
              </p>
            </blockquote>
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-[#184866] pt-4 text-xs text-[#79bfd9]">
            <span>BASE DE FE &amp; PROPÓSITO</span>
            <span className="font-pixel text-[11px] text-[#4fffe0]">
              ★ {PROFILE.scripture.reference.toUpperCase()}
            </span>
          </div>
        </aside>
      </div>

      {/* Módulos de intereses y habilidades */}
      <div className="space-y-5 pt-2">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="text-[11px] tracking-[0.22em] text-[#38bdf8] uppercase">
              // MÓDULOS DEL SISTEMA
            </p>
            <h3 className="font-pixel text-xl text-[#e6fffa] sm:text-2xl">
              INTERESES Y ENFOQUE
            </h3>
          </div>
          <p className="text-xs text-[#6fa6c4]">
            Áreas en las que crezco, trabajo y construyo día a día
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PROFILE.modules.map((mod) => (
            <div
              key={mod.code}
              className="pixel-panel group flex flex-col justify-between p-5 transition-colors hover:border-[#4fffe0]/70"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-pixel text-[10px] text-[#38bdf8]">
                    {mod.code}
                  </span>
                  {/* Barra de nivel pixelada 8-bit */}
                  <div
                    aria-label={`Nivel ${mod.level} de 10`}
                    className="flex gap-1"
                  >
                    {Array.from({ length: 10 }).map((_, idx) => (
                      <span
                        key={idx}
                        className={`h-2.5 w-1.5 ${
                          idx < mod.level
                            ? idx >= 7
                              ? "bg-[#4fffe0] shadow-[0_0_6px_rgba(79,255,224,0.6)]"
                              : "bg-[#22d3ee]"
                            : "bg-[#0e2942]"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <h4 className="font-pixel text-sm text-[#e6fffa] transition-colors group-hover:text-[#7efce8]">
                  {mod.title}
                </h4>

                <p className="text-xs leading-6 text-[#99cbe0]">
                  {mod.description}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[#102d47] pt-3">
                {mod.tags.map((tag) => (
                  <span
                    key={tag}
                    className="border border-[#164266] bg-[#04121f] px-2 py-0.5 text-[10px] text-[#7efce8]"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mini Terminal Interactiva */}
      <div id="consola" className="scroll-mt-24 pt-2">
        <div className="pixel-panel overflow-hidden">
          {/* Cabecera ventana terminal */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#12324f] bg-[#04101c] px-4 py-2.5">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 bg-[#4fffe0]" />
              <span className="h-2.5 w-2.5 bg-[#22d3ee]" />
              <span className="h-2.5 w-2.5 bg-[#0ea5e9]" />
              <span className="font-pixel ml-2 text-[11px] text-[#9be8ff]">
                TERMINAL INTERACTIVA // JOSTER@HOLONET
              </span>
            </div>
            <span className="text-[11px] text-[#5e96b5]">
              MATRIX-MINT SHELL
            </span>
          </div>

          {/* Botones de comandos rápidos */}
          <div className="flex flex-wrap items-center gap-2 border-b border-[#102d47] bg-[#030b14]/90 px-4 py-2.5">
            <span className="text-[11px] text-[#5e96b5]">Comandos:</span>
            {QUICK_COMMANDS.map((cmd) => (
              <button
                key={cmd}
                type="button"
                onClick={() => runCommand(cmd)}
                className="cursor-pointer border border-[#164266] bg-[#061829] px-2.5 py-1 text-xs text-[#7efce8] transition-colors hover:border-[#4fffe0] hover:bg-[#0a2740] hover:text-white"
              >
                {cmd}
              </button>
            ))}
          </div>

          {/* Historial de salida */}
          <div
            role="log"
            aria-live="polite"
            className="max-h-64 space-y-1.5 overflow-y-auto px-4 py-4 text-xs leading-6 sm:text-sm"
          >
            {history.map((line) => (
              <p
                key={line.id}
                className={
                  line.type === "cmd"
                    ? "font-semibold text-[#4fffe0]"
                    : line.type === "accent"
                      ? "text-[#8affec]"
                      : "whitespace-pre-wrap text-[#9ecce0]"
                }
              >
                {line.text}
              </p>
            ))}
          </div>

          {/* Input interactivo */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-[#12324f] bg-[#030c15] px-4 py-3"
          >
            <label
              htmlFor="holonet-terminal-input"
              className="shrink-0 text-xs font-semibold text-[#4fffe0] sm:text-sm"
            >
              joster@holonet:~$
            </label>
            <input
              id="holonet-terminal-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder='Escribe "help", "josue" o "hyperdrive"...'
              autoComplete="off"
              spellCheck={false}
              className="w-full bg-transparent text-xs text-[#e4fbff] placeholder-[#487791] focus:outline-none sm:text-sm"
            />
            <button
              type="submit"
              className="font-pixel cursor-pointer border border-[#22d3ee] bg-[#072033] px-3 py-1 text-[10px] text-[#8affec] transition-colors hover:border-[#4fffe0] hover:bg-[#0d3350]"
            >
              RUN
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

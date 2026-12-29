import { PROJECTS } from "@/data/profile";
import { PixelDroidBot, PixelStarfighter } from "./PixelArt";

export function ProjectsSection() {
  return (
    <section
      id="proyectos"
      className="relative mx-auto max-w-6xl space-y-8 px-4 pt-4 pb-16 sm:px-6"
    >
      {/* Encabezado de sección */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-[#12324f] pb-4">
        <div className="flex items-center gap-3">
          <PixelStarfighter className="h-5 w-9 shrink-0" />
          <div>
            <p className="text-[11px] tracking-[0.22em] text-[#38bdf8] uppercase">
              // MISIONES DESPLEGADAS :: SECTOR 01
            </p>
            <h2 className="font-pixel text-2xl text-[#e6fffa] sm:text-3xl">
              PROYECTOS
            </h2>
          </div>
        </div>
        <span className="border border-[#184469] bg-[#04121f]/90 px-3 py-1 text-xs text-[#69b5d4]">
          ACTIVOS: {String(PROJECTS.length).padStart(2, "0")} // EN LÍNEA
        </span>
      </div>

      {/* Tarjetas de proyectos */}
      <div className="space-y-8">
        {PROJECTS.map((project) => (
          <article
            key={project.code}
            className="pixel-panel-mint overflow-hidden p-6 sm:p-8"
          >
            {/* Cabecera del proyecto */}
            <div className="flex flex-col justify-between gap-5 border-b border-[#194c6e] pb-6 md:flex-row md:items-center">
              <div className="flex items-start gap-4">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center border-2 border-[#4fffe0]/60 bg-[#03101c] shadow-[0_0_20px_rgba(79,255,224,0.2)]">
                  <PixelDroidBot className="h-12 w-12" />
                </div>
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-pixel text-[10px] text-[#38bdf8]">
                      {project.code}
                    </span>
                    <span className="inline-flex items-center gap-1.5 border border-[#4fffe0]/60 bg-[#4fffe0]/10 px-2 py-0.5 text-[10px] font-semibold tracking-wider text-[#8affec]">
                      <span className="h-1.5 w-1.5 bg-[#4fffe0] shadow-[0_0_6px_#4fffe0]" />
                      {project.status}
                    </span>
                    <span className="text-xs text-[#6ba8c7]">
                      {project.domainLabel}
                    </span>
                  </div>
                  <h3 className="font-pixel holo-text-glow text-2xl text-[#e6fffa] sm:text-3xl">
                    {project.name}
                  </h3>
                  <p className="text-xs font-medium text-[#7efce8] sm:text-sm">
                    {project.subtitle}
                  </p>
                </div>
              </div>

              {/* Botones de acción en producción */}
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pixel-btn font-pixel px-4 py-2.5 text-xs"
                >
                  <span>VER PROYECTO</span>
                  <span aria-hidden="true">↗</span>
                </a>
                {project.appUrl && (
                  <a
                    href={project.appUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pixel-btn-secondary font-pixel px-4 py-2.5 text-xs"
                  >
                    <span>IR AL PANEL</span>
                    <span aria-hidden="true">&gt;_</span>
                  </a>
                )}
              </div>
            </div>

            {/* Descripción principal */}
            <p className="mt-6 max-w-4xl text-sm leading-7 text-[#b9e1f0] sm:text-base">
              {project.summary}
            </p>

            {/* Capacidades clave */}
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {project.highlights.map((item, idx) => (
                <div
                  key={item.title}
                  className="border border-[#153f61] bg-[#030e19]/85 p-4 transition-colors hover:border-[#22d3ee]/70"
                >
                  <div className="mb-1.5 flex items-center gap-2">
                    <span className="font-pixel text-[10px] text-[#4fffe0]">
                      0{idx + 1}
                    </span>
                    <h4 className="font-pixel text-xs text-[#e4fbff] sm:text-sm">
                      {item.title}
                    </h4>
                  </div>
                  <p className="text-xs leading-6 text-[#96c9de]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Stack tecnológico */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#164263] pt-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] tracking-[0.18em] text-[#5e96b5] uppercase">
                  STACK:
                </span>
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="border border-[#18486e] bg-[#041322] px-2.5 py-1 text-[11px] text-[#8affec]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <span className="font-pixel text-[10px] text-[#38bdf8]">
                [BUILD PROPIO // SAAS]
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

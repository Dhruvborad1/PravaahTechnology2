import { cn } from '../../../utils/cn'

function ProjectPreview({ type }) {
  if (type === 'mobile') {
    return (
      <div className="mx-auto flex h-full w-[34%] min-w-[88px] max-w-[116px] flex-col gap-2.5 transition-transform duration-400 ease-out group-hover:scale-[1.03]">
        <div className="h-3.5 w-full shrink-0 rounded-md bg-gradient-to-r from-[#0074ff] via-[#4353ff] to-[#9333ea]" />
        <div className="flex-1 rounded-lg bg-white shadow-[0_2px_10px_rgba(15,23,42,0.04)]" />
        <div className="flex-1 rounded-lg bg-white shadow-[0_2px_10px_rgba(15,23,42,0.04)]" />
        <div className="flex-1 rounded-lg bg-white shadow-[0_2px_10px_rgba(15,23,42,0.04)]" />
      </div>
    )
  }

  if (type === 'brand') {
    return (
      <div className="flex h-full flex-col gap-3.5 transition-transform duration-400 ease-out group-hover:scale-[1.02]">
        <div className="h-7 w-full shrink-0 rounded-lg bg-gradient-to-r from-[#0074ff] via-[#4353ff] to-[#9333ea]" />
        <div className="grid flex-1 grid-cols-3 gap-3">
          {[0, 1, 2].map((col) => (
            <div
              key={col}
              className="flex flex-col overflow-hidden rounded-xl bg-white shadow-[0_2px_10px_rgba(15,23,42,0.04)]"
            >
              <div className="h-6 w-full shrink-0 bg-[#d3e1ff]" />
              <div className="flex-1 bg-white" />
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (type === 'video') {
    return (
      <div className="flex h-full w-full items-center justify-center rounded-xl bg-gradient-to-r from-[#0074ff] via-[#4353ff] to-[#9333ea] shadow-[0_8px_22px_-8px_rgba(67,83,255,0.4)] transition-transform duration-400 ease-out group-hover:scale-[1.02]">
        <svg viewBox="0 0 36 42" fill="none" className="h-9 w-8" aria-hidden="true">
          <path d="M4 3.5L32 21L4 38.5V3.5Z" fill="#ffffff" />
        </svg>
      </div>
    )
  }

  return (
    <div className="flex h-full flex-col gap-3.5 transition-transform duration-400 ease-out group-hover:scale-[1.02]">
      <div className="h-7 w-full shrink-0 rounded-lg bg-gradient-to-r from-[#0074ff] via-[#4353ff] to-[#9333ea]" />
      <div className="grid flex-1 grid-cols-3 gap-3">
        {[0, 1, 2].map((col) => (
          <div
            key={col}
            className="rounded-xl bg-white shadow-[0_2px_10px_rgba(15,23,42,0.04)]"
          />
        ))}
      </div>
    </div>
  )
}

/**
 * Portfolio sample card with minimalist UI preview canvas or screenshot, category label, title, and summary.
 */
export function WorkProjectCard({ project }) {
  return (
    <article className="group relative flex flex-col">
      <div
        className={cn(
          'h-[205px] w-full overflow-hidden rounded-2xl border border-slate-200/60 bg-gradient-to-r from-[#eef6ff] via-[#f2f3ff] to-[#f4eeff] shadow-[0_2px_12px_rgba(15,23,42,0.03)] transition-all duration-400 ease-out group-hover:-translate-y-1.5 group-hover:border-blue-200/80 group-hover:shadow-[0_16px_34px_-10px_rgba(29,112,245,0.16)] sm:h-[220px]',
          project.image ? 'p-0' : 'p-6 sm:p-7',
        )}
      >
        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-400 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <ProjectPreview type={project.previewType} />
        )}
      </div>

      <div className="mt-4 flex items-center justify-between gap-2">
        <span className="text-[12.5px] font-semibold text-[#1d70f5]">{project.category}</span>
        {project.href && (
          <i
            className="fa-solid fa-arrow-up-right-from-square text-[12px] text-slate-400 transition-colors duration-200 group-hover:text-[#1d70f5]"
            aria-hidden="true"
          />
        )}
      </div>

      <h3 className="mt-1 font-heading text-[17px] font-bold tracking-[-0.01em] text-[#0b1120] transition-colors duration-300 group-hover:text-[#0052cc] sm:text-[18px]">
        {project.href ? (
          <a
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
          >
            {project.title}
          </a>
        ) : (
          project.title
        )}
      </h3>
      <p className="mt-1 text-[14px] leading-relaxed text-slate-500">{project.description}</p>
    </article>
  )
}

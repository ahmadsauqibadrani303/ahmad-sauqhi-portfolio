import { ExternalLink, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { ProjectItem } from '../data/portfolioData';
import { ToolBadges } from './ToolLogo';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [activeImg, setActiveImg] = useState(0);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const images = project.gallery ?? [];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#070a0f]/85 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="animate-fade-up max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-white/15 bg-[#0f1621] text-slate-100 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-white/15 bg-[#0f1621]/95 px-6 py-4 backdrop-blur-md">
          <div className="flex items-start gap-4">
            {project.logo && (
              <div
                className={
                  project.logo.includes('logo-safrons')
                    ? 'mt-1 shrink-0 rounded-lg bg-[#f4f7f2] px-2.5 py-1.5 shadow'
                    : 'mt-0.5 shrink-0'
                }
              >
                <img
                  src={project.logo}
                  alt={`${project.shortLabel} logo`}
                  className={
                    project.logo.includes('logo-safrons')
                      ? 'h-6 w-auto object-contain'
                      : 'h-11 w-auto object-contain drop-shadow'
                  }
                />
              </div>
            )}
            <div>
              <p className="font-mono text-xs text-[#9cb7cc]">
                Track {project.num} · {project.category} · {project.period}
              </p>
              <h3 className="mt-1 font-serif text-xl font-bold text-white sm:text-2xl">
                {project.title}
              </h3>
              <p className="text-xs font-medium text-slate-400">
                {project.role} · {project.teamScope}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-lg border border-white/15 p-1.5 text-slate-300 transition hover:bg-white/10 hover:text-white"
            aria-label="Close case study modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-6 p-6">
          {/* Metrics Strip */}
          <div className="grid grid-cols-3 divide-x divide-white/10 border-b border-white/10 pb-4">
            {project.metrics.map((m, i) => (
              <div key={m.label} className={i > 0 ? 'pl-4' : ''}>
                <p className="font-mono text-sm font-bold text-[#dce7f0]">{m.value}</p>
                <p className="mt-0.5 text-xs text-slate-400">{m.label}</p>
              </div>
            ))}
          </div>

          {images.length > 0 && (
            <div className="space-y-2.5">
              <div className="overflow-hidden rounded-xl border border-white/15 bg-[#070a0f] p-2">
                <img
                  src={images[activeImg].src}
                  alt={images[activeImg].alt}
                  className="mx-auto max-h-80 w-full object-contain"
                />
              </div>
              <p className="text-xs text-slate-300">{images[activeImg].caption}</p>
              {images.length > 1 && (
                <div className="flex flex-wrap gap-2">
                  {images.map((img, idx) => (
                    <button
                      key={img.src}
                      type="button"
                      onClick={() => setActiveImg(idx)}
                      className={`h-14 w-20 cursor-pointer overflow-hidden rounded-lg border bg-[#131c29] transition-all ${
                        idx === activeImg
                          ? 'border-[#dce7f0] ring-2 ring-[#dce7f0]/30'
                          : 'border-white/15 opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={img.src}
                        alt={img.alt}
                        className={`h-full w-full ${
                          img.src.includes('logo-') ? 'object-contain p-1.5' : 'object-cover'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          <div>
            <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#9cb7cc]">
              Problem &amp; Context
            </h4>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-200">{project.problem}</p>
          </div>

          <div className="grid gap-6 border-t border-white/10 pt-5 md:grid-cols-2">
            <div>
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#9cb7cc]">
                Architecture &amp; System Design
              </h4>
              <ul className="mt-3 space-y-2">
                {project.architecture.map((layer) => (
                  <li key={layer} className="flex items-start gap-2 text-xs leading-relaxed text-slate-200">
                    <span className="font-mono text-[#9cb7cc]">—</span>
                    <span>{layer}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#9cb7cc]">
                What I Did
              </h4>
              <ul className="mt-3 space-y-2">
                {project.whatIDid.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs leading-relaxed text-slate-200">
                    <span className="font-mono text-[#c6d6e4]">→</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid gap-6 border-t border-white/10 pt-5 md:grid-cols-2">
            <div>
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#9cb7cc]">
                Engineering Challenge &amp; Fix
              </h4>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                {project.challengesAndSolutions}
              </p>
            </div>

            <div>
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#9cb7cc]">
                Key Deliverables
              </h4>
              <ul className="mt-2 space-y-1.5 text-xs text-slate-200">
                {project.deliverables.map((del) => (
                  <li key={del} className="flex items-start gap-2">
                    <span className="font-mono text-[#c6d6e4]">·</span>
                    <span>{del}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 pt-4">
            <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#c6d6e4]">
              Final Outcome
            </h4>
            <p className="mt-1 text-sm font-medium text-white">{project.outcome}</p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4">
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-3 py-1 font-mono text-xs text-slate-200"
                >
                  <ToolBadges label={tech} size="xs" />
                  <span>{tech}</span>
                </span>
              ))}
            </div>

            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#dce7f0] px-4 py-2 text-xs font-bold text-[#0b0f16] transition hover:bg-white"
              >
                <span>Open Repository</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

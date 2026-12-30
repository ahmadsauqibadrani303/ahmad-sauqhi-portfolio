import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';
import { SectionVinylDisc, SplitWords } from './AnimatedText';
import { ToolBadges } from './ToolLogo';

interface TracklistSectionProps {
  activeIdx: number;
  onSelectTrack: (idx: number) => void;
  onOpenProjectModal: (project: ProjectItem) => void;
}

export function TracklistSection({
  activeIdx,
  onSelectTrack,
  onOpenProjectModal,
}: TracklistSectionProps) {
  const active = PROJECTS[activeIdx] ?? PROJECTS[0];

  return (
    <section className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-5 py-5 sm:px-9 lg:h-full lg:min-h-0 lg:grid-cols-12 lg:overflow-hidden lg:py-6">
        {/* Left: Classic Tracklist with Synced Mini Vinyl */}
        <div className="flex flex-col justify-between space-y-6 lg:col-span-5">
          <div className="space-y-5">
            <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#9cb7cc]">
                  Side A · Tracklist
                </p>
                <h2 className="mt-1 font-serif text-3xl font-semibold tracking-wide text-white sm:text-4xl">
                  <SplitWords text="Selected Works" stepMs={50} />
                </h2>
              </div>

              <SectionVinylDisc
                label={active.shortLabel}
                accentColor={active.labelColor}
                spinning
                onClick={() => onSelectTrack((activeIdx + 1) % PROJECTS.length)}
              />
            </div>

            <div className="divide-y divide-white/10">
              {PROJECTS.map((project, idx) => {
                const isSelected = idx === activeIdx;
                return (
                  <button
                    key={project.id}
                    type="button"
                    data-cursor="PLAY"
                    onClick={() => onSelectTrack(idx)}
                    className={`group -mx-3 flex w-[calc(100%+1.5rem)] cursor-pointer items-start justify-between gap-4 rounded-xl px-3 py-4 text-left transition ${
                      isSelected ? 'bg-white/[0.06]' : 'hover:bg-white/[0.03]'
                    }`}
                  >
                    <div className="flex min-w-0 items-start gap-4">
                      <span
                        className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 font-mono text-xs transition-all duration-300"
                        style={{
                          background: isSelected ? project.labelColor : 'transparent',
                          color: isSelected ? '#0b0f16' : '#94a3b8',
                        }}
                      >
                        {project.num}
                      </span>
                      <div className="min-w-0 space-y-1">
                        <p
                          className={`font-serif text-lg font-medium leading-snug tracking-wide transition-colors ${
                            isSelected ? 'text-white' : 'text-slate-300 group-hover:text-white'
                          }`}
                        >
                          {project.title}
                        </p>
                        <p className="text-xs leading-relaxed text-slate-400">
                          {project.role} · {project.teamScope}
                        </p>
                      </div>
                    </div>
                    <span className="mt-1 shrink-0 font-mono text-[11px] tracking-wider text-[#9cb7cc]">
                      {project.durationBadge}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <p className="border-t border-white/10 pt-3 font-mono text-[11px] tracking-wider text-slate-500">
            Click a track or spin the disc to cycle projects
          </p>
        </div>

        {/* Right: Spacious Liner Notes (Minimal Shapes, Animated Entry) */}
        <aside
          key={active.id}
          className="animate-fade-soft stage-scroll flex min-h-0 flex-col justify-between gap-6 overflow-y-auto rounded-2xl border border-white/10 p-6 text-[#f1f5f9] sm:p-8 lg:col-span-7"
          style={{ background: 'linear-gradient(155deg, #141d2a 0%, #0b1017 100%)' }}
        >
          <div className="space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/10 pb-4">
              <div className="flex items-start gap-4">
                {active.logo && (
                  <div
                    className={
                      active.logo.includes('logo-safrons')
                        ? 'mt-1 shrink-0 rounded-lg bg-[#f4f7f2] px-2.5 py-1.5 shadow'
                        : 'mt-1 shrink-0'
                    }
                  >
                    <img
                      src={active.logo}
                      alt={`${active.shortLabel} logo`}
                      className={
                        active.logo.includes('logo-safrons')
                          ? 'h-6 w-auto object-contain'
                          : 'h-11 w-auto object-contain drop-shadow'
                      }
                    />
                  </div>
                )}
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#9cb7cc]">
                    Liner Notes · Track {active.num}
                  </p>
                  <h3 className="mt-1 font-serif text-2xl font-semibold leading-snug tracking-wide text-white sm:text-3xl">
                    <SplitWords text={active.title} triggerKey={active.id} stepMs={35} />
                  </h3>
                  <p className="mt-1.5 text-xs tracking-wide text-slate-300">
                    {active.role} · {active.teamScope}
                  </p>
                </div>
              </div>
              <span className="font-mono text-xs text-slate-400">{active.period}</span>
            </div>

            {/* Clean Typographic Metrics Row */}
            <div className="grid grid-cols-3 divide-x divide-white/10 border-b border-white/10 pb-4">
              {active.metrics.map((m, i) => (
                <div key={m.label} className={i > 0 ? 'pl-5' : ''}>
                  <p className="font-serif text-xl font-semibold text-[#dce7f0] sm:text-2xl">
                    {m.value}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-400">{m.label}</p>
                </div>
              ))}
            </div>

            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9cb7cc]">
                Problem &amp; Objective
              </p>
              <p className="mt-2 text-sm leading-[1.85] text-slate-200">{active.problem}</p>
            </div>

            <div className="grid gap-6 border-t border-white/10 pt-5 sm:grid-cols-2">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9cb7cc]">
                  System Architecture
                </p>
                <ul className="mt-2.5 space-y-2.5 text-xs leading-[1.75] text-slate-300">
                  {active.architecture.map((layer) => (
                    <li key={layer} className="flex items-start gap-2">
                      <span className="font-mono text-[#9cb7cc]">—</span>
                      <span>{layer}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9cb7cc]">
                  What I Did
                </p>
                <ul className="mt-2.5 space-y-2.5 text-xs leading-[1.75] text-slate-200">
                  {active.whatIDid.map((step) => (
                    <li key={step} className="flex items-start gap-2">
                      <span className="font-mono text-[#c6d6e4]">→</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="space-y-2 border-t border-white/10 pt-4 text-xs leading-[1.8]">
              <p className="text-slate-200">
                <span className="font-semibold text-[#dce7f0]">Outcome: </span>
                {active.outcome}
              </p>
              <p className="text-slate-400">
                <span className="font-semibold text-slate-300">Engineering Fix: </span>
                {active.challengesAndSolutions}
              </p>
            </div>

            {/* Tool Logos inline without noisy boxes */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/10 pt-4">
              {active.stack.map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-200"
                >
                  <ToolBadges label={tech} size="xs" />
                  <span>{tech}</span>
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4">
            <button
              type="button"
              data-cursor="OPEN"
              onClick={() => onOpenProjectModal(active)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#dce7f0] px-5 py-2 text-xs font-semibold tracking-wide text-[#0b0f16] transition hover:bg-white"
            >
              <span>
                {active.gallery?.length
                  ? `Read Case Study & ${active.gallery.length} Photos`
                  : 'Read Full Case Study'}
              </span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>

            {active.repoUrl ? (
              <a
                href={active.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border-b border-[#c6d6e4]/40 pb-0.5 font-mono text-xs text-[#c6d6e4] transition hover:border-white hover:text-white"
              >
                <span>View GitHub Repo</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            ) : (
              <span className="font-mono text-xs text-slate-400">
                Deliverables: {active.deliverables.length} items
              </span>
            )}
          </div>
        </aside>
      </section>
  );
}

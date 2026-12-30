import { ChevronLeft, ChevronRight, Film, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { DocumentationItem } from '../data/portfolioData';
import { ToolBadges } from './ToolLogo';

interface LightboxModalProps {
  item: DocumentationItem | null;
  initialIndex: number;
  onClose: () => void;
}

export function LightboxModal({ item, initialIndex, onClose }: LightboxModalProps) {
  const [index, setIndex] = useState(initialIndex);

  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') setIndex((prev) => (prev + 1) % item.media.length);
      if (e.key === 'ArrowLeft')
        setIndex((prev) => (prev - 1 + item.media.length) % item.media.length);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  const current = item.media[index] ?? item.media[0];
  const hasMultiple = item.media.length > 1;
  const isVideo = current.kind === 'video';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#070a0f]/88 p-3 backdrop-blur-md sm:p-6"
      onClick={onClose}
    >
      <div
        className="animate-fade-soft grid max-h-[92vh] w-full max-w-5xl overflow-hidden rounded-2xl border border-white/15 bg-[#0f1621] text-slate-100 shadow-2xl lg:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Left: Photo / Video Stage */}
        <div className="relative flex flex-col justify-between bg-[#070a0f] lg:col-span-7">
          <div className="relative flex min-h-[260px] flex-1 items-center justify-center p-4 sm:min-h-[420px]">
            {isVideo ? (
              <video
                key={current.src}
                src={current.src}
                poster={current.poster}
                controls
                autoPlay
                playsInline
                className="max-h-[60vh] w-full rounded-lg bg-black object-contain"
              />
            ) : (
              <img
                src={current.src}
                alt={current.alt}
                className="max-h-[60vh] w-auto rounded-lg object-contain"
              />
            )}

            {hasMultiple && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setIndex((prev) => (prev - 1 + item.media.length) % item.media.length)
                  }
                  className="absolute left-3 top-1/2 -translate-y-1/2 cursor-pointer rounded-full border border-white/20 bg-[#0b0f16]/80 p-2 text-white hover:bg-[#1a2433]"
                  aria-label="Previous media"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIndex((prev) => (prev + 1) % item.media.length)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer rounded-full border border-white/20 bg-[#0b0f16]/80 p-2 text-white hover:bg-[#1a2433]"
                  aria-label="Next media"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </>
            )}
          </div>

          <div className="border-t border-white/10 bg-[#0b0f16] px-4 py-3 text-xs text-slate-200">
            <div className="flex items-center justify-between gap-3">
              <p className="leading-relaxed">{current.caption}</p>
              <span className="shrink-0 font-mono text-xs text-[#9cb7cc]">
                {index + 1} / {item.media.length}
              </span>
            </div>

            {hasMultiple && (
              <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
                {item.media.map((m, idx) => (
                  <button
                    key={m.src}
                    type="button"
                    onClick={() => setIndex(idx)}
                    className={`relative h-11 w-16 shrink-0 cursor-pointer overflow-hidden rounded border bg-[#0f1621] transition-all ${
                      idx === index
                        ? 'border-[#dce7f0] ring-2 ring-[#dce7f0]/40'
                        : 'border-white/15 opacity-55 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={m.kind === 'video' ? (m.poster ?? m.src) : m.src}
                      alt={m.alt}
                      className={`h-full w-full ${
                        m.src.includes('logo-') ? 'object-contain p-1' : 'object-cover'
                      }`}
                    />
                    {m.kind === 'video' && (
                      <span className="absolute right-0.5 bottom-0.5 rounded bg-black/75 p-0.5 text-white">
                        <Film className="h-2.5 w-2.5" />
                      </span>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right: Structured "What I Did" Context */}
        <div className="stage-scroll flex max-h-[45vh] flex-col justify-between overflow-y-auto bg-[#0f1621] p-6 lg:col-span-5 lg:max-h-[92vh]">
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-3 border-b border-white/10 pb-3">
              <div>
                <span className="font-mono text-xs text-[#9cb7cc]">{item.category}</span>
                <h3 className="mt-1 font-serif text-xl font-bold text-white">{item.title}</h3>
                <p className="text-xs font-medium text-slate-400">
                  {item.organization} · {item.location} ({item.period})
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer rounded-lg border border-white/15 p-1.5 text-slate-300 hover:bg-white/10 hover:text-white"
                aria-label="Close lightbox"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#9cb7cc]">
                Context
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-300">{item.context}</p>
            </div>

            <div className="border-t border-white/10 pt-3">
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#9cb7cc]">
                What I Did ({item.role})
              </h4>
              <ul className="mt-2 space-y-2">
                {item.whatIDid.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2 text-xs leading-relaxed text-slate-200 sm:text-sm"
                  >
                    <span className="font-mono text-[#c6d6e4]">—</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-white/10 pt-3">
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#9cb7cc]">
                Deliverables
              </h4>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                {item.deliverables.join(' · ')}
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-3 border-t border-white/10 pt-4">
            <p className="text-xs font-medium text-white">
              <span className="font-mono uppercase text-[#c6d6e4]">Outcome: </span>
              {item.outcome}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {item.tools.map((t) => (
                <span
                  key={t}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-0.5 font-mono text-xs text-slate-200"
                >
                  <ToolBadges label={t} size="xs" />
                  <span>{t}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

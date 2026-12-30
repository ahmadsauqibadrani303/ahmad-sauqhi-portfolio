import { Camera, Film, MapPin } from 'lucide-react';
import { useState } from 'react';
import {
  DOCUMENTATION_ITEMS,
  type DocCategory,
  type DocumentationItem,
} from '../data/portfolioData';
import { SectionVinylDisc, SplitWords } from './AnimatedText';
import { ToolBadges } from './ToolLogo';

const CATEGORIES: DocCategory[] = [
  'All',
  'Achievements',
  'Engineering & AI',
  'Hardware & Robotics',
  'Data & Research',
  'Leadership & Community',
];

const CATEGORY_VINYL_COLORS: Record<DocCategory, string> = {
  All: '#c6d6e4',
  Achievements: '#d9c7a8',
  'Engineering & AI': '#b8c9d9',
  'Hardware & Robotics': '#d8c7b8',
  'Data & Research': '#9cb7cc',
  'Leadership & Community': '#d4dbe2',
};

interface DocumentationGalleryProps {
  onOpenLightbox: (item: DocumentationItem, initialIndex?: number) => void;
  onVinylSpinFeedback?: () => void;
}

export function DocumentationGallery({
  onOpenLightbox,
  onVinylSpinFeedback,
}: DocumentationGalleryProps) {
  const [activeCategory, setActiveCategory] = useState<DocCategory>('All');
  const [previewIndexes, setPreviewIndexes] = useState<Record<string, number>>({});

  const filtered =
    activeCategory === 'All'
      ? DOCUMENTATION_ITEMS
      : DOCUMENTATION_ITEMS.filter((item) => item.category === activeCategory);

  const getCount = (cat: DocCategory) =>
    cat === 'All'
      ? DOCUMENTATION_ITEMS.length
      : DOCUMENTATION_ITEMS.filter((i) => i.category === cat).length;

  const handleSelectCategory = (cat: DocCategory) => {
    setActiveCategory(cat);
    onVinylSpinFeedback?.();
  };

  const handleCycleCategoryDisc = () => {
    const idx = CATEGORIES.indexOf(activeCategory);
    const next = CATEGORIES[(idx + 1) % CATEGORIES.length];
    handleSelectCategory(next);
  };

  return (
    <section className="mx-auto max-w-7xl space-y-6 px-5 py-5 sm:px-9 lg:py-6">
      <div className="flex flex-col justify-between gap-5 border-b border-white/10 pb-5 lg:flex-row lg:items-end">
        <div className="flex items-start gap-4">
          <SectionVinylDisc
            label={activeCategory}
            accentColor={CATEGORY_VINYL_COLORS[activeCategory]}
            spinning
            size="md"
            onClick={handleCycleCategoryDisc}
          />
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#9cb7cc]">
              Side C · Gatefold Field Log
            </p>
            <h2 className="mt-1 font-serif text-3xl font-semibold tracking-wide text-white sm:text-4xl">
              <SplitWords text="Documentation — What I Actually Do" stepMs={45} />
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-[1.8] text-slate-300">
              Verified photos, certificates, and video clips from PIMPI 2025 (SiBar), Exploring IPB
              Bukittinggi, SAFRONS WebGIS, ARTESION governance, Rapido 20-city QC, autonomous
              robotics, and rural MSME digitalization.
            </p>
          </div>
        </div>

        {/* Minimal Tab Underline Strip */}
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          {CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => handleSelectCategory(category)}
                className={`cursor-pointer pb-1 text-xs font-medium tracking-wide transition ${
                  active
                    ? 'border-b border-[#dce7f0] text-white'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {category}{' '}
                <span className="font-mono text-[11px] opacity-65">({getCount(category)})</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2-Column Editorial Documentation Grid */}
      <div key={activeCategory} className="grid gap-8 md:grid-cols-2">
        {filtered.map((item, idx) => {
          const activeIdx = previewIndexes[item.id] ?? 0;
          const currentMedia = item.media[activeIdx] ?? item.media[0];
          const isLogoAsset = currentMedia.src.includes('logo-');
          const isVideoAsset = currentMedia.kind === 'video';
          const isWideLogo = currentMedia.src.includes('logo-sibar');

          return (
            <article
              key={item.id}
              style={{ animationDelay: `${idx * 70}ms` }}
              className="animate-fade-soft flex flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-[#0d131d]/75 transition-colors hover:border-white/25"
            >
              <div>
                {/* Media Stage */}
                <div className="border-b border-white/10 bg-[#080c12]">
                  <div
                    data-cursor={isVideoAsset ? 'PLAY' : 'VIEW'}
                    onClick={() => onOpenLightbox(item, activeIdx)}
                    className="group relative aspect-[16/10] w-full cursor-pointer overflow-hidden"
                  >
                    {isVideoAsset ? (
                      <video
                        key={currentMedia.src}
                        src={currentMedia.src}
                        poster={currentMedia.poster}
                        autoPlay
                        muted
                        loop
                        playsInline
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    ) : isLogoAsset ? (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#172130] to-[#0c1118] p-6 text-center">
                        <img
                          src={currentMedia.src}
                          alt={currentMedia.alt}
                          className={
                            isWideLogo
                              ? 'max-h-32 w-auto max-w-[72%] object-contain drop-shadow-xl transition-transform duration-500 group-hover:scale-105'
                              : 'h-28 w-28 rounded-full border border-white/20 bg-white/95 object-contain p-1.5 shadow-lg transition-transform duration-500 group-hover:scale-105'
                          }
                        />
                        {item.placeholderNote && (
                          <span className="font-mono text-[11px] text-slate-400">
                            {item.placeholderNote}
                          </span>
                        )}
                      </div>
                    ) : (
                      <img
                        src={currentMedia.src}
                        alt={currentMedia.alt}
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                    )}

                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090d14]/75 via-transparent to-transparent opacity-60 transition-opacity group-hover:opacity-90" />

                    <span className="absolute top-3 left-3 rounded bg-[#090d14]/65 px-2 py-0.5 font-mono text-[11px] tracking-[0.14em] text-[#dce7f0] backdrop-blur-sm">
                      0{idx + 1} / {item.category}
                    </span>

                    <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded bg-[#090d14]/65 px-2 py-0.5 font-mono text-[11px] tracking-[0.12em] text-white/95 backdrop-blur-sm">
                      {isVideoAsset && <Film className="h-3 w-3 text-[#d8c7b8]" />}
                      <span>
                        {item.media.length > 1
                          ? `${item.media.length} ITEMS ↗`
                          : isVideoAsset
                            ? 'PLAY CLIP ↗'
                            : 'INSPECT ↗'}
                      </span>
                    </span>
                  </div>

                  {/* Multi-photo / video thumbnail switcher */}
                  {item.media.length > 1 && (
                    <div className="flex items-center gap-2 overflow-x-auto border-t border-white/10 bg-[#0b0f16]/70 px-4 py-2.5">
                      <Camera className="h-3.5 w-3.5 shrink-0 text-[#9cb7cc]" />
                      {item.media.map((m, mIdx) => (
                        <button
                          key={m.src}
                          type="button"
                          onClick={() =>
                            setPreviewIndexes((prev) => ({ ...prev, [item.id]: mIdx }))
                          }
                          className={`relative h-9 w-13 shrink-0 cursor-pointer overflow-hidden rounded bg-[#131c29] transition-all ${
                            mIdx === activeIdx
                              ? 'ring-2 ring-[#dce7f0]'
                              : 'opacity-55 hover:opacity-100'
                          }`}
                          title={m.caption}
                        >
                          <img
                            src={m.kind === 'video' ? (m.poster ?? m.src) : m.src}
                            alt={m.alt}
                            className={`h-full w-full ${
                              m.src.includes('logo-') ? 'object-contain p-1' : 'object-cover'
                            }`}
                          />
                          {m.kind === 'video' && (
                            <span className="absolute right-0.5 bottom-0.5 rounded bg-black/80 p-0.5 text-white">
                              <Film className="h-2.5 w-2.5" />
                            </span>
                          )}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Classic Spacious Breakdown */}
                <div className="space-y-4 p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-mono font-medium text-[#dce7f0]">{item.role}</span>
                    <span className="inline-flex items-center gap-1 font-mono text-xs text-slate-400">
                      <MapPin className="h-3 w-3 text-[#9cb7cc]" />
                      {item.location} · {item.period}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-serif text-2xl font-semibold leading-snug tracking-wide text-white">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#9cb7cc]">{item.organization}</p>
                    <p className="mt-2.5 text-xs leading-[1.8] text-slate-300">{item.context}</p>
                  </div>

                  <div className="border-t border-white/10 pt-3.5">
                    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9cb7cc]">
                      What I Did
                    </p>
                    <ul className="mt-2 space-y-2">
                      {item.whatIDid.map((step) => (
                        <li
                          key={step}
                          className="flex items-start gap-2 text-xs leading-[1.75] text-slate-200"
                        >
                          <span className="font-mono text-[#c6d6e4]">—</span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border-t border-white/10 pt-3">
                    <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-slate-400">
                      Deliverables:{' '}
                      <span className="font-sans text-slate-200">
                        {item.deliverables.join(' · ')}
                      </span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Outcome & Tools Strip */}
              <div className="space-y-3 border-t border-white/10 bg-[#0b0f16]/50 px-6 py-4">
                <p className="text-xs leading-relaxed text-[#dce7f0]">
                  <span className="font-semibold">Outcome: </span>
                  <span className="font-normal text-slate-200">{item.outcome}</span>
                </p>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
                  {item.tools.map((tool) => (
                    <span
                      key={tool}
                      className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-300"
                    >
                      <ToolBadges label={tool} size="xs" />
                      <span>{tool}</span>
                    </span>
                  ))}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

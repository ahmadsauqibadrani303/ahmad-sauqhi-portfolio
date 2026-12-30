import { ArrowLeft, ArrowRight, Check, Copy, Mail } from 'lucide-react';
import { useState } from 'react';
import {
  HERO_STATS,
  PERSONAL_PHOTOS,
  PROFILE,
  type PersonalPhotoItem,
  type PortraitBlendMode,
  type ProjectItem,
} from '../data/portfolioData';
import { SplitWords } from './AnimatedText';
import { GitHubIcon } from './Icons';
import { ToolBadges } from './ToolLogo';

interface VinylHeroStageProps {
  isAboutView: boolean;
  isPlaying: boolean;
  onToggleView: (aboutMode: boolean) => void;
  onNextChapter: () => void;
  onSelectPersonalPhoto: (photo: PersonalPhotoItem) => void;
  activeProject: ProjectItem;
  blendMode: PortraitBlendMode;
  deepFade: boolean;
}

export function VinylHeroStage({
  isAboutView,
  isPlaying,
  onToggleView,
  onNextChapter,
  onSelectPersonalPhoto,
  activeProject,
  blendMode,
  deepFade,
}: VinylHeroStageProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const blendClass =
    blendMode === 'silhouette'
      ? 'photo-mode-silhouette'
      : blendMode === 'mist'
        ? 'photo-mode-mist'
        : 'photo-mode-cutout';

  return (
    <section
      className={`caesar-stage stage-scroll relative h-full w-full overflow-y-auto overflow-x-hidden lg:overflow-hidden ${
        isAboutView ? 'view-about' : ''
      } ${isPlaying ? 'is-playing' : ''}`}
    >
      {/* Subtle Bottom Ground Diffusion so Cutout Sits Naturally Without Clipping */}
      <div className="pointer-events-none fixed inset-x-0 bottom-12 z-10 h-28 bg-gradient-to-t from-[#090d14]/45 via-transparent to-transparent lg:absolute lg:bottom-0" />

      <div className="relative z-20 mx-auto flex min-h-full w-full flex-col items-center px-5 pb-6 pt-3 sm:px-9 lg:block lg:h-full lg:p-0">
        {/* Visual Stage Pair: Uncropped Sauqhi Cutout + Spinning Vinyl Record */}
        <div className="relative flex w-full items-end justify-center pt-2 lg:contents">
          <div className="portrait-cutout-wrap stage-actor pointer-events-none -mr-8 flex h-[320px] w-[285px] select-none items-end justify-center sm:-mr-10 sm:h-[400px] sm:w-[360px] lg:mr-0 lg:w-auto">
            <div
              className={`${
                deepFade ? 'fade-bottom-deep' : 'fade-bottom-mask'
              } flex h-full w-full items-end justify-center`}
            >
              <img
                src={PROFILE.cutoutPortraitUrl}
                alt={PROFILE.name}
                className={`h-full w-full object-contain object-bottom transition-all duration-500 ${blendClass}`}
              />
            </div>
          </div>

          <div className="vinyl-disc-actor stage-actor relative mb-8 h-[142px] w-[142px] shrink-0 sm:h-[195px] sm:w-[195px] lg:mb-0">
            <div className="vinyl-pulse-ring pointer-events-none absolute -inset-2.5 rounded-full border border-[#dce8f2]/45" />

            <button
              type="button"
              data-cursor="SPIN"
              onClick={() => onToggleView(!isAboutView)}
              aria-label="Press vinyl disc to transition between Cover and About Me"
              className="group relative block h-full w-full cursor-pointer rounded-full focus:outline-none"
            >
              <div className="vinyl-rotator vinyl-grooves flex h-full w-full items-center justify-center rounded-full transition-transform duration-500 group-hover:scale-[1.03]">
                <div
                  className="flex h-[38%] w-[38%] flex-col items-center justify-center rounded-full border border-white/30 p-2 text-center shadow-inner transition-colors duration-500"
                  style={{ background: activeProject.labelColor }}
                >
                  <span className="font-mono text-[10px] font-bold leading-tight tracking-wider text-[#0b0f16] sm:text-xs">
                    {isAboutView ? 'SIDE B' : 'SIDE A'}
                  </span>
                  <span className="max-w-full truncate text-[10px] font-semibold text-[#1e293b] sm:text-xs">
                    {isAboutView ? 'SAUQHI' : activeProject.shortLabel}
                  </span>
                  <span className="mt-1 h-2.5 w-2.5 rounded-full border border-white/50 bg-[#0b0f16]" />
                </div>
              </div>

              <div className="vinyl-sheen absolute inset-0 rounded-full" />

              {isAboutView ? (
                <span className="absolute right-4 top-1/2 hidden -translate-y-1/2 rounded-full border border-white/25 bg-[#0b0f16]/80 px-3 py-1 font-mono text-[10px] font-medium tracking-[0.16em] text-[#eef4f8] shadow-lg backdrop-blur-md transition group-hover:bg-[#1a2433] lg:inline-flex">
                  ← COVER
                </span>
              ) : (
                <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap font-mono text-[11px] font-medium tracking-[0.14em] text-[#eef4f8] drop-shadow transition group-hover:opacity-100">
                  PRESS DISC · ABOUT ME
                </span>
              )}
            </button>
          </div>
        </div>

        {/* CHAPTER 01 · COVER EDITORIAL COPY */}
        <div className="cover-copy stage-actor mt-6 w-full max-w-lg space-y-5 text-center lg:mt-0 lg:max-w-none lg:text-left">
          <p className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#0b1017]/80">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-700" />
            <span>{PROFILE.availability}</span>
          </p>

          <div className="space-y-2">
            <h1 className="font-serif text-5xl font-semibold italic leading-[1.04] tracking-[0.02em] text-[#0a0f16] sm:text-6xl xl:text-[66px]">
              <SplitWords text="Never Enough" triggerKey={!isAboutView} stepMs={70} />
            </h1>
            <p className="font-sans text-lg font-medium tracking-[0.18em] text-[#0f1823] sm:text-xl">
              <SplitWords
                text={PROFILE.shortUpper}
                triggerKey={!isAboutView}
                baseDelayMs={160}
                stepMs={55}
              />
            </p>
          </div>

          <p className="animate-fade-soft text-sm font-normal leading-[1.85] tracking-[0.015em] text-[#14202e] sm:text-base">
            {PROFILE.coverSubtitle}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-5 pt-2 lg:justify-start">
            <button
              type="button"
              data-cursor="SPIN"
              onClick={() => onToggleView(true)}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#0b0f16] px-6 py-2.5 text-xs font-medium tracking-[0.08em] text-[#eef4f8] shadow-lg transition hover:bg-[#1a2433]"
            >
              <span>Spin to About Me</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>

            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#0b1017]/75">
              {PROFILE.editionSub} · IPB BOGOR
            </span>
          </div>
        </div>

        {/* CHAPTER 02 · ABOUT ME & BEHIND THE BUILDS PANEL (Full-Height Scrollable Sheet, Zero Crop) */}
        <div className="about-panel stage-actor mt-6 w-full lg:mt-0">
          <div
            key={isAboutView ? 'about-open' : 'about-closed'}
            className="stage-scroll flex max-h-full flex-col justify-between space-y-5 overflow-y-auto rounded-2xl border border-white/15 bg-[#0b0f16]/90 p-5 text-[#f1f5f9] shadow-2xl backdrop-blur-xl sm:p-7"
          >
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/12 pb-3.5">
                <div className="flex items-center gap-3.5">
                  <img
                    src={PROFILE.studioPortraitUrl}
                    alt={PROFILE.name}
                    className="h-12 w-12 rounded-full border border-white/25 object-cover object-top"
                  />
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#9cb7cc]">
                      Side B · About Me
                    </p>
                    <h2 className="mt-0.5 font-serif text-2xl font-semibold tracking-wide text-white sm:text-3xl">
                      <SplitWords text={PROFILE.aboutGreeting} triggerKey={isAboutView} stepMs={40} />
                    </h2>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onToggleView(false)}
                  className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-xs tracking-wider text-slate-300 transition hover:text-white"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>01. Cover</span>
                </button>
              </div>

              <p className="animate-fade-soft text-xs leading-[1.85] tracking-[0.015em] text-slate-200 sm:text-sm">
                {PROFILE.aboutBio}
              </p>

              {/* Education & Roles */}
              <div className="grid grid-cols-1 gap-4 border-y border-white/10 py-3.5 sm:grid-cols-2">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9cb7cc]">
                    Education · {PROFILE.studyPeriod}
                  </p>
                  <p className="mt-1 text-xs font-medium text-white">{PROFILE.university}</p>
                  <p className="text-xs text-slate-400">{PROFILE.degree}</p>
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9cb7cc]">
                    Target Roles
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-200">
                    {PROFILE.targetRoles.join(' · ')}
                  </p>
                </div>
              </div>

              {/* Clean Metrics */}
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                {HERO_STATS.map((stat) => (
                  <div key={stat.label}>
                    <p className="font-serif text-xl font-semibold" style={{ color: stat.accent }}>
                      {stat.value}
                    </p>
                    <p className="text-xs text-slate-400">{stat.label}</p>
                  </div>
                ))}
              </div>

              {/* Personal Archive Contact Sheet integrated cleanly inside About Me */}
              <div className="space-y-2.5 border-t border-white/10 pt-3.5">
                <div className="flex items-center justify-between">
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9cb7cc]">
                    Sauqhi in Frame · Select to inspect
                  </p>
                  <span className="font-mono text-[10px] text-slate-500">01 — 05</span>
                </div>
                <div className="grid grid-cols-5 gap-2.5">
                  {PERSONAL_PHOTOS.map((photo, idx) => (
                    <button
                      key={photo.id}
                      type="button"
                      data-cursor="VIEW"
                      onClick={() => onSelectPersonalPhoto(photo)}
                      title={`${photo.title} — ${photo.caption}`}
                      className="group relative aspect-[3/3.4] w-full cursor-pointer overflow-hidden rounded-lg border border-white/10 bg-[#0d131c] text-left transition hover:border-white/40 focus:outline-none"
                    >
                      <img
                        src={photo.src}
                        alt={photo.title}
                        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute right-1 bottom-1 rounded bg-[#090d14]/75 px-1 py-0.5 font-mono text-[9px] text-white/90">
                        0{idx + 1}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Tools & Next Chapter CTA */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3.5">
              <div className="flex flex-wrap items-center gap-3">
                {['React 19', 'TypeScript', 'Python', 'FastAPI', 'PostGIS'].map((tool) => (
                  <span
                    key={tool}
                    className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#dce8f2]"
                  >
                    <ToolBadges label={tool} size="xs" />
                    <span className="hidden sm:inline">{tool}</span>
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-4 text-xs">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-slate-300 transition hover:text-white"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex cursor-pointer items-center gap-1 font-mono text-slate-300 transition hover:text-white"
                >
                  {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copied ? 'Copied' : 'Email'}</span>
                </button>
                <button
                  type="button"
                  data-cursor="NEXT"
                  onClick={onNextChapter}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#dce7f0] px-3.5 py-1.5 font-mono text-[11px] font-semibold text-[#0b0f16] transition hover:bg-white"
                >
                  <span>03. Works</span>
                  <ArrowRight className="h-3 w-3" />
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-[11px] text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <Mail className="h-3 w-3 text-[#9cb7cc]" />
                {PROFILE.email}
              </span>
              <span>{PROFILE.location}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

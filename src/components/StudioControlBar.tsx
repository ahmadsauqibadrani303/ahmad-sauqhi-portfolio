import { Disc3, Download, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { PORTFOLIO_CHAPTERS, type ChapterId } from '../data/chapters';
import { PROFILE, type PortraitBlendMode } from '../data/portfolioData';

interface StudioControlBarProps {
  activeChapter: ChapterId;
  onSelectChapter: (chapter: ChapterId) => void;
  blendMode: PortraitBlendMode;
  onBlendChange: (mode: PortraitBlendMode) => void;
  deepFade: boolean;
  onToggleFade: () => void;
  sfxOn: boolean;
  onToggleSfx: () => void;
  musicPlaying: boolean;
  onToggleMusic: () => void;
  onToggleMusicDeck: () => void;
  isMistBackdrop: boolean;
}

const BLEND_OPTIONS: { id: PortraitBlendMode; label: string }[] = [
  { id: 'cutout', label: 'Cutout' },
  { id: 'mist', label: 'Mist' },
  { id: 'silhouette', label: 'Silhouette' },
];

export function StudioControlBar({
  activeChapter,
  onSelectChapter,
  blendMode,
  onBlendChange,
  deepFade,
  onToggleFade,
  sfxOn,
  onToggleSfx,
  musicPlaying,
  onToggleMusic,
  onToggleMusicDeck,
  isMistBackdrop,
}: StudioControlBarProps) {
  const showPortraitControls = activeChapter === 'cover' || activeChapter === 'about';

  return (
    <header
      className={`relative z-40 shrink-0 border-b px-5 py-3 transition-colors duration-500 sm:px-9 lg:px-12 ${
        isMistBackdrop
          ? 'border-[#0b0f16]/15 text-[#0b1017]'
          : 'border-white/10 text-slate-200'
      }`}
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-2.5 lg:flex-row lg:items-center lg:justify-between">
        {/* Left Title & Interactive Chapter Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <button
            type="button"
            onClick={() => onSelectChapter('cover')}
            className="cursor-pointer text-left font-mono text-[11px] font-medium uppercase tracking-[0.22em] opacity-85 transition hover:opacity-100"
          >
            Analog Vinyl · {PROFILE.name}
          </button>

          <nav
            aria-label="Portfolio sections"
            className="flex max-w-full items-center gap-4 overflow-x-auto pb-0.5 text-xs font-medium tracking-[0.05em] sm:gap-5"
          >
            {PORTFOLIO_CHAPTERS.map((chapter) => {
              const active = chapter.id === activeChapter;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => onSelectChapter(chapter.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`cursor-pointer whitespace-nowrap pb-1 font-mono text-[11px] tracking-[0.08em] transition ${
                    active
                      ? isMistBackdrop
                        ? 'border-b-2 border-[#0b0f16] font-semibold text-[#0b0f16]'
                        : 'border-b-2 border-[#dce7f0] font-semibold text-white'
                      : isMistBackdrop
                        ? 'text-[#0b0f16]/60 hover:text-[#0b0f16]'
                        : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {chapter.num}. {chapter.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Right Music Control + Contextual Portrait & Audio Micro-Controls */}
        <div className="flex flex-wrap items-center gap-3 text-xs">
          {/* Daniel Caesar — TOO DEEP TO TURN BACK Music Controller */}
          <div
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 transition ${
              isMistBackdrop
                ? 'border-[#0b0f16]/25 bg-[#0b0f16]/[0.08] text-[#0b1017]'
                : 'border-white/15 bg-white/[0.06] text-[#dce7f0]'
            }`}
          >
            <button
              type="button"
              data-cursor={musicPlaying ? 'PAUSE' : 'PLAY'}
              onClick={onToggleMusic}
              className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.11em] transition hover:opacity-80"
              title="Play / Pause Daniel Caesar — TOO DEEP TO TURN BACK"
            >
              {musicPlaying ? (
                <Pause className="h-3 w-3 shrink-0" />
              ) : (
                <Play className="h-3 w-3 shrink-0" />
              )}
              <span>Too Deep</span>
            </button>

            {musicPlaying && (
              <span className="flex h-3 items-end gap-[2px] px-0.5" aria-hidden="true">
                <span className="animate-eq-loop h-full w-[2px] rounded-full bg-current" />
                <span
                  className="animate-eq-loop h-full w-[2px] rounded-full bg-current"
                  style={{ animationDelay: '0.2s' }}
                />
                <span
                  className="animate-eq-loop h-full w-[2px] rounded-full bg-current"
                  style={{ animationDelay: '0.42s' }}
                />
              </span>
            )}

            <button
              type="button"
              onClick={onToggleMusicDeck}
              className="cursor-pointer opacity-70 transition hover:opacity-100"
              title="Open Daniel Caesar — TOO DEEP TO TURN BACK player"
              aria-label="Open Daniel Caesar TOO DEEP TO TURN BACK player"
            >
              <Disc3
                className={`h-3.5 w-3.5 ${musicPlaying ? 'animate-spin' : ''}`}
                style={{ animationDuration: '4s' }}
              />
            </button>
          </div>

          {showPortraitControls && (
            <>
              <div
                className={`hidden items-center gap-2 border-r pr-3 xl:flex ${
                  isMistBackdrop ? 'border-[#0b0f16]/20' : 'border-white/15'
                }`}
                role="group"
                aria-label="Portrait Blend Preset"
              >
                {BLEND_OPTIONS.map((opt) => {
                  const active = blendMode === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => onBlendChange(opt.id)}
                      className={`cursor-pointer pb-0.5 font-mono text-[10px] uppercase tracking-[0.12em] transition ${
                        active
                          ? isMistBackdrop
                            ? 'border-b border-[#0b0f16] font-semibold text-[#0b0f16]'
                            : 'border-b border-[#dce7f0] text-white'
                          : isMistBackdrop
                            ? 'text-[#0b0f16]/55 hover:text-[#0b0f16]'
                            : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={onToggleFade}
                aria-pressed={deepFade}
                className="hidden cursor-pointer font-mono text-[10px] uppercase tracking-[0.12em] opacity-80 transition hover:opacity-100 xl:inline"
              >
                {deepFade ? 'Fade · Deep' : 'Fade · Clean'}
              </button>
            </>
          )}

          <button
            type="button"
            onClick={onToggleSfx}
            aria-pressed={sfxOn}
            className="inline-flex cursor-pointer items-center gap-1 font-mono text-[10px] uppercase tracking-[0.12em] opacity-80 transition hover:opacity-100"
          >
            {sfxOn ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
            <span>{sfxOn ? 'SFX' : 'SFX Off'}</span>
          </button>

          <a
            href={PROFILE.cvUrl}
            download="CV_Ahmad_Sauqhi_Badrani.docx"
            data-cursor="CV"
            className={`inline-flex items-center gap-1.5 border-b pb-0.5 font-mono text-[10px] uppercase tracking-[0.12em] transition ${
              isMistBackdrop
                ? 'border-[#0b0f16]/55 text-[#0b0f16] hover:border-[#0b0f16]'
                : 'border-[#dce7f0]/55 text-[#dce7f0] hover:border-white hover:text-white'
            }`}
          >
            <Download className="h-3 w-3" />
            <span>Resume</span>
          </a>
        </div>
      </div>
    </header>
  );
}

import { ArrowLeft, ArrowRight, Disc3, RotateCcw } from 'lucide-react';
import { PORTFOLIO_CHAPTERS, type ChapterId } from '../data/chapters';

interface StageTransportBarProps {
  activeChapter: ChapterId;
  onSelectChapter: (chapter: ChapterId) => void;
  onPrev: () => void;
  onNext: () => void;
  isMistBackdrop: boolean;
}

export function StageTransportBar({
  activeChapter,
  onSelectChapter,
  onPrev,
  onNext,
  isMistBackdrop,
}: StageTransportBarProps) {
  const currentIdx = PORTFOLIO_CHAPTERS.findIndex((c) => c.id === activeChapter);
  const prevChapter = currentIdx > 0 ? PORTFOLIO_CHAPTERS[currentIdx - 1] : null;
  const nextChapter =
    currentIdx < PORTFOLIO_CHAPTERS.length - 1 ? PORTFOLIO_CHAPTERS[currentIdx + 1] : null;
  const current = PORTFOLIO_CHAPTERS[currentIdx] ?? PORTFOLIO_CHAPTERS[0];

  return (
    <footer
      className={`relative z-40 shrink-0 border-t px-5 py-3 transition-colors duration-500 sm:px-9 lg:px-12 ${
        isMistBackdrop
          ? 'border-[#0b0f16]/15 bg-[#0b0f16]/[0.08] text-[#0b1017] backdrop-blur-md'
          : 'border-white/10 bg-[#070b11]/85 text-slate-200 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
        {/* Previous Section Control */}
        <button
          type="button"
          onClick={onPrev}
          disabled={!prevChapter}
          data-cursor={prevChapter ? 'PREV' : undefined}
          className={`inline-flex items-center gap-2 font-mono text-xs transition ${
            prevChapter
              ? isMistBackdrop
                ? 'cursor-pointer font-medium text-[#0b0f16] hover:opacity-75'
                : 'cursor-pointer font-medium text-[#dce7f0] hover:text-white'
              : 'cursor-default opacity-30'
          }`}
        >
          <ArrowLeft className="h-3.5 w-3.5 shrink-0" />
          <span className="hidden sm:inline">
            {prevChapter ? `Prev: ${prevChapter.num}. ${prevChapter.label}` : 'Start of Edition'}
          </span>
          <span className="sm:hidden">{prevChapter ? 'Prev' : 'Start'}</span>
        </button>

        {/* Center Vinyl Chapter Dots & Spin Counter */}
        <div className="flex items-center gap-3">
          <Disc3 className="hidden h-4 w-4 animate-spin opacity-65 sm:inline" style={{ animationDuration: '6s' }} />

          <div className="flex items-center gap-1.5" role="tablist" aria-label="Chapter progress">
            {PORTFOLIO_CHAPTERS.map((chap) => {
              const active = chap.id === activeChapter;
              return (
                <button
                  key={chap.id}
                  type="button"
                  onClick={() => onSelectChapter(chap.id)}
                  title={`${chap.num}. ${chap.label}`}
                  aria-label={`Go to ${chap.num}. ${chap.label}`}
                  className={`cursor-pointer rounded-full transition-all duration-300 ${
                    active
                      ? isMistBackdrop
                        ? 'h-2 w-7 bg-[#0b0f16]'
                        : 'h-2 w-7 bg-[#dce7f0]'
                      : isMistBackdrop
                        ? 'h-2 w-2 bg-[#0b0f16]/30 hover:bg-[#0b0f16]/60'
                        : 'h-2 w-2 bg-white/25 hover:bg-white/60'
                  }`}
                />
              );
            })}
          </div>

          <span className="font-mono text-[11px] tracking-[0.16em] opacity-80">
            {current.num} / 0{PORTFOLIO_CHAPTERS.length}
          </span>
        </div>

        {/* Next Section Control */}
        <button
          type="button"
          onClick={nextChapter ? onNext : () => onSelectChapter('cover')}
          data-cursor={nextChapter ? 'NEXT' : 'COVER'}
          className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-1.5 font-mono text-xs font-medium transition ${
            isMistBackdrop
              ? 'bg-[#0b0f16] text-[#eef4f8] hover:bg-[#1a2433]'
              : 'bg-[#dce7f0] text-[#0b0f16] hover:bg-white'
          }`}
        >
          {nextChapter ? (
            <>
              <span className="hidden sm:inline">
                Next: {nextChapter.num}. {nextChapter.label}
              </span>
              <span className="sm:hidden">Next</span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0" />
            </>
          ) : (
            <>
              <span className="hidden sm:inline">Back to 01. Cover</span>
              <span className="sm:hidden">Cover</span>
              <RotateCcw className="h-3.5 w-3.5 shrink-0" />
            </>
          )}
        </button>
      </div>
    </footer>
  );
}

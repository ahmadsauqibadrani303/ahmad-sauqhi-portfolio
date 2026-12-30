import { ExternalLink, Music2, Pause, Play, Volume2, VolumeX, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const TRACK_YT_ID = 'J5r3MDJGoaw'; // Official Daniel Caesar - Topic: TOO DEEP TO TURN BACK
const TRACK_FALLBACK_AUDIO =
  'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/d5/0c/60/d50c60f9-2d11-207d-8d41-a459ad12e734/mzaf_3723165809464829387.plus.aac.p.m4a';

interface YTPlayerInstance {
  playVideo: () => void;
  pauseVideo: () => void;
  mute: () => void;
  unMute: () => void;
  setVolume: (vol: number) => void;
  destroy: () => void;
}

interface YTGlobal {
  Player: new (
    el: HTMLElement | string,
    opts: {
      videoId: string;
      playerVars?: Record<string, number | string>;
      events?: {
        onReady?: () => void;
        onStateChange?: (e: { data: number }) => void;
        onError?: () => void;
      };
    },
  ) => YTPlayerInstance;
  PlayerState?: {
    PLAYING: number;
    PAUSED: number;
    ENDED: number;
  };
}

declare global {
  interface Window {
    YT?: YTGlobal;
    onYouTubeIframeAPIReady?: () => void;
  }
}

interface TransformAudioEngineProps {
  isPlaying: boolean;
  onPlayingChange: (playing: boolean) => void;
  panelOpen: boolean;
  onClosePanel: () => void;
}

/**
 * Dual-engine audio deck for Daniel Caesar — "TOO DEEP TO TURN BACK" (CASE STUDY 01):
 * - Primary: Official YouTube IFrame API (full track, Daniel Caesar - Topic)
 * - Automatic fallback: Official iTunes AAC stream if YouTube IFrame cannot play
 */
export function TransformAudioEngine({
  isPlaying,
  onPlayingChange,
  panelOpen,
  onClosePanel,
}: TransformAudioEngineProps) {
  const [useFallback, setUseFallback] = useState(false);
  const [muted, setMuted] = useState(false);
  const [ytReady, setYtReady] = useState(false);

  const ytMountRef = useRef<HTMLDivElement | null>(null);
  const ytPlayerRef = useRef<YTPlayerInstance | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const desiredPlayingRef = useRef(isPlaying);

  useEffect(() => {
    desiredPlayingRef.current = isPlaying;
  }, [isPlaying]);

  // Initialize official YouTube IFrame Player once
  useEffect(() => {
    if (useFallback) return;
    let cancelled = false;

    const mountPlayer = () => {
      if (cancelled || !ytMountRef.current || !window.YT?.Player || ytPlayerRef.current) return;
      try {
        ytPlayerRef.current = new window.YT.Player(ytMountRef.current, {
          videoId: TRACK_YT_ID,
          playerVars: {
            autoplay: 0,
            controls: 1,
            loop: 1,
            playlist: TRACK_YT_ID,
            rel: 0,
            modestbranding: 1,
            playsinline: 1,
          },
          events: {
            onReady: () => {
              if (cancelled) return;
              setYtReady(true);
              ytPlayerRef.current?.setVolume(72);
              if (desiredPlayingRef.current) {
                ytPlayerRef.current?.playVideo();
              }
            },
            onStateChange: (ev) => {
              if (cancelled) return;
              // 1 = PLAYING, 2 = PAUSED, 0 = ENDED
              if (ev.data === 1) onPlayingChange(true);
              else if (ev.data === 2) onPlayingChange(false);
            },
            onError: () => {
              if (!cancelled) {
                setUseFallback(true);
              }
            },
          },
        });
      } catch {
        setUseFallback(true);
      }
    };

    if (window.YT?.Player) {
      mountPlayer();
    } else {
      const existing = document.querySelector('script[src="https://www.youtube.com/iframe_api"]');
      const prevCb = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        prevCb?.();
        mountPlayer();
      };
      if (!existing) {
        const tag = document.createElement('script');
        tag.src = 'https://www.youtube.com/iframe_api';
        tag.async = true;
        tag.onerror = () => {
          if (!cancelled) setUseFallback(true);
        };
        document.head.appendChild(tag);
      }
    }

    return () => {
      cancelled = true;
    };
  }, [onPlayingChange, useFallback]);

  // Sync play/pause & mute state cleanly across primary YouTube engine or fallback audio
  useEffect(() => {
    if (useFallback) {
      const el = audioRef.current;
      if (!el) return;
      el.muted = muted;
      el.volume = 0.72;
      if (isPlaying) {
        void el.play().catch(() => {
          onPlayingChange(false);
        });
      } else {
        el.pause();
      }
      return;
    }

    const player = ytPlayerRef.current;
    if (!player || !ytReady) return;
    if (muted) player.mute();
    else player.unMute();

    if (isPlaying) {
      player.playVideo();
    } else {
      player.pauseVideo();
    }
  }, [isPlaying, muted, onPlayingChange, useFallback, ytReady]);

  // Cleanup player on unmount
  useEffect(() => {
    return () => {
      ytPlayerRef.current?.destroy();
      ytPlayerRef.current = null;
    };
  }, []);

  return (
    <>
      {useFallback && (
        <audio ref={audioRef} src={TRACK_FALLBACK_AUDIO} loop preload="none" />
      )}

      {/* Sleek Collapsible Vinyl Deck Drawer (Always keeps YT iframe mounted cleanly) */}
      <div
        className={`fixed right-5 bottom-16 z-50 w-[300px] overflow-hidden rounded-2xl border border-white/15 bg-[#0b1018]/94 text-slate-100 shadow-2xl backdrop-blur-xl transition-all duration-300 sm:right-9 sm:w-[324px] ${
          panelOpen
            ? 'pointer-events-auto translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-4 opacity-0'
        }`}
        aria-hidden={!panelOpen}
      >
        <div className="flex items-center justify-between gap-2 border-b border-white/10 px-4 py-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <Music2 className="h-4 w-4 shrink-0 text-[#d8c7b8]" />
            <div className="min-w-0">
              <p className="truncate font-serif text-sm font-semibold text-white">
                TOO DEEP TO TURN BACK
              </p>
              <p className="truncate font-mono text-[10px] uppercase tracking-[0.14em] text-[#9cb7cc]">
                Daniel Caesar · CASE STUDY 01
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClosePanel}
            className="cursor-pointer rounded-md p-1 text-slate-400 transition hover:bg-white/10 hover:text-white"
            aria-label="Minimize music player"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Official YouTube Player Stage (stays mounted cleanly even when drawer minimized) */}
        {!useFallback ? (
          <div className="relative aspect-video w-full bg-black">
            <div ref={ytMountRef} className="h-full w-full" />
          </div>
        ) : (
          <div className="flex items-center justify-between bg-[#0f1621] px-4 py-5 text-xs text-slate-300">
            <span>Playing official preview audio stream</span>
            <a
              href={`https://www.youtube.com/watch?v=${TRACK_YT_ID}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono text-[#dce7f0] hover:text-white"
            >
              <span>YouTube</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        )}

        <div className="flex items-center justify-between border-t border-white/10 px-4 py-2.5 text-xs">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => onPlayingChange(!isPlaying)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#dce7f0] px-3 py-1 font-mono text-[11px] font-semibold text-[#0b0f16] transition hover:bg-white"
            >
              {isPlaying ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
              <span>{isPlaying ? 'Pause' : 'Play'}</span>
            </button>

            <button
              type="button"
              onClick={() => setMuted((prev) => !prev)}
              className="cursor-pointer rounded-full border border-white/15 p-1.5 text-slate-300 transition hover:text-white"
              aria-label={muted ? 'Unmute track' : 'Mute track'}
            >
              {muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
            </button>
          </div>

          <a
            href={`https://www.youtube.com/watch?v=${TRACK_YT_ID}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-slate-400 transition hover:text-white"
          >
            <span>Open Track</span>
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </div>
    </>
  );
}

import { useEffect, useRef, useState, type CSSProperties } from 'react';

interface RhythmParticle {
  glyph: string;
  tx: number;
  ty: number;
  rot: number;
  delayMs: number;
  color: string;
  size: number;
}

interface ClickBeatBurst {
  id: number;
  x: number;
  y: number;
  particles: RhythmParticle[];
  eqHeights: number[];
}

const RHYTHM_GLYPHS = ['♪', '♫', '♩', '♬', '•'];
const NODE_COLORS = ['#ffffff', '#e6f2ff', '#f3dfc1', '#c6ddf2'];

function createBeatParticles(): RhythmParticle[] {
  const count = 5;
  return Array.from({ length: count }, (_, idx) => {
    // Spread particles around an upward musical arc
    const angleDeg = -150 + idx * 30 + (Math.random() * 14 - 7);
    const rad = (angleDeg * Math.PI) / 180;
    const dist = 42 + Math.random() * 34;
    return {
      glyph: RHYTHM_GLYPHS[idx % RHYTHM_GLYPHS.length],
      tx: Math.round(Math.cos(rad) * dist),
      ty: Math.round(Math.sin(rad) * dist) - 10,
      rot: Math.round(Math.random() * 34 - 17),
      delayMs: idx * 35,
      color: NODE_COLORS[idx % NODE_COLORS.length],
      size: idx === 4 ? 10 : 14 + (idx % 2) * 3,
    };
  });
}

/**
 * Luminous Daniel Caesar analog vinyl cursor:
 * - Brightened misty pearl & champagne spotlight aura following the pointer
 * - Luminous frosted vinyl groove reticle + radiant stylus pin
 * - Musical rhythm node glyphs (♪ ♫ ♩), mini equalizer pulse, and dual harmonic rings on click
 */
export function AnalogVinylCursor() {
  const [enabled] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches,
  );
  const [visible, setVisible] = useState(false);
  const [cursorLabel, setCursorLabel] = useState<string>('');
  const [isInteractive, setIsInteractive] = useState(false);
  const [bursts, setBursts] = useState<ClickBeatBurst[]>([]);

  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);

  const mousePos = useRef({ x: -200, y: -200 });
  const ringPos = useRef({ x: -200, y: -200 });
  const glowPos = useRef({ x: -200, y: -200 });

  useEffect(() => {
    if (!enabled) return;

    document.body.classList.add('has-vinyl-cursor');

    let rafId = 0;

    const handleMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const taggedEl = target?.closest('[data-cursor]') as HTMLElement | null;
      const interactiveEl = target?.closest('a, button, [role="button"], label, input');

      if (taggedEl) {
        setCursorLabel(taggedEl.getAttribute('data-cursor') || '');
        setIsInteractive(true);
      } else if (interactiveEl) {
        setCursorLabel('');
        setIsInteractive(true);
      } else {
        setCursorLabel('');
        setIsInteractive(false);
      }
    };

    const handleLeave = () => setVisible(false);

    const handleClick = (e: MouseEvent) => {
      const id = Date.now() + Math.random();
      const burst: ClickBeatBurst = {
        id,
        x: e.clientX,
        y: e.clientY,
        particles: createBeatParticles(),
        eqHeights: [10, 17, 13, 19, 11],
      };
      setBursts((prev) => [...prev.slice(-4), burst]);
      setTimeout(() => {
        setBursts((prev) => prev.filter((b) => b.id !== id));
      }, 980);
    };

    const loop = () => {
      const mx = mousePos.current.x;
      const my = mousePos.current.y;

      ringPos.current.x += (mx - ringPos.current.x) * 0.18;
      ringPos.current.y += (my - ringPos.current.y) * 0.18;

      glowPos.current.x += (mx - glowPos.current.x) * 0.09;
      glowPos.current.y += (my - glowPos.current.y) * 0.09;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0) translate(-50%, -50%)`;
      }
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${glowPos.current.x}px, ${glowPos.current.y}px, 0) translate(-50%, -50%)`;
      }

      rafId = requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    window.addEventListener('mousedown', handleClick);
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      document.body.classList.remove('has-vinyl-cursor');
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      window.removeEventListener('mousedown', handleClick);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden" aria-hidden="true">
      {/* Brightened Luminous Pearl & Warm Champagne Spotlight Aura */}
      <div
        ref={glowRef}
        className="absolute h-[420px] w-[420px] rounded-full transition-opacity duration-500"
        style={{
          opacity: visible ? 1 : 0,
          background:
            'radial-gradient(circle, rgba(232,244,255,0.28) 0%, rgba(238,218,192,0.16) 34%, rgba(162,190,218,0.08) 58%, transparent 76%)',
        }}
      />

      {/* Click Musical Rhythm Node & Acoustic Wave Bursts */}
      {bursts.map((burst) => (
        <div key={burst.id} className="pointer-events-none fixed inset-0">
          {/* Primary Acoustic Wave Ring */}
          <span
            className="animate-ripple-fade absolute h-11 w-11 rounded-full border-2 border-[#f0f7ff]/85"
            style={{
              left: burst.x,
              top: burst.y,
              boxShadow: '0 0 18px rgba(224,240,255,0.65)',
            }}
          />

          {/* Secondary Champagne Harmonic Ring */}
          <span
            className="animate-ripple-harmonic absolute h-10 w-10 rounded-full border border-[#f2dcc0]/70"
            style={{ left: burst.x, top: burst.y }}
          />

          {/* Mini 5-Bar Equalizer Beat Pulse at Click Origin */}
          <div
            className="absolute flex -translate-x-1/2 -translate-y-1/2 items-end gap-[3px]"
            style={{ left: burst.x, top: burst.y - 6 }}
          >
            {burst.eqHeights.map((h, barIdx) => (
              <span
                key={barIdx}
                className="animate-eq-burst w-[2.5px] rounded-full bg-gradient-to-t from-[#c6d6e4] to-white"
                style={{
                  height: `${h}px`,
                  animationDelay: `${barIdx * 40}ms`,
                  boxShadow: '0 0 8px rgba(232,244,255,0.9)',
                }}
              />
            ))}
          </div>

          {/* Floating Musical Rhythm Nodes (♪ ♫ ♩ ♬) */}
          {burst.particles.map((p, pIdx) => (
            <span
              key={pIdx}
              className="animate-rhythm-node absolute select-none font-serif font-semibold leading-none"
              style={
                {
                  left: burst.x,
                  top: burst.y,
                  color: p.color,
                  fontSize: `${p.size}px`,
                  animationDelay: `${p.delayMs}ms`,
                  textShadow: '0 0 12px rgba(232,244,255,0.92), 0 1px 4px rgba(8,12,18,0.65)',
                  '--tx': `${p.tx}px`,
                  '--ty': `${p.ty}px`,
                  '--rot': `${p.rot}deg`,
                } as CSSProperties
              }
            >
              {p.glyph}
            </span>
          ))}
        </div>
      ))}

      {/* Luminous Frosted Outer Vinyl Groove Ring */}
      <div
        ref={ringRef}
        className={`absolute flex items-center justify-center rounded-full border transition-[width,height,border-color,background-color,opacity,box-shadow] duration-300 ${
          visible ? 'opacity-100' : 'opacity-0'
        } ${
          cursorLabel
            ? 'h-15 w-15 border-white/95 bg-[#0b1018]/78 backdrop-blur-md'
            : isInteractive
              ? 'h-11 w-11 border-white/90 bg-white/15'
              : 'h-8 w-8 border-[#eaf4ff]/80 bg-white/[0.06]'
        }`}
        style={{
          boxShadow: cursorLabel
            ? '0 0 24px rgba(226,241,255,0.58), inset 0 0 10px rgba(255,255,255,0.22)'
            : '0 0 18px rgba(220,238,255,0.45), inset 0 0 6px rgba(255,255,255,0.18)',
        }}
      >
        {cursorLabel && (
          <span className="font-mono text-[9px] font-semibold tracking-[0.18em] text-white drop-shadow">
            {cursorLabel}
          </span>
        )}
      </div>

      {/* Radiant Pearl Center Stylus Pin */}
      <div
        ref={dotRef}
        className={`absolute rounded-full bg-white transition-[width,height,opacity] duration-200 ${
          visible && !cursorLabel ? 'opacity-100' : 'opacity-0'
        } ${isInteractive ? 'h-2 w-2' : 'h-2.5 w-2.5'}`}
        style={{
          boxShadow: '0 0 12px rgba(255,255,255,0.98), 0 0 24px rgba(206,228,248,0.85)',
        }}
      />
    </div>
  );
}

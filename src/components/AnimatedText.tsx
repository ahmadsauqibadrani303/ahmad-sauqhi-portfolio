import { useEffect, useRef, useState, type ReactNode } from 'react';

interface SplitWordsProps {
  text: string;
  className?: string;
  baseDelayMs?: number;
  stepMs?: number;
  triggerKey?: string | number | boolean;
}

/**
 * Reveals words softly from beneath a baseline mask with classic editorial pacing.
 */
export function SplitWords({
  text,
  className = '',
  baseDelayMs = 0,
  stepMs = 45,
  triggerKey,
}: SplitWordsProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [triggerKey]);

  const words = text.split(' ');

  return (
    <span ref={ref} key={String(triggerKey ?? 'static')} className={`inline ${className}`}>
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} className="inline-block overflow-hidden align-bottom">
          <span
            className={`inline-block ${inView ? 'animate-word-reveal' : 'opacity-0'}`}
            style={{ animationDelay: `${baseDelayMs + idx * stepMs}ms` }}
          >
            {word}
            {idx < words.length - 1 ? '\u00A0' : ''}
          </span>
        </span>
      ))}
    </span>
  );
}

interface RevealBlockProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}

/**
 * Soft upward fade-in when entering viewport.
 */
export function RevealBlock({ children, className = '', delayMs = 0 }: RevealBlockProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          obs.disconnect();
        }
      },
      { threshold: 0.08 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`${shown ? 'animate-fade-soft' : 'opacity-0'} ${className}`}
      style={{ animationDelay: `${delayMs}ms` }}
    >
      {children}
    </div>
  );
}

interface SectionVinylDiscProps {
  label: string;
  subLabel?: string;
  accentColor?: string;
  spinning?: boolean;
  onClick?: () => void;
  size?: 'sm' | 'md';
}

/**
 * Synchronized spinning vinyl disc emblem shared across Hero, Works, and Field Log sections.
 */
export function SectionVinylDisc({
  label,
  subLabel,
  accentColor = '#c6d6e4',
  spinning = true,
  onClick,
  size = 'sm',
}: SectionVinylDiscProps) {
  const dim = size === 'md' ? 'h-16 w-16' : 'h-12 w-12';
  const Wrapper = onClick ? 'button' : 'div';

  return (
    <Wrapper
      type={onClick ? 'button' : undefined}
      onClick={onClick}
      data-cursor={onClick ? 'SPIN' : undefined}
      aria-label={onClick ? `Spin ${label} disc` : undefined}
      className={`group relative ${dim} shrink-0 rounded-full ${
        onClick ? 'cursor-pointer focus:outline-none' : ''
      }`}
    >
      <div
        className={`vinyl-grooves flex h-full w-full items-center justify-center rounded-full transition-transform duration-300 group-hover:scale-105 ${
          spinning ? 'vinyl-spinning' : ''
        }`}
      >
        <div
          className="flex h-[42%] w-[42%] items-center justify-center rounded-full border border-white/25 transition-colors duration-500"
          style={{ background: accentColor }}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#0b0f16]" />
        </div>
      </div>
      <div className="vinyl-sheen absolute inset-0 rounded-full" />
      {subLabel && <span className="sr-only">{subLabel}</span>}
    </Wrapper>
  );
}

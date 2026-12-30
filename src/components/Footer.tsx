import { Check, Copy, Download, Mail, MapPin, Phone, RotateCcw } from 'lucide-react';
import { useState } from 'react';
import { PROFILE } from '../data/portfolioData';
import { SectionVinylDisc, SplitWords } from './AnimatedText';
import { GitHubIcon } from './Icons';

interface FooterProps {
  onReplayCover: () => void;
}

export function Footer({ onReplayCover }: FooterProps) {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section className="mx-auto flex min-h-full max-w-5xl flex-col items-center justify-center px-5 py-8 sm:px-9">
      <div
        className="w-full space-y-8 rounded-3xl border border-white/12 p-7 shadow-2xl sm:p-11"
        style={{ background: 'linear-gradient(145deg, #162131 0%, #0b1017 100%)' }}
      >
        <div className="flex flex-col items-start justify-between gap-6 border-b border-white/10 pb-8 sm:flex-row sm:items-center">
          <div className="flex items-center gap-5">
            <img
              src={PROFILE.studioPortraitUrl}
              alt={PROFILE.name}
              className="h-20 w-20 rounded-full border border-white/25 object-cover object-top shadow-lg"
            />
            <div className="space-y-1.5">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#9cb7cc]">
                Side D · Closing Track &amp; Contact
              </p>
              <h2 className="font-serif text-3xl font-semibold tracking-wide text-white sm:text-4xl">
                <SplitWords text="Open for Software, AI & Data Internships" stepMs={45} />
              </h2>
              <p className="text-xs leading-relaxed text-slate-300 sm:text-sm">
                Fifth-semester Artificial Intelligence undergraduate · {PROFILE.university}
              </p>
            </div>
          </div>

          <SectionVinylDisc
            label="OUTRO"
            accentColor="#dce7f0"
            spinning
            size="md"
            onClick={onReplayCover}
          />
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <div className="space-y-1.5">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9cb7cc]">Email</p>
            <p className="font-mono text-xs text-white sm:text-sm">{PROFILE.email}</p>
          </div>
          <div className="space-y-1.5">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9cb7cc]">
              Phone / WhatsApp
            </p>
            <a
              href={`tel:${PROFILE.phone.replace(/[^+\d]/g, '')}`}
              className="inline-flex items-center gap-1.5 font-mono text-xs text-white transition hover:text-[#dce7f0] sm:text-sm"
            >
              <Phone className="h-3.5 w-3.5 text-[#9cb7cc]" />
              {PROFILE.phone}
            </a>
          </div>
          <div className="space-y-1.5">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9cb7cc]">Base</p>
            <p className="inline-flex items-center gap-1.5 text-xs text-slate-200 sm:text-sm">
              <MapPin className="h-3.5 w-3.5 text-[#9cb7cc]" />
              {PROFILE.location}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#dce7f0] px-5 py-2.5 text-xs font-semibold tracking-wide text-[#0b0f16] transition hover:bg-white"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? 'Email Copied' : 'Copy Email'}</span>
            </button>

            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1.5 border-b border-white/30 pb-0.5 font-mono text-xs text-white transition hover:border-white"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>Send Email</span>
            </a>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 border-b border-white/30 pb-0.5 font-mono text-xs text-white transition hover:border-white"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>

            <a
              href={PROFILE.cvUrl}
              download="CV_Ahmad_Sauqhi_Badrani.docx"
              className="inline-flex items-center gap-1.5 border-b border-white/30 pb-0.5 font-mono text-xs text-slate-200 transition hover:border-white hover:text-white"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Resume (.docx)</span>
            </a>
          </div>

          <button
            type="button"
            data-cursor="COVER"
            onClick={onReplayCover}
            className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-xs text-[#9cb7cc] transition hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Replay from 01. Cover</span>
          </button>
        </div>
      </div>

      <p className="mt-6 text-center font-mono text-[11px] tracking-wider text-slate-500">
        © 2026 {PROFILE.name} · {PROFILE.university}
      </p>
    </section>
  );
}

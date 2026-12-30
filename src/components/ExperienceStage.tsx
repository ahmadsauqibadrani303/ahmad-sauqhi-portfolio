import { Award, Briefcase, Globe2, GraduationCap, MapPin, Users } from 'lucide-react';
import { useState } from 'react';
import { ACHIEVEMENTS, EXPERIENCES, PROFILE, SKILL_GROUPS } from '../data/portfolioData';
import { CORE_TOOL_ASSETS } from '../data/toolAssets';
import { SectionVinylDisc, SplitWords } from './AnimatedText';
import { ToolBadges } from './ToolLogo';

type ExperienceSubTab = 'timeline' | 'achievements' | 'tools';

interface ExperienceStageProps {
  onInspectDoc: (docId: string) => void;
}

const SUB_TABS: { id: ExperienceSubTab; label: string; accent: string; side: string; heading: string }[] = [
  {
    id: 'timeline',
    label: `Track Record (${EXPERIENCES.length})`,
    accent: '#b8c9d9',
    side: 'Side D · Track Record & Education',
    heading: 'Education, Work & Leadership',
  },
  {
    id: 'achievements',
    label: `Achievements & Certificates (${ACHIEVEMENTS.length})`,
    accent: '#d9c7a8',
    side: 'Side D · Honors & Certificates',
    heading: 'Awards, Certificates & Recognition',
  },
  {
    id: 'tools',
    label: `Tools & Stack (${CORE_TOOL_ASSETS.length})`,
    accent: '#d8c7b8',
    side: 'Side D · Tool Ecosystem',
    heading: 'Tools & Capabilities I Build With',
  },
];

export function ExperienceStage({ onInspectDoc }: ExperienceStageProps) {
  const [subTab, setSubTab] = useState<ExperienceSubTab>('timeline');
  const activeTabMeta = SUB_TABS.find((t) => t.id === subTab) ?? SUB_TABS[0];

  const handleCycleTab = () => {
    const idx = SUB_TABS.findIndex((t) => t.id === subTab);
    setSubTab(SUB_TABS[(idx + 1) % SUB_TABS.length].id);
  };

  return (
    <section className="mx-auto max-w-7xl space-y-6 px-5 py-5 sm:px-9 lg:py-6">
      {/* Header with Spinning Credits Vinyl & Sub-Tab Switch */}
      <div className="flex flex-col justify-between gap-5 border-b border-white/10 pb-5 lg:flex-row lg:items-end">
        <div className="flex items-start gap-4">
          <SectionVinylDisc
            label={activeTabMeta.id.toUpperCase()}
            accentColor={activeTabMeta.accent}
            spinning
            size="md"
            onClick={handleCycleTab}
          />
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#9cb7cc]">
              {activeTabMeta.side}
            </p>
            <h2 className="mt-1 font-serif text-3xl font-semibold tracking-wide text-white sm:text-4xl">
              <SplitWords text={activeTabMeta.heading} triggerKey={subTab} stepMs={40} />
            </h2>
          </div>
        </div>

        {/* Minimalist Tab Selector */}
        <div className="flex flex-wrap items-center gap-5 text-xs">
          {SUB_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSubTab(tab.id)}
              className={`cursor-pointer pb-1.5 font-mono uppercase tracking-[0.1em] transition ${
                subTab === tab.id
                  ? 'border-b-2 border-[#dce7f0] font-semibold text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Sub-view A: Experience Timeline */}
      {subTab === 'timeline' && (
        <div key="tab-timeline" className="animate-fade-soft space-y-6">
          <div className="divide-y divide-white/10">
            {EXPERIENCES.map((exp) => (
              <div key={exp.id} className="grid gap-5 py-6 first:pt-1 lg:grid-cols-12">
                <div className="flex items-start gap-4 lg:col-span-4">
                  {exp.logo ? (
                    <img
                      src={exp.logo}
                      alt={exp.organization}
                      className="h-11 w-11 shrink-0 rounded-full border border-white/15 bg-white/95 object-contain p-0.5"
                    />
                  ) : (
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#dce7f0]">
                      {exp.id === 'education-ipb' ? (
                        <GraduationCap className="h-5 w-5" />
                      ) : exp.type === 'Work' ? (
                        <Briefcase className="h-5 w-5" />
                      ) : (
                        <Users className="h-5 w-5" />
                      )}
                    </div>
                  )}

                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9cb7cc]">
                        {exp.id === 'education-ipb' ? 'Education' : exp.type}
                      </span>
                      <span className="font-mono text-[11px] text-slate-500">· {exp.period}</span>
                    </div>
                    <h3 className="font-serif text-xl font-semibold tracking-wide text-white">
                      {exp.organization}
                    </h3>
                    <p className="inline-flex items-center gap-1 text-xs text-slate-400">
                      <MapPin className="h-3 w-3" />
                      {exp.location}
                    </p>
                  </div>
                </div>

                <div className="space-y-2.5 lg:col-span-8">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="text-sm font-medium tracking-wide text-[#dce7f0]">{exp.role}</p>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      {exp.scopeBadge}
                    </span>
                  </div>

                  <p className="text-xs leading-[1.85] text-slate-300 sm:text-sm">{exp.summary}</p>

                  <ul className="space-y-1.5 pt-1">
                    {exp.highlights.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-xs leading-[1.75] text-slate-200"
                      >
                        <span className="font-mono text-[#9cb7cc]">—</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="pt-1 font-mono text-xs text-[#c6d6e4]">
                    Impact: <span className="font-sans text-slate-300">{exp.impact}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4">
            <button
              type="button"
              onClick={() => setSubTab('achievements')}
              className="inline-flex cursor-pointer items-center gap-2 border-b border-[#d9c7a8]/60 pb-0.5 font-mono text-xs text-[#e8dac0] transition hover:border-white hover:text-white"
            >
              <Award className="h-3.5 w-3.5" />
              <span>View PIMPI 2025 Certificate &amp; Awards ({ACHIEVEMENTS.length}) →</span>
            </button>

            <button
              type="button"
              onClick={() => setSubTab('tools')}
              className="cursor-pointer border-b border-[#dce7f0]/50 pb-0.5 font-mono text-xs text-[#dce7f0] transition hover:border-white hover:text-white"
            >
              Inspect All {CORE_TOOL_ASSETS.length} Tool Logos →
            </button>
          </div>
        </div>
      )}

      {/* Sub-view B: Achievements & Certificates (PIMPI SiBar, Best OMDA Rookie Star, Robot 3rd) */}
      {subTab === 'achievements' && (
        <div key="tab-achievements" className="animate-fade-soft space-y-6">
          <div className="divide-y divide-white/10">
            {ACHIEVEMENTS.map((ach) => {
              const isWideLogo = ach.logo?.includes('logo-sibar');
              return (
                <article
                  key={ach.id}
                  className="grid gap-6 py-6 first:pt-1 lg:grid-cols-12"
                >
                  {/* Proof Preview (Certificate / Awards Clip Poster / Leaderboard) */}
                  <div className="space-y-2.5 lg:col-span-5">
                    <button
                      type="button"
                      data-cursor="VIEW"
                      onClick={() => onInspectDoc(ach.docId)}
                      className="group relative block aspect-[16/10] w-full cursor-pointer overflow-hidden rounded-xl border border-white/15 bg-[#080c12] text-left"
                    >
                      <img
                        src={ach.proofImage}
                        alt={ach.title}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090d14]/80 via-transparent to-transparent opacity-70 transition-opacity group-hover:opacity-90" />
                      <span className="absolute top-3 left-3 rounded bg-[#090d14]/75 px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#e8dac0] backdrop-blur-sm">
                        {ach.awardBadge}
                      </span>
                      <span className="absolute right-3 bottom-3 rounded bg-[#090d14]/75 px-2.5 py-0.5 font-mono text-[11px] text-white backdrop-blur-sm">
                        INSPECT PROOF ↗
                      </span>
                    </button>
                    <p className="text-[11px] leading-relaxed text-slate-400">{ach.proofCaption}</p>
                  </div>

                  {/* Detailed Breakdown */}
                  <div className="flex flex-col justify-between space-y-4 lg:col-span-7">
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#9cb7cc]">
                            <span>{ach.issuer}</span>
                            <span className="text-slate-500">· {ach.period}</span>
                          </div>
                          <h3 className="font-serif text-2xl font-semibold tracking-wide text-white">
                            {ach.title}
                          </h3>
                          <p className="text-xs font-medium text-[#dce7f0]">{ach.role}</p>
                          {ach.certificateNo && (
                            <p className="font-mono text-[11px] text-[#e8dac0]">
                              Certificate: {ach.certificateNo}
                            </p>
                          )}
                        </div>

                        {ach.logo && (
                          <img
                            src={ach.logo}
                            alt={`${ach.title} emblem`}
                            className={
                              isWideLogo
                                ? 'h-12 w-auto shrink-0 object-contain drop-shadow'
                                : 'h-12 w-12 shrink-0 rounded-full border border-white/15 bg-white/95 object-contain p-0.5'
                            }
                          />
                        )}
                      </div>

                      <p className="text-xs leading-[1.85] text-slate-300 sm:text-sm">
                        {ach.summary}
                      </p>

                      <ul className="space-y-2 border-t border-white/10 pt-3">
                        {ach.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-xs leading-[1.75] text-slate-200"
                          >
                            <span className="font-mono text-[#d9c7a8]">—</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3">
                      {ach.partners && (
                        <p className="font-mono text-[11px] text-slate-400">
                          Partners &amp; Supporters:{' '}
                          <span className="text-slate-200">{ach.partners.join(' · ')}</span>
                        </p>
                      )}
                      <button
                        type="button"
                        data-cursor="OPEN"
                        onClick={() => onInspectDoc(ach.docId)}
                        className="cursor-pointer border-b border-[#dce7f0]/60 pb-0.5 font-mono text-xs text-[#dce7f0] transition hover:border-white hover:text-white"
                      >
                        Open Full Gallery &amp; Details ↗
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* Sub-view C: All 21 SVG Tool Logos & 3 Detailed Skill Pillars */}
      {subTab === 'tools' && (
        <div key="tab-tools" className="animate-fade-soft space-y-7">
          <div className="flex flex-wrap gap-x-6 gap-y-4 py-1">
            {CORE_TOOL_ASSETS.map((tool) => (
              <div
                key={tool.id}
                className="group inline-flex items-center gap-2.5 text-slate-300 transition hover:text-white"
              >
                <img
                  src={tool.src}
                  alt={tool.label}
                  className="h-5 w-5 shrink-0 object-contain transition-transform duration-300 group-hover:scale-110"
                />
                <span className="font-mono text-xs tracking-wide">{tool.label}</span>
              </div>
            ))}
          </div>

          <div className="grid gap-8 border-t border-white/10 pt-6 md:grid-cols-3 md:gap-0 md:divide-x md:divide-white/10">
            {SKILL_GROUPS.map((group, idx) => (
              <div
                key={group.title}
                className={`flex flex-col justify-between space-y-4 ${
                  idx === 0 ? 'md:pr-7' : idx === 1 ? 'md:px-7' : 'md:pl-7'
                }`}
              >
                <div>
                  <h3 className="font-serif text-xl font-semibold tracking-wide text-white">
                    {group.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">{group.subtitle}</p>

                  <ul className="mt-4 divide-y divide-white/[0.06]">
                    {group.items.map((skill) => (
                      <li key={skill.name} className="flex items-start gap-3 py-3 first:pt-0">
                        <div className="mt-1 shrink-0">
                          <ToolBadges label={skill.name} size="sm" />
                        </div>
                        <div className="min-w-0">
                          <p className="font-mono text-xs font-medium text-[#dce7f0]">
                            {skill.name}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-slate-400">
                            {skill.usage}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="border-t border-white/10 pt-3 font-mono text-[11px] text-[#9cb7cc]">
                  {group.appliedIn}
                </p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 text-xs">
            <span className="inline-flex items-center gap-2 font-medium text-white">
              <Globe2 className="h-4 w-4 text-[#9cb7cc]" />
              Languages &amp; Collaboration:
            </span>
            <div className="flex flex-wrap gap-4 font-mono text-xs text-slate-300">
              {PROFILE.languages.map((lang) => (
                <span key={lang}>{lang}</span>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

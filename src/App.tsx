import { useCallback, useEffect, useRef, useState } from 'react';
import { AnalogVinylCursor } from './components/AnalogVinylCursor';
import { DocumentationGallery } from './components/DocumentationGallery';
import { ExperienceStage } from './components/ExperienceStage';
import { Footer } from './components/Footer';
import { LightboxModal } from './components/LightboxModal';
import { ProjectModal } from './components/ProjectModal';
import { StageTransportBar } from './components/StageTransportBar';
import { StudioControlBar } from './components/StudioControlBar';
import { TracklistSection } from './components/TracklistSection';
import { TransformAudioEngine } from './components/TransformAudioEngine';
import { VinylHeroStage } from './components/VinylHeroStage';
import { PORTFOLIO_CHAPTERS, type ChapterId } from './data/chapters';
import {
  DOCUMENTATION_ITEMS,
  PROJECTS,
  type DocumentationItem,
  type PersonalPhotoItem,
  type PortraitBlendMode,
  type ProjectItem,
} from './data/portfolioData';

export function App() {
  const [activeChapter, setActiveChapter] = useState<ChapterId>('cover');
  const [direction, setDirection] = useState<'forward' | 'backward'>('forward');
  const [isPlaying, setIsPlaying] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [musicDeckOpen, setMusicDeckOpen] = useState(false);
  const [activeTrackIdx, setActiveTrackIdx] = useState(0);
  const [blendMode, setBlendMode] = useState<PortraitBlendMode>('cutout');
  const [deepFade, setDeepFade] = useState(false);
  const [sfxOn, setSfxOn] = useState(false);

  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [lightboxState, setLightboxState] = useState<{
    item: DocumentationItem;
    index: number;
  } | null>(null);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const userPausedMusicRef = useRef(false);

  const triggerSubtleChord = useCallback(
    (ascending: boolean) => {
      if (!sfxOn) return;
      try {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AudioCtx) return;
        if (!audioCtxRef.current) {
          audioCtxRef.current = new AudioCtx();
        }
        const ctx = audioCtxRef.current;
        if (ctx.state === 'suspended') {
          void ctx.resume();
        }
        const now = ctx.currentTime;
        const freqs = ascending ? [261.63, 329.63, 392.0] : [220.0, 277.18, 329.63];
        freqs.forEach((f, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(f, now + idx * 0.03);
          gain.gain.setValueAtTime(0.001, now);
          gain.gain.linearRampToValueAtTime(0.028, now + 0.06);
          gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.65);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + idx * 0.03);
          osc.stop(now + 0.7);
        });
      } catch {
        // Ignore audio errors if browser blocks autoplay
      }
    },
    [sfxOn],
  );

  const handleMusicPlayingChange = useCallback((next: boolean) => {
    setMusicPlaying(next);
    if (next) setIsPlaying(true);
  }, []);

  const handleToggleMusic = useCallback(() => {
    setMusicPlaying((prev) => {
      const next = !prev;
      userPausedMusicRef.current = !next;
      if (next) setIsPlaying(true);
      return next;
    });
  }, []);

  const goToChapter = useCallback(
    (target: ChapterId) => {
      if (target === activeChapter) return;
      const fromIdx = PORTFOLIO_CHAPTERS.findIndex((c) => c.id === activeChapter);
      const toIdx = PORTFOLIO_CHAPTERS.findIndex((c) => c.id === target);
      const isForward = toIdx >= fromIdx;

      setDirection(isForward ? 'forward' : 'backward');
      setActiveChapter(target);
      if (target !== 'cover') {
        setIsPlaying(true);
        // Auto-start Daniel Caesar - TOO DEEP TO TURN BACK on first user spin unless user paused it
        if (!musicPlaying && !userPausedMusicRef.current) {
          setMusicPlaying(true);
        }
      }
      triggerSubtleChord(isForward);
    },
    [activeChapter, musicPlaying, triggerSubtleChord],
  );

  const goPrevChapter = useCallback(() => {
    const idx = PORTFOLIO_CHAPTERS.findIndex((c) => c.id === activeChapter);
    if (idx > 0) {
      goToChapter(PORTFOLIO_CHAPTERS[idx - 1].id);
    }
  }, [activeChapter, goToChapter]);

  const goNextChapter = useCallback(() => {
    const idx = PORTFOLIO_CHAPTERS.findIndex((c) => c.id === activeChapter);
    if (idx < PORTFOLIO_CHAPTERS.length - 1) {
      goToChapter(PORTFOLIO_CHAPTERS[idx + 1].id);
    }
  }, [activeChapter, goToChapter]);

  // Keyboard forward / backward arrow navigation across portfolio chapters
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (selectedProject || lightboxState) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        goNextChapter();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        goPrevChapter();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goNextChapter, goPrevChapter, lightboxState, selectedProject]);

  const handleToggleCoverAbout = (aboutMode: boolean) => {
    goToChapter(aboutMode ? 'about' : 'cover');
  };

  const handleSelectTrack = (idx: number) => {
    setActiveTrackIdx(idx);
    setIsPlaying(true);
    triggerSubtleChord(true);
  };

  const handleSelectPersonalPhoto = (photo: PersonalPhotoItem) => {
    const syntheticItem: DocumentationItem = {
      id: `personal-${photo.id}`,
      title: photo.title,
      organization: photo.context,
      category: 'Leadership & Community',
      role: 'Ahmad Sauqhi Badrani',
      period: photo.period,
      location: 'Bogor / West Sumatra',
      context: photo.caption,
      summary: photo.caption,
      whatIDid: [
        'Fifth-semester Artificial Intelligence undergraduate at IPB University.',
        'Combining full-stack AI WebGIS engineering, multi-city MSME data QC, autonomous robotics, and rural digital empowerment.',
      ],
      deliverables: [photo.context, `Period: ${photo.period}`],
      outcome:
        'Available for Software Engineer, AI Engineer, Data Analyst, and Data Engineer internships.',
      tools: ['React 19', 'FastAPI', 'Python', 'Data QC', 'Embedded C++'],
      media: [
        {
          src: photo.src,
          alt: photo.title,
          caption: photo.caption,
        },
      ],
    };
    setLightboxState({ item: syntheticItem, index: 0 });
  };

  const handleInspectDocById = (docId: string) => {
    const found = DOCUMENTATION_ITEMS.find((d) => d.id === docId);
    if (found) {
      setLightboxState({ item: found, index: 0 });
    }
  };

  const activeMeta =
    PORTFOLIO_CHAPTERS.find((c) => c.id === activeChapter) ?? PORTFOLIO_CHAPTERS[0];
  const isCoverOrAbout = activeChapter === 'cover' || activeChapter === 'about';
  const stageGroupKey = isCoverOrAbout ? 'stage-cover-about' : `stage-${activeChapter}`;
  const enterAnimClass =
    direction === 'forward' ? 'stage-enter-forward' : 'stage-enter-backward';

  return (
    <div
      className={`relative flex h-[100dvh] w-full flex-col overflow-hidden transition-colors duration-700 ${
        activeMeta.isMistBackdrop
          ? 'caesar-backdrop text-[#0b1017]'
          : 'studio-dusk-backdrop text-slate-100'
      }`}
    >
      <AnalogVinylCursor />
      <div className="film-grain pointer-events-none fixed inset-0 z-10" />

      {/* Daniel Caesar — TOO DEEP TO TURN BACK (CASE STUDY 01) Audio Deck */}
      <TransformAudioEngine
        isPlaying={musicPlaying}
        onPlayingChange={handleMusicPlayingChange}
        panelOpen={musicDeckOpen}
        onClosePanel={() => setMusicDeckOpen(false)}
      />

      {/* Persistent Unified Top Header & Chapter Navigation */}
      <StudioControlBar
        activeChapter={activeChapter}
        onSelectChapter={goToChapter}
        blendMode={blendMode}
        onBlendChange={setBlendMode}
        deepFade={deepFade}
        onToggleFade={() => setDeepFade((prev) => !prev)}
        sfxOn={sfxOn}
        onToggleSfx={() => setSfxOn((prev) => !prev)}
        musicPlaying={musicPlaying}
        onToggleMusic={handleToggleMusic}
        onToggleMusicDeck={() => setMusicDeckOpen((prev) => !prev)}
        isMistBackdrop={activeMeta.isMistBackdrop}
      />

      {/* Single-View Main Stage — Only One Chapter Exists at a Time */}
      <main className="relative z-20 min-h-0 flex-1 overflow-hidden">
        <div key={stageGroupKey} className={`h-full w-full ${enterAnimClass}`}>
          {isCoverOrAbout && (
            <VinylHeroStage
              isAboutView={activeChapter === 'about'}
              isPlaying={isPlaying || musicPlaying}
              onToggleView={handleToggleCoverAbout}
              onNextChapter={() => goToChapter('works')}
              onSelectPersonalPhoto={handleSelectPersonalPhoto}
              activeProject={PROJECTS[activeTrackIdx] ?? PROJECTS[0]}
              blendMode={blendMode}
              deepFade={deepFade}
            />
          )}

          {activeChapter === 'works' && (
            <div className="stage-scroll h-full w-full overflow-y-auto">
              <TracklistSection
                activeIdx={activeTrackIdx}
                onSelectTrack={handleSelectTrack}
                onOpenProjectModal={setSelectedProject}
              />
            </div>
          )}

          {activeChapter === 'fieldlog' && (
            <div className="stage-scroll h-full w-full overflow-y-auto">
              <DocumentationGallery
                onOpenLightbox={(item, initialIndex = 0) =>
                  setLightboxState({ item, index: initialIndex })
                }
                onVinylSpinFeedback={() => {
                  setIsPlaying(true);
                  triggerSubtleChord(true);
                }}
              />
            </div>
          )}

          {activeChapter === 'experience' && (
            <div className="stage-scroll h-full w-full overflow-y-auto">
              <ExperienceStage onInspectDoc={handleInspectDocById} />
            </div>
          )}

          {activeChapter === 'contact' && (
            <div className="stage-scroll h-full w-full overflow-y-auto">
              <Footer onReplayCover={() => goToChapter('cover')} />
            </div>
          )}
        </div>
      </main>

      {/* Persistent Bidirectional Vinyl Transport Bar (Prev / Progress / Next) */}
      <StageTransportBar
        activeChapter={activeChapter}
        onSelectChapter={goToChapter}
        onPrev={goPrevChapter}
        onNext={goNextChapter}
        isMistBackdrop={activeMeta.isMistBackdrop}
      />

      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}

      {lightboxState && (
        <LightboxModal
          item={lightboxState.item}
          initialIndex={lightboxState.index}
          onClose={() => setLightboxState(null)}
        />
      )}
    </div>
  );
}

export default App;

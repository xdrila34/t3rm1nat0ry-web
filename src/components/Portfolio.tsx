import { useEffect, useRef, useState } from 'react';
import { projects } from '@/data/projects';
import type { Project } from '@/data/projects';
import TwitchModal from './TwitchModal';
import TiltCard from './TiltCard';
import FlyThroughStage from './FlyThroughSection';
import SplitHeadline from './SplitHeadline';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { scrollController } from '@/lib/scrollController';

interface PortfolioProps {
  enable3D: boolean;
}

const Portfolio = ({ enable3D }: PortfolioProps) => {
  const [selected, setSelected] = useState<Project | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const manualLockRef = useRef<{ index: number; progressAtLock: number } | null>(null);
  const { ref: headerRef, visible: headerVisible } = useScrollReveal<HTMLDivElement>();

  // In 3D fly-through mode, scroll progress through Portfolio runway cycles seamlessly across all 7 projects
  useEffect(() => {
    if (!enable3D) return;

    return scrollController.subscribe((state) => {
      const win = state.stations.portfolio;
      if (!win) return;

      // Release manual selection once user scrolls noticeably inside the runway
      if (manualLockRef.current !== null) {
        if (Math.abs(win.localProgress - manualLockRef.current.progressAtLock) < 0.12) {
          return;
        }
        manualLockRef.current = null;
      }

      // Map middle [0.08..0.88] of the runway evenly across the 7 projects
      const norm = Math.max(0, Math.min(0.999, (win.localProgress - 0.08) / 0.8));
      const idx = Math.min(projects.length - 1, Math.floor(norm * projects.length));
      setActiveIndex((prev) => (prev === idx ? prev : idx));
    });
  }, [enable3D]);

  const handleSelectIndex = (idx: number) => {
    const win = scrollController.getState().stations.portfolio;
    manualLockRef.current = { index: idx, progressAtLock: win?.localProgress ?? 0 };
    setActiveIndex(idx);
  };

  const activeProject = projects[activeIndex] ?? projects[0];

  return (
    <>
      <FlyThroughStage
        stationId="portfolio"
        enable3D={enable3D}
        fallbackBandClass="band-dark"
      >
        <div className="apple-container">
          {enable3D ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left Index */}
              <div
                ref={headerRef}
                className={`lg:col-span-4 px-2 py-2 scrim-readable reveal ${
                  headerVisible ? 'is-visible' : ''
                }`}
              >
                <p className="text-sm font-medium text-[#b282ff] mb-2">Portfolio</p>
                <SplitHeadline
                  as="h2"
                  text="Featured Twitch Projects"
                  visible={headerVisible}
                  className="section-headline text-[#f5f5f7] mb-3"
                />
                <p className="text-[15px] text-[#b8b8c4] mb-6">
                  Scroll through the gallery or click any project to inspect the full Twitch channel kit.
                </p>

                <div className="border-t border-white/15 divide-y divide-white/15">
                  {projects.map((p, index) => {
                    const isActive = index === activeIndex;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => handleSelectIndex(index)}
                        className={`w-full py-2.5 flex items-center justify-between text-left group transition-opacity ${
                          isActive ? 'opacity-100' : 'opacity-60 hover:opacity-95'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span className="text-xs font-medium tabular-nums text-[#8e8e9b]">
                            0{index + 1}
                          </span>
                          <span
                            className={`text-[14px] font-medium transition-colors ${
                              isActive
                                ? 'text-[#b282ff]'
                                : 'text-[#f5f5f7] group-hover:text-[#b282ff]'
                            }`}
                          >
                            {p.name}
                          </span>
                        </div>
                        <span className="text-xs text-[#a1a1a6] tabular-nums">
                          {p.panels.length + (p.extras?.length ?? 0)} assets
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right Active Showcase Card + 7-Project Switcher Strip */}
              <div className="lg:col-span-8 flex flex-col gap-4">
                <TiltCard
                  maxTilt={7}
                  className="rounded-[26px] overflow-hidden bg-[var(--surface-elevated)] border border-white/12 shadow-[0_24px_70px_rgba(0,0,0,0.65)]"
                >
                  <ProjectCard project={activeProject} onSelect={() => setSelected(activeProject)} />
                </TiltCard>

                {/* All 7 project banners accessible in a sleek selector strip */}
                <div className="grid grid-cols-7 gap-2" aria-label="All featured projects">
                  {projects.map((p, idx) => {
                    const isCurrent = idx === activeIndex;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => handleSelectIndex(idx)}
                        aria-label={`Preview ${p.name}`}
                        aria-pressed={isCurrent}
                        className={`relative rounded-xl overflow-hidden aspect-[16/9] border transition-all ${
                          isCurrent
                            ? 'border-[#b282ff] scale-[1.03]'
                            : 'border-white/12 opacity-60 hover:opacity-95'
                        }`}
                      >
                        <img
                          src={p.banner}
                          alt={`${p.name} banner thumbnail`}
                          width={192}
                          height={108}
                          loading="eager"
                          decoding="async"
                          className={`w-full h-full ${
                            p.banner.endsWith('.png') ? 'object-contain p-1' : 'object-cover'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : (
            /* 2D Fallback Mode: Clean full-grid vertical showcase */
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              <div
                ref={headerRef}
                className={`lg:col-span-4 sticky-story-aside reveal ${
                  headerVisible ? 'is-visible' : ''
                }`}
              >
                <p className="text-sm font-medium text-[#b282ff] mb-3">Portfolio</p>
                <SplitHeadline
                  as="h2"
                  text="Featured Twitch Projects"
                  visible={headerVisible}
                  className="section-headline text-[#f5f5f7] mb-5"
                />
                <p className="section-subhead text-[#a1a1a6] mb-10">
                  Click any project to see the full Twitch channel branding I designed.
                </p>
              </div>

              <div className="lg:col-span-8 flex flex-col gap-10">
                {projects.map((p) => (
                  <div
                    key={p.id}
                    className="rounded-[26px] overflow-hidden bg-[#141416] border border-white/12 shadow-[0_20px_50px_rgba(0,0,0,0.55)]"
                  >
                    <ProjectCard project={p} onSelect={() => setSelected(p)} />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </FlyThroughStage>

      {selected && <TwitchModal project={selected} onClose={() => setSelected(null)} />}
    </>
  );
};

interface ProjectCardProps {
  project: Project;
  onSelect: () => void;
}

const ProjectCard = ({ project, onSelect }: ProjectCardProps) => {
  const totalCount = project.panels.length + (project.extras?.length ?? 0);

  return (
    <button
      type="button"
      onClick={onSelect}
      className="group w-full text-left focus-visible:outline-none block"
    >
      {/* 16:9 Banner Preview */}
      <div className="relative aspect-[16/8.6] overflow-hidden tilt-depth-mid">
        <img
          src={project.banner}
          alt={`${project.name} Twitch channel banner`}
          width={1920}
          height={1080}
          loading="eager"
          decoding="async"
          className={`w-full h-full transition-transform duration-500 group-hover:scale-[1.03] ${
            project.banner.endsWith('.png') ? 'object-contain p-4' : 'object-cover'
          }`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#12101c] via-[#12101c]/25 to-transparent" />

        {/* Channel Avatar & Title */}
        <div className="absolute bottom-4 left-5 sm:left-7 flex items-center gap-3.5 tilt-depth-high">
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden border-2 border-[#12101c] shadow-xl">
            <img
              src={project.avatar}
              alt={`${project.name} avatar`}
              width={56}
              height={56}
              loading="lazy"
              decoding="async"
              className={`w-full h-full ${
                project.avatar.endsWith('.png') ? 'object-contain' : 'object-cover'
              }`}
            />
          </div>
          <div>
            <h3 className="text-lg sm:text-2xl font-semibold tracking-tight text-[#f5f5f7]">
              {project.name}
            </h3>
            <p className="text-xs sm:text-sm text-[#d1d1d6]">
              Logo · {totalCount} Assets · 1080p Banner
            </p>
          </div>
        </div>
      </div>

      {/* Card Body & Panel Strip */}
      <div className="p-5 sm:p-6 flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-[15px] sm:text-[16px] text-[#b8b8c4]">
            {project.subtitle ?? 'Full channel branding — Logo, Panels, Banner & more'}
          </p>
          <span className="link-apple-chevron text-[#b282ff] shrink-0 text-[15px]">
            <span>View Full Design</span>
            <span className="chevron" aria-hidden="true">›</span>
          </span>
        </div>

        {/* Panel Strip — transparent PNGs have zero added background */}
        <div className="grid grid-cols-4 sm:grid-cols-5 gap-2.5">
          {project.panels.slice(0, 4).map((panel) => (
            <div key={panel.label} className="rounded-xl overflow-hidden aspect-[16/9]">
              <img
                src={panel.src}
                alt={`${project.name} ${panel.label} panel`}
                width={320}
                height={180}
                loading="lazy"
                decoding="async"
                className={`w-full h-full opacity-90 group-hover:opacity-100 transition-opacity ${
                  panel.src.endsWith('.png') ? 'object-contain' : 'object-cover'
                }`}
              />
            </div>
          ))}
          {project.panels.length > 4 && (
            <div className="rounded-xl aspect-[16/9] bg-white/5 border border-white/10 flex items-center justify-center text-xs sm:text-sm font-medium text-[#b8b8c4] tabular-nums">
              +{project.panels.length - 4}
            </div>
          )}
        </div>
      </div>
    </button>
  );
};

export default Portfolio;

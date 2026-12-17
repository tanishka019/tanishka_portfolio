// src/sections/Projects.jsx — Minimal Cave Strata + Live Website Previews
import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowUpRight, FiArrowRight, FiGlobe, FiMonitor } from 'react-icons/fi';
import { projects } from '../data/projects';
import ProjectModal from '../modals/ProjectModal';
import { PixelOreBlockIcon, PixelCaveEdge } from '../components/ui/MinecraftIcons';

const PREVIEW_W = 1280;
const PREVIEW_H = 800;

/* Scaled desktop iframe preview (1280x800) with crisp fallback poster underneath */
function WebsitePreviewStage({ project, showLiveEmbed, onOpenModal }) {
  const containerRef = useRef(null);
  const [scale, setScale]       = useState(0.4);
  const [loaded, setLoaded]     = useState(false);
  const [reachable, setReachable] = useState(false);

  useEffect(() => {
    setLoaded(false);
    setReachable(false);

    if (!project.embeddable || !showLiveEmbed || !project.liveUrl) return;

    const controller = new AbortController();
    fetch(project.liveUrl, { mode: 'no-cors', signal: controller.signal })
      .then(() => setReachable(true))
      .catch(() => setReachable(false));

    return () => controller.abort();
  }, [project.id, project.embeddable, project.liveUrl, showLiveEmbed]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateScale = () => {
      if (el.clientWidth > 0) {
        setScale(el.clientWidth / PREVIEW_W);
      }
    };
    updateScale();

    const observer = new ResizeObserver(updateScale);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (!project.previewImage) {
    // Ongoing projects without live URL: minimal cavern blueprint stage
    return (
      <div
        onClick={onOpenModal}
        className="relative aspect-[16/10] overflow-hidden bg-[#08090c] cursor-pointer group flex flex-col items-center justify-center px-6"
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(circle at 50% 55%, ${project.mcAccent}1a 0%, rgba(8,9,12,0.92) 68%)`,
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.08] pointer-events-none"
          style={{
            backgroundImage:
              `linear-gradient(${project.mcAccent} 1px, transparent 1px), linear-gradient(90deg, ${project.mcAccent} 1px, transparent 1px)`,
            backgroundSize: '20px 20px',
          }}
        />
        <div className="absolute top-0 inset-x-0 pointer-events-none">
          <PixelCaveEdge position="top" accent={project.mcAccent} className="h-5 opacity-90" />
        </div>

        <div className="relative z-10 flex flex-col items-center text-center">
          <div
            className="w-14 h-14 flex items-center justify-center mb-3.5 group-hover:-translate-y-1 transition-transform duration-300"
            style={{
              background: '#14171f',
              border:     `2px solid ${project.mcAccent}88`,
              boxShadow:  `inset 2px 2px 0 rgba(0,0,0,0.85), 0 0 24px ${project.mcGlow}`,
            }}
          >
            <PixelOreBlockIcon type={project.mcIcon} size={32} />
          </div>
          <p className="font-mc text-xs sm:text-sm text-white">{project.title}</p>
          <p className="font-pixel text-xs sm:text-sm text-white/55 mt-1.5">
            {project.mcPreviewLine}
          </p>
        </div>

        <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2">
          <span className="font-pixel text-xs sm:text-sm" style={{ color: project.mcAccent }}>
            {project.mcDepth} · {project.mcBiome}
          </span>
          <span
            className="font-pixel text-xs px-2 py-0.5"
            style={{
              background: 'rgba(12,13,18,0.85)',
              border:     `1px solid ${project.mcAccent}44`,
              color:       project.mcAccent,
            }}
          >
            {project.mcOutcomeStat}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="relative aspect-[16/10] w-full overflow-hidden bg-[#08090c] group"
    >
      {/* Crisp live-captured website screenshot (instant display + fallback) */}
      <img
        src={project.previewImage}
        alt={`${project.title} live website preview`}
        className="w-full h-full object-cover object-top"
      />

      {/* Live interactive iframe when site allows embedding and is reachable */}
      {project.embeddable && showLiveEmbed && reachable && (
        <iframe
          src={project.liveUrl}
          title={`${project.title} live website`}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          className={`absolute top-0 left-0 border-0 bg-white transition-opacity duration-300 ${
            loaded ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
          style={{
            width:           PREVIEW_W,
            height:          PREVIEW_H,
            transform:       `scale(${scale})`,
            transformOrigin: 'top left',
          }}
        />
      )}

      {/* Quick open button on hover for snapshot-only or offline fallback */}
      {(!project.embeddable || !showLiveEmbed || !reachable) && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="
            absolute bottom-3 left-3 sm:left-auto sm:right-3 z-10
            inline-flex items-center gap-1.5 px-3 py-1.5
            font-pixel text-xs text-white bg-black/80 border border-white/20
            hover:border-primary hover:text-primary transition-all
          "
        >
          Visit Live Site <FiArrowUpRight size={12} />
        </a>
      )}
    </div>
  );
}

export default function Projects() {
  const [activeId, setActiveId]               = useState(projects[0].id);
  const [selectedProject, setSelectedProject] = useState(null);
  const [showLiveEmbed, setShowLiveEmbed]     = useState(true);

  const active = projects.find((p) => p.id === activeId) ?? projects[0];
  const accent = active.mcAccent;

  return (
    <section
      id="projects"
      className="section-padding relative overflow-hidden"
      aria-label="Projects section"
    >
      <div className="container-custom relative z-10 max-w-5xl">
        {/* Minimal Header */}
        <div className="mb-12">
          <span className="font-pixel text-sm sm:text-base tracking-wider text-secondary">
            ▶ My Inventory
          </span>
          <h2 className="font-mc text-white mt-3" style={{ fontSize: 'clamp(16px, 2.8vw, 30px)' }}>
            Excavated <span className="text-primary">Work</span>
          </h2>
          <p className="text-white/45 text-sm font-body mt-3 max-w-md">
            Four builds layered by cave depth — select a project for a live preview.
          </p>
        </div>

        {/* Minimal Split Stage: Descending Strata + Focused Live Preview */}
        <div className="grid lg:grid-cols-[0.95fr_1.25fr] gap-8 items-stretch">
          {/* Left: Descending Cave Depth Rows */}
          <div className="flex flex-col justify-between">
            <div className="space-y-2 relative">
              <div
                className="hidden sm:block absolute left-[29px] top-6 bottom-6 w-px pointer-events-none"
                style={{ background: 'linear-gradient(180deg, rgba(92,219,111,0.35), rgba(68,223,255,0.35), rgba(255,172,28,0.35), rgba(255,68,68,0.35))' }}
              />
              {projects.map((project) => {
                const isActive = project.id === active.id;
                const pAccent  = project.mcAccent;

                return (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => setActiveId(project.id)}
                    onMouseEnter={() => setActiveId(project.id)}
                    aria-pressed={isActive}
                    className="w-full text-left px-3.5 py-4 flex items-center gap-4 transition-all duration-200 relative"
                    style={{
                      background:   isActive ? '#12141b' : 'transparent',
                      borderLeft:   `2px solid ${isActive ? pAccent : 'transparent'}`,
                      borderTop:    `1px solid ${isActive ? 'rgba(255,255,255,0.08)' : 'transparent'}`,
                      borderRight:  `1px solid ${isActive ? 'rgba(255,255,255,0.08)' : 'transparent'}`,
                      borderBottom: `1px solid ${isActive ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.04)'}`,
                    }}
                  >
                    <div
                      className="w-8 h-8 flex items-center justify-center shrink-0 transition-transform duration-200"
                      style={{
                        background: '#161820',
                        border:     `1px solid ${isActive ? pAccent : 'rgba(255,255,255,0.12)'}`,
                        transform:  isActive ? 'scale(1.06)' : 'scale(1)',
                      }}
                    >
                      <PixelOreBlockIcon type={project.mcIcon} size={18} />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className="font-mc text-[11px] sm:text-xs truncate transition-colors"
                          style={{ color: isActive ? pAccent : 'rgba(255,255,255,0.78)' }}
                        >
                          {project.title}
                        </span>
                        <span className="font-pixel text-xs text-white/45 shrink-0">
                          {project.mcDepth}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2 mt-1">
                        <p className="font-pixel text-xs text-white/50 truncate">
                          {project.subtitle}
                        </p>
                        {project.status === 'Ongoing' ? (
                          <span
                            className="font-pixel text-[11px] px-1.5 py-0.5 shrink-0"
                            style={{
                              color:      pAccent,
                              background: `${pAccent}16`,
                              border:     `1px solid ${pAccent}44`,
                            }}
                          >
                            Ongoing
                          </span>
                        ) : (
                          <span
                            className="font-pixel text-[11px] px-1.5 py-0.5 shrink-0"
                            style={{
                              color:      pAccent,
                              background: `${pAccent}12`,
                              border:     `1px solid ${pAccent}33`,
                            }}
                          >
                            Live
                          </span>
                        )}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="pt-6 mt-4 border-t border-white/5 flex items-center justify-between">
              <span className="font-pixel text-xs text-white/35">
                BEDROCK · 4 / 4 PROJECTS
              </span>
              <a
                href="https://github.com/tanishka019"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-pixel text-sm text-primary hover:underline"
              >
                GitHub Profile <FiArrowUpRight size={14} />
              </a>
            </div>
          </div>

          {/* Right: Single Clean Preview Window */}
          <AnimatePresence mode="wait">
            <motion.article
              key={active.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="flex flex-col overflow-hidden"
              style={{
                background: '#101217',
                border:     `1px solid ${accent}44`,
                boxShadow:  'inset -3px -3px 0 rgba(0,0,0,0.75), inset 3px 3px 0 rgba(255,255,255,0.03)',
              }}
            >
              {/* Minimal Browser / Cavern Top Bar */}
              <div className="px-3 sm:px-3.5 py-2.5 bg-[#0a0c10] border-b border-white/10 flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 sm:gap-3">
                <div className="flex items-center gap-2 min-w-0 flex-1">
                  <div className="hidden sm:flex gap-1.5 shrink-0">
                    <span className="w-2 h-2 bg-white/15" />
                    <span className="w-2 h-2 bg-white/15" />
                    <span className="w-2 h-2" style={{ background: accent }} />
                  </div>
                  <div className="flex items-center gap-1.5 min-w-0 px-2.5 py-0.5 bg-[#13161d] border border-white/10 max-w-full">
                    <FiGlobe size={11} style={{ color: accent }} className="shrink-0" />
                    <span className="font-pixel text-xs text-white/75 truncate">
                      {active.liveUrl
                        ? active.liveUrl.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')
                        : `${active.mcDepth} · ${active.mcBiome}`}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {active.embeddable && (
                    <button
                      type="button"
                      onClick={() => setShowLiveEmbed((prev) => !prev)}
                      className="inline-flex items-center gap-1 font-pixel text-xs px-2 py-0.5 border transition-colors"
                      style={{
                        borderColor: showLiveEmbed ? `${accent}66` : 'rgba(255,255,255,0.15)',
                        color:       showLiveEmbed ? accent : 'rgba(255,255,255,0.6)',
                        background:  showLiveEmbed ? `${accent}14` : 'transparent',
                      }}
                      title="Switch between live interactive iframe and static preview"
                    >
                      <FiMonitor size={11} />
                      {showLiveEmbed ? 'Interactive' : 'Snapshot'}
                    </button>
                  )}

                  {active.liveUrl && (
                    <a
                      href={active.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-pixel text-xs px-2 py-0.5 border border-white/15 text-white/75 hover:text-white hover:border-primary transition-colors"
                    >
                      Open <FiArrowUpRight size={11} />
                    </a>
                  )}
                </div>
              </div>

              {/* Website Live Preview / Cavern Stage */}
              <WebsitePreviewStage
                project={active}
                showLiveEmbed={showLiveEmbed}
                onOpenModal={() => setSelectedProject(active)}
              />

              {/* Clean Details */}
              <div className="p-5 sm:p-6 flex-1 flex flex-col">
                <p className="font-pixel text-xs text-white/50 tracking-wider mb-2">
                  {active.tags.join('  ·  ')}
                </p>

                <p className="text-white/75 text-sm leading-relaxed font-body mb-5">
                  {active.description}
                </p>

                <div className="mt-auto pt-4 border-t border-white/8 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(active)}
                    className="inline-flex items-center gap-2 font-pixel text-sm tracking-wide transition-opacity hover:opacity-80"
                    style={{ color: accent }}
                  >
                    Inspect Case Study <FiArrowRight size={14} />
                  </button>

                  <div className="flex items-center gap-4">
                    {active.liveUrl && (
                      <a
                        href={active.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-pixel text-xs text-white/80 hover:text-white transition-colors"
                      >
                        Live <FiArrowUpRight size={12} />
                      </a>
                    )}
                    <a
                      href={active.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-pixel text-xs text-white/65 hover:text-white transition-colors"
                    >
                      GitHub <FiArrowUpRight size={12} />
                    </a>
                  </div>
                </div>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>
      </div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

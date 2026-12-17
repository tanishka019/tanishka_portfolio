// src/modals/ProjectModal.jsx — Minecraft Item Lore Inspector Modal
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiX, FiExternalLink, FiGithub } from 'react-icons/fi';
import { modalOverlay, modalContent } from '../utils/animations';
import { PixelOreBlockIcon, PixelCaveEdge } from '../components/ui/MinecraftIcons';

const tabs = [
  { id: 'problem',      label: 'Problem'        },
  { id: 'research',     label: 'Research'       },
  { id: 'wireframes',   label: 'Wireframes'     },
  { id: 'finalDesign',  label: 'Final Build'    },
  { id: 'technologies', label: 'Crafting Stack' },
  { id: 'challenges',   label: 'Boss Fights'    },
  { id: 'outcome',      label: 'Loot / Outcome' },
];

export default function ProjectModal({ project, onClose }) {
  const [activeTab, setActiveTab] = useState('problem');

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  const accent = project.mcAccent ?? project.color;

  const tabContent = {
    problem:      project.problem,
    research:     project.research,
    wireframes:   project.wireframes,
    finalDesign:  project.finalDesign,
    technologies: null,
    challenges:   project.challenges,
    outcome:      project.outcome,
  };

  return (
    <motion.div
      variants={modalOverlay}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="fixed inset-0 z-[900] flex items-center justify-center p-3 sm:p-8"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} item lore`}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/85 backdrop-blur-md" />

      {/* Minecraft Lore Inspector Window */}
      <motion.div
        variants={modalContent}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="relative w-full max-w-3xl max-h-[88dvh] overflow-hidden flex flex-col"
        style={{
          background: '#121212',
          border:     `2px solid ${accent}88`,
          boxShadow:  `inset -4px -4px 0 rgba(0,0,0,0.85), inset 4px 4px 0 rgba(255,255,255,0.05), 0 0 60px ${project.mcGlow ?? 'rgba(68,223,255,0.2)'}`,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-white/10 flex-shrink-0">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3.5 min-w-0">
              {/* Pixel Relic Slot */}
              <div
                className="w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center shrink-0"
                style={{
                  background: '#1a1a1a',
                  border:     `2px solid ${accent}`,
                  boxShadow:  `inset 2px 2px 0 rgba(0,0,0,0.8), 0 0 14px ${project.mcGlow ?? 'transparent'}`,
                }}
              >
                <PixelOreBlockIcon type={project.mcIcon ?? 'diamond'} size={30} />
              </div>

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <span
                    className="font-pixel text-xs px-2 py-0.5"
                    style={{
                      background: `${accent}18`,
                      border:     `1px solid ${accent}66`,
                      color:       accent,
                    }}
                  >
                    ✦ {project.mcRarity ?? 'RARE'} · {project.mcItemName ?? project.category}
                  </span>
                  <span className="font-pixel text-xs text-white/50">
                    {project.mcBiome}{project.mcDepth ? ` · ${project.mcDepth}` : ''} · {project.year}
                  </span>
                </div>
                <h2 className="font-mc text-sm sm:text-lg text-white leading-snug">
                  {project.title}
                </h2>
                <p className="text-white/55 text-xs sm:text-sm mt-1">{project.subtitle}</p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2 flex-shrink-0">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 bg-[#1a1a1a] border border-white/15 flex items-center justify-center text-white/60 hover:text-white hover:border-primary transition-colors"
                  aria-label="Live Demo"
                >
                  <FiExternalLink size={16} />
                </a>
              )}
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-[#1a1a1a] border border-white/15 flex items-center justify-center text-white/60 hover:text-white hover:border-primary transition-colors"
                aria-label="GitHub"
              >
                <FiGithub size={16} />
              </a>
              <button
                onClick={onClose}
                className="w-9 h-9 bg-[#1a1a1a] border border-white/15 flex items-center justify-center text-white/60 hover:text-white hover:border-tnt transition-colors"
                aria-label="Close modal"
              >
                <FiX size={18} />
              </button>
            </div>
          </div>

          {/* Cavern Banner Preview */}
          {project.previewImage ? (
            <div
              className="mt-4 relative w-full h-44 overflow-hidden"
              style={{ border: `1px solid ${accent}44`, background: '#08090c' }}
            >
              <img
                src={project.previewImage}
                alt={`${project.title} preview`}
                className="w-full h-full object-cover object-top"
              />
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: 'linear-gradient(180deg, transparent 55%, rgba(8,9,12,0.88) 100%)',
                }}
              />
              <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between gap-2">
                <span className="font-pixel text-xs text-white/80">
                  {project.mcPreviewLine ?? project.subtitle}
                </span>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-pixel text-xs px-2.5 py-0.5 bg-black/85 border border-white/20 text-white hover:border-primary"
                  >
                    Open Live ↗
                  </a>
                )}
              </div>
            </div>
          ) : (
            <div
              className="mt-4 relative w-full h-24 overflow-hidden flex items-center justify-between px-4"
              style={{ border: `1px solid ${accent}44`, background: '#08090c' }}
            >
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: `radial-gradient(ellipse at center, ${accent}18 0%, rgba(8,9,12,0.92) 100%)`,
                }}
              />
              <div className="absolute top-0 inset-x-0 pointer-events-none">
                <PixelCaveEdge position="top" accent={accent} className="h-5" />
              </div>
              <div className="relative z-10 w-full pt-3 flex flex-wrap items-center justify-between gap-2">
                <span className="font-pixel text-xs sm:text-sm text-white/75">
                  {project.mcPreviewLine ?? project.subtitle}
                </span>
                {project.mcOutcomeStat && (
                  <span
                    className="font-pixel text-xs px-2.5 py-0.5"
                    style={{ background: 'rgba(12,12,12,0.85)', border: `1px solid ${accent}66`, color: accent }}
                  >
                    {project.mcOutcomeStat}
                  </span>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-1.5 px-5 py-3 border-b border-white/10 overflow-x-auto flex-shrink-0">
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className="font-pixel text-xs px-3 py-1.5 whitespace-nowrap transition-all"
                style={{
                  background: active ? `${accent}20` : 'rgba(255,255,255,0.03)',
                  border:     `1px solid ${active ? accent : 'rgba(255,255,255,0.1)'}`,
                  color:       active ? accent : 'rgba(255,255,255,0.55)',
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab content */}
        <div className="flex-1 overflow-y-auto p-6">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
          >
            {activeTab === 'technologies' ? (
              <div className="space-y-4">
                <h3 className="font-mc text-xs text-white">
                  Crafting Stack &amp; Tools
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="font-pixel text-sm px-3 py-1.5"
                      style={{
                        background: '#1b1b1b',
                        border:     `2px solid ${accent}55`,
                        color:       accent,
                        boxShadow:  'inset -2px -2px 0 rgba(0,0,0,0.7)',
                      }}
                    >
                      ⚒ {tech}
                    </span>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <h3 className="font-mc text-xs text-white">
                  {tabs.find((t) => t.id === activeTab)?.label}
                </h3>
                <p className="text-white/75 leading-relaxed text-sm font-body">
                  {tabContent[activeTab]}
                </p>
              </div>
            )}
          </motion.div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 flex-shrink-0 bg-[#0d0d0d]">
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="font-pixel text-xs px-2.5 py-0.5 bg-white/5 text-white/60 border border-white/10"
              >
                {tag}
              </span>
            ))}
          </div>
          <button
            onClick={onClose}
            className="btn-mc btn-mc-diamond font-mc text-[9px] px-4 py-2"
          >
            Close [ESC]
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

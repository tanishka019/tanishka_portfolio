// src/modals/ProjectModal.jsx
import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiX, FiExternalLink, FiGithub } from 'react-icons/fi';
import { modalOverlay, modalContent } from '../utils/animations';
import Badge from '../components/ui/Badge';

const tabs = [
  { id: 'problem', label: 'Problem' },
  { id: 'research', label: 'Research' },
  { id: 'wireframes', label: 'Wireframes' },
  { id: 'finalDesign', label: 'Final Design' },
  { id: 'technologies', label: 'Technologies' },
  { id: 'challenges', label: 'Challenges' },
  { id: 'outcome', label: 'Outcome' },
];

export default function ProjectModal({ project, onClose }) {
  const [activeTab, setActiveTab] = useState('problem');

  const tabContent = {
    problem: project.problem,
    research: project.research,
    wireframes: project.wireframes,
    finalDesign: project.finalDesign,
    technologies: null, // handled separately
    challenges: project.challenges,
    outcome: project.outcome,
  };

  return (
    <motion.div
      variants={modalOverlay}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="fixed inset-0 z-[900] flex items-center justify-center p-4 sm:p-8"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} case study`}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/80 backdrop-blur-md" />

      {/* Modal */}
      <motion.div
        variants={modalContent}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="relative w-full max-w-3xl max-h-[90vh] overflow-hidden rounded-3xl glass-strong border border-white/10 shadow-[0_40px_100px_rgba(0,0,0,0.6)] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 border-b border-white/8 flex-shrink-0">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-2">
                <Badge color={project.color}>{project.category}</Badge>
                <span className="text-muted text-xs">{project.year}</span>
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white">
                {project.title}
              </h2>
              <p className="text-muted text-sm mt-1">{project.subtitle}</p>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2 flex-shrink-0">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 glass rounded-xl flex items-center justify-center text-muted hover:text-white transition-colors"
                aria-label="Live Demo"
              >
                <FiExternalLink size={16} />
              </a>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 glass rounded-xl flex items-center justify-center text-muted hover:text-white transition-colors"
                aria-label="GitHub"
              >
                <FiGithub size={16} />
              </a>
              <button
                onClick={onClose}
                className="w-9 h-9 glass rounded-xl flex items-center justify-center text-muted hover:text-white transition-colors"
                aria-label="Close modal"
              >
                <FiX size={18} />
              </button>
            </div>
          </div>

          {/* Thumbnail preview */}
          <div
            className="mt-4 w-full h-32 rounded-2xl overflow-hidden flex items-center justify-center"
            style={{ background: `linear-gradient(135deg, ${project.color}22 0%, #141414 100%)` }}
          >
            <div className="relative w-2/3 h-full flex items-center justify-center">
              <div
                className="w-full h-12 rounded-xl opacity-50"
                style={{ background: `${project.color}30`, border: `1px solid ${project.color}40` }}
              />
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-1 px-4 py-3 border-b border-white/8 overflow-x-auto flex-shrink-0 no-scrollbar">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all duration-200 ${
                activeTab === tab.id
                  ? 'text-white'
                  : 'text-muted hover:text-white'
              }`}
              style={
                activeTab === tab.id
                  ? { background: `${project.color}25`, color: project.color }
                  : {}
              }
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div className="flex-1 overflow-y-auto p-6">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {activeTab === 'technologies' ? (
              <div className="space-y-4">
                <h3 className="font-heading text-base font-semibold text-white">
                  Technologies & Tools
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <Badge key={tech} color={project.color}>
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <h3 className="font-heading text-base font-semibold text-white capitalize">
                  {tabs.find((t) => t.id === activeTab)?.label}
                </h3>
                <p className="text-muted leading-relaxed text-sm">{tabContent[activeTab]}</p>
              </div>
            )}
          </motion.div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-white/8 flex items-center justify-between flex-shrink-0">
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs px-2 py-1 rounded-full bg-white/5 text-muted border border-white/8"
              >
                {tag}
              </span>
            ))}
          </div>
          <button
            onClick={onClose}
            className="text-xs text-muted hover:text-white transition-colors px-4 py-2 rounded-full glass"
          >
            Close
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

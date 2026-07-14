// src/sections/CaseStudies.jsx
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronDown } from 'react-icons/fi';
import GlassCard from '../components/ui/GlassCard';
import { fadeInUp, staggerContainer, staggerItem } from '../utils/animations';

const process = [
  {
    id: 'research',
    step: '01',
    title: 'Research & Discovery',
    icon: '🔍',
    color: '#6C63FF',
    description:
      'I begin every project with deep empathy work. User interviews, contextual inquiry, competitive analysis, and stakeholder workshops give me a 360° view of the problem space.',
    deliverables: ['User Interviews (15–20 participants)', 'Competitive Analysis', 'Heuristic Evaluation', 'Stakeholder Alignment Workshop'],
  },
  {
    id: 'personas',
    step: '02',
    title: 'Personas & User Flows',
    icon: '👥',
    color: '#8B5CF6',
    description:
      'From research synthesis, I create data-driven personas and map detailed user journeys, identifying pain points, opportunities, and key moments in the experience.',
    deliverables: ['Affinity Mapping', '3–5 Core Personas', 'Journey Maps', 'User Flow Diagrams', 'Jobs-to-be-Done Framework'],
  },
  {
    id: 'wireframes',
    step: '03',
    title: 'Wireframes & IA',
    icon: '📐',
    color: '#06B6D4',
    description:
      'I design from content out — information architecture first, then low-fidelity wireframes that are tested early to validate structure before investing in visual polish.',
    deliverables: ['Site Map / IA', 'Card Sorting Results', 'Low-Fi Wireframes (40–80 screens)', 'Guerrilla Usability Tests'],
  },
  {
    id: 'highfidelity',
    step: '04',
    title: 'High-Fidelity Design',
    icon: '✨',
    color: '#F59E0B',
    description:
      'With validated structure, I apply the visual layer: type, color, motion, and spacing. All components are built in Figma with Auto-Layout for pixel-perfect, responsive output.',
    deliverables: ['Design System / Component Library', 'Hi-Fi Screens', 'Responsive Breakpoints', 'Dark / Light Mode Variants'],
  },
  {
    id: 'prototype',
    step: '05',
    title: 'Prototype & Test',
    icon: '⚡',
    color: '#10B981',
    description:
      'Interactive prototypes in Figma or Framer are used for moderated usability sessions. I iterate based on findings until task completion rates meet our success criteria.',
    deliverables: ['Clickable Prototype', 'Moderated Usability Testing', 'SUS Score Measurement', 'Iteration Report'],
  },
  {
    id: 'handoff',
    step: '06',
    title: 'Handoff & Results',
    icon: '🚀',
    color: '#EC4899',
    description:
      'Clean developer handoff via Figma Inspect with annotated specs, design tokens, and component documentation. I stay engaged through engineering to ensure pixel-perfect implementation.',
    deliverables: ['Annotated Figma Specs', 'Design Token Export', 'Storybook Contributions', 'Post-Launch Analytics Review'],
  },
];

export default function CaseStudies() {
  const [openId, setOpenId] = useState('research');

  return (
    <section id="casestudies" className="section-padding relative" aria-label="UX Process section">
      <div className="container-custom">
        {/* Header */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold tracking-widest uppercase">
            Process
          </span>
          <h2 className="font-heading text-4xl sm:text-5xl font-bold mt-3 text-white">
            My UX Design Process
          </h2>
          <p className="text-muted mt-4 max-w-lg mx-auto text-base">
            Research-led, pixel-perfect, and shipped on time. Here's how I approach every project.
          </p>
        </motion.div>

        {/* Accordion process steps */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="space-y-3"
        >
          {process.map((step) => (
            <motion.div key={step.id} variants={staggerItem}>
              <GlassCard
                hover={false}
                className={`overflow-hidden transition-all duration-300 cursor-pointer
                  ${openId === step.id ? 'border-white/15 shadow-glow-sm' : 'hover:border-white/10'}`}
                onClick={() => setOpenId(openId === step.id ? null : step.id)}
              >
                {/* Header row */}
                <div className="flex items-center gap-4 p-5">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0"
                    style={{ background: `${step.color}18` }}
                  >
                    {step.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono text-muted">{step.step}</span>
                      <h3 className="font-heading text-base font-semibold text-white">
                        {step.title}
                      </h3>
                    </div>
                  </div>
                  <motion.div
                    animate={{ rotate: openId === step.id ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="text-muted flex-shrink-0"
                  >
                    <FiChevronDown size={18} />
                  </motion.div>
                </div>

                {/* Expandable content */}
                <AnimatePresence>
                  {openId === step.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 border-t border-white/5">
                        <p className="text-muted text-sm leading-relaxed mt-4">
                          {step.description}
                        </p>
                        <div className="mt-4">
                          <p className="text-xs text-muted uppercase tracking-wider font-semibold mb-2">
                            Deliverables
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {step.deliverables.map((d) => (
                              <span
                                key={d}
                                className="text-xs px-2.5 py-1 rounded-full border text-sm"
                                style={{
                                  background: `${step.color}12`,
                                  borderColor: `${step.color}30`,
                                  color: step.color,
                                }}
                              >
                                {d}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

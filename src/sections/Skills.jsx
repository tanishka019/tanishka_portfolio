// src/sections/Skills.jsx — Minecraft Tech Stack Edition
import { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';

// react-icons — only what we actually need
import { FaReact, FaHtml5, FaCss3Alt, FaPython } from 'react-icons/fa';
import {
  SiJavascript, SiBootstrap, SiMysql,
  SiPandas, SiNumpy, SiCanva,
} from 'react-icons/si';
import { TbBrandCpp, TbChartHistogram } from 'react-icons/tb';
import { FiCode, FiDatabase } from 'react-icons/fi';
import { AiOutlineFileExcel } from 'react-icons/ai';
import { VscGraph } from 'react-icons/vsc';

import { skills, toolCategories } from '../data/skills';
import ProgressBar from '../components/ui/ProgressBar';
import ScrollReveal from '../components/ui/ScrollReveal';
import { staggerContainer, staggerItem } from '../utils/animations';

/* ── Icon lookup — maps string names from data → real components ── */
const iconMap = {
  TbLetterC:           FiCode,
  TbLetterCPlus:       TbBrandCpp,
  FaPython:            FaPython,
  FaHtml5:             FaHtml5,
  FaCss3Alt:           FaCss3Alt,
  SiJavascript:        SiJavascript,
  FaReact:             FaReact,
  SiBootstrap:         SiBootstrap,
  SiPandas:            SiPandas,
  SiNumpy:             SiNumpy,
  SiPlotly:            TbChartHistogram,   // fallback for Matplotlib/Seaborn
  SiMysql:             SiMysql,
  SiCanva:             SiCanva,
  SiMicrosoftoffice:   AiOutlineFileExcel,
};

/* ── Category accent colors ─────────────────────────────────────── */
const CAT_COLOR = {
  'All':              '#44DFFF',
  'Languages':        '#44DFFF',
  'Web Dev':          '#5CDB6F',
  'Python Libraries': '#FFAC1C',
  'Database':         '#61DAFB',
  'Other':            '#EC4899',
};

/* ── Skill card ─────────────────────────────────────────────────── */
function SkillCard({ skill, index }) {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const Icon   = iconMap[skill.icon];
  const accent = skill.color;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40, scale: 0.9 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{
        delay:    index * 0.06,
        duration: 0.5,
        ease:     [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
    >
      <motion.div
        className="relative p-4 sm:p-5 group h-full flex flex-col"
        style={{
          background: '#0f0f0f',
          border:     `2px solid ${accent}28`,
          boxShadow: `
            inset -3px -3px 0 rgba(0,0,0,0.7),
            inset 3px 3px 0 rgba(255,255,255,0.05)
          `,
        }}
        whileHover={{
          boxShadow: `
            inset -3px -3px 0 rgba(0,0,0,0.65),
            inset 3px 3px 0 rgba(255,255,255,0.08),
            0 0 24px ${accent}40
          `,
          borderColor: `${accent}66`,
        }}
        transition={{ duration: 0.25 }}
      >
        {/* Icon block */}
        <motion.div
          className="w-14 h-14 flex items-center justify-center mb-4"
          style={{
            background: `${accent}15`,
            border:     `1px solid ${accent}30`,
            boxShadow:  'inset -2px -2px 0 rgba(0,0,0,0.5)',
          }}
          whileHover={{ scale: 1.12 }}
          transition={{ type: 'spring', stiffness: 300 }}
        >
          {Icon
            ? <Icon size={28} style={{ color: accent }} />
            : <span style={{ color: accent, fontSize: 22, fontWeight: 700, fontFamily: 'monospace' }}>
                {skill.name.slice(0, 2)}
              </span>
          }
        </motion.div>

        {/* Name + level */}
        <div className="flex items-center justify-between mb-1.5">
          <h3 className="font-body font-semibold text-sm text-white leading-snug">{skill.name}</h3>
          <motion.span
            className="font-pixel text-xs"
            style={{ color: accent }}
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 2.5, repeat: Infinity, delay: index * 0.1 }}
          >
            {skill.level}%
          </motion.span>
        </div>

        <p className="font-pixel text-[11px] text-white/40 mb-3">{skill.category}</p>

        {/* XP-style progress bar */}
        <div className="mt-auto">
          <div
            className="h-2.5 w-full relative overflow-hidden"
            style={{
              background: 'rgba(0,0,0,0.55)',
              border:     '1px solid rgba(255,255,255,0.06)',
              boxShadow:  'inset 0 2px 0 rgba(0,0,0,0.4)',
            }}
          >
            <motion.div
              className="absolute inset-y-0 left-0"
              initial={{ width: 0 }}
              animate={inView ? { width: `${skill.level}%` } : {}}
              transition={{ delay: index * 0.06 + 0.3, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              style={{
                background: `linear-gradient(90deg, ${accent}99, ${accent})`,
                boxShadow:  `0 0 8px ${accent}80`,
                borderRight: `2px solid ${accent}`,
              }}
            />
            {/* Segment marks */}
            {[2,4,6,8].map(n => (
              <div
                key={n}
                className="absolute inset-y-0 w-px"
                style={{ left: `${n * 10}%`, background: 'rgba(0,0,0,0.3)' }}
              />
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ═══ Main Skills Section ═══════════════════════════════════════ */
export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered =
    activeCategory === 'All'
      ? skills
      : skills.filter((s) => s.category === activeCategory);

  const catColor = CAT_COLOR[activeCategory] ?? '#44DFFF';

  return (
    <section id="skills" className="section-padding relative overflow-hidden" aria-label="Skills section">
      {/* Pixel grid bg */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.025]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(68,223,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(68,223,255,1) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      <div className="container-custom relative z-10">

        {/* ── Header ─────────────────────────────────────── */}
        <ScrollReveal variant="flipUp" className="text-center mb-12">
          <span className="font-pixel text-sm sm:text-base tracking-wider" style={{ color: '#5CDB6F' }}>
            ▶ Tech Stack
          </span>
          <h2 className="font-mc mt-4 text-white" style={{ fontSize: 'clamp(16px, 3vw, 34px)' }}>
            My <span style={{ color: '#44DFFF' }}>Toolkit</span>
          </h2>
          <p className="text-white/40 mt-4 max-w-md mx-auto text-sm font-body">
            The languages, frameworks, and tools I use — honestly rated based on current skill level.
          </p>
          <motion.div
            className="mc-divider mt-5 max-w-xs mx-auto"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.7 }}
          />
        </ScrollReveal>

        {/* ── Category filter tabs ─────────────────────── */}
        <ScrollReveal variant="fadeUp" delay={0.1} className="mb-10">
          <div className="flex flex-wrap justify-center gap-2">
            {toolCategories.map((cat) => {
              const cc  = CAT_COLOR[cat] ?? '#44DFFF';
              const active = activeCategory === cat;
              return (
                <motion.button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className="font-pixel text-xs px-4 py-2.5 transition-all"
                  style={{
                    background:  active ? `${cc}20` : 'rgba(255,255,255,0.03)',
                    border:      `2px solid ${active ? cc : 'rgba(255,255,255,0.08)'}`,
                    color:        active ? cc : 'rgba(255,255,255,0.45)',
                    boxShadow:   active
                      ? `inset -2px -2px 0 rgba(0,0,0,0.5), 0 0 14px ${cc}40`
                      : 'inset -2px -2px 0 rgba(0,0,0,0.5)',
                  }}
                  whileHover={{ color: cc, borderColor: `${cc}88` }}
                  whileTap={{ scale: 0.95, x: 1, y: 1 }}
                >
                  {cat}
                </motion.button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* ── Skills grid ──────────────────────────────── */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{    opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4"
          >
            {filtered.map((skill, i) => (
              <SkillCard key={skill.id} skill={skill} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* ── XP legend ────────────────────────────────── */}
        <ScrollReveal variant="fadeUp" delay={0.2} className="mt-10 flex justify-center">
          <div
            className="inline-flex flex-wrap justify-center items-center gap-x-5 gap-y-2 px-4 sm:px-6 py-3 max-w-full"
            style={{
              background: 'rgba(0,0,0,0.3)',
              border:     '1px solid rgba(255,255,255,0.07)',
              boxShadow:  'inset -2px -2px 0 rgba(0,0,0,0.4)',
            }}
          >
            {[
              { range: '80–100%', color: '#5CDB6F', label: 'Comfortable' },
              { range: '60–79%',  color: '#FFAC1C', label: 'Learning'    },
              { range: '< 60%',   color: '#FF4444', label: 'Beginner'    },
            ].map(({ range, color, label }) => (
              <div key={label} className="flex items-center gap-2">
                <div className="w-3 h-3" style={{ background: color, boxShadow: `0 0 6px ${color}` }} />
                <span className="font-pixel text-xs text-white/55">{range} · {label}</span>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

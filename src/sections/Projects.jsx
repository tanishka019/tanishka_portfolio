// src/sections/Projects.jsx — Minecraft 3D Card Edition + Enhanced Animations
import { useRef, useState } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { FiExternalLink, FiGithub, FiBookOpen } from 'react-icons/fi';
import { projects } from '../data/projects';
import ProjectModal from '../modals/ProjectModal';
import { CardContainer, CardBody, CardItem } from '../components/ui/3d-card-effect';

/* ── Unsplash images per project ───────────────────── */
const PROJECT_IMAGES = [
  'https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1547658719-da2b51169166?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?q=80&w=800&auto=format&fit=crop',
];

/* ── Minecraft material colors per project ─────────── */
const MC_COLORS = {
  '#6C63FF': { border: '#44DFFF', glow: 'rgba(68,223,255,0.3)',  label: '💎 Diamond',  bg: 'rgba(68,223,255,0.06)'  },
  '#10B981': { border: '#5CDB6F', glow: 'rgba(92,219,111,0.3)',  label: '🌿 Emerald',  bg: 'rgba(92,219,111,0.06)'  },
  '#F59E0B': { border: '#FFAC1C', glow: 'rgba(255,172,28,0.3)',  label: '⭐ Gold',     bg: 'rgba(255,172,28,0.06)'  },
  '#EC4899': { border: '#FF4444', glow: 'rgba(255,68,68,0.25)',  label: '💥 Redstone', bg: 'rgba(255,68,68,0.06)'   },
};

/* ── Floating diamond particle ──────────────────────── */
function FloatingDiamond({ x, y, delay, size = 6, color = '#44DFFF' }) {
  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{
        left: `${x}%`, top: `${y}%`,
        width: size, height: size,
        background: color,
        opacity: 0,
        rotate: 45,
      }}
      animate={{
        y:       [0, -40, -80],
        x:       [0, Math.sin(delay * 3) * 20, 0],
        opacity: [0, 0.7, 0],
        scale:   [1, 1.4, 0.3],
      }}
      transition={{ duration: 4, delay, repeat: Infinity, ease: 'easeOut' }}
    />
  );
}

/* ── Section header with animated letter drop-in ───── */
function SectionTitle({ children, color = '#44DFFF', sub }) {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true });

  const words = children.split(' ');
  return (
    <div ref={ref} className="text-center mb-16">
      <motion.p
        className="font-pixel text-xs mb-4"
        style={{ color: '#5CDB6F' }}
        initial={{ opacity: 0, y: -10 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
      >
        ▶ Featured Work
      </motion.p>
      <h2
        className="font-mc text-white"
        style={{ fontSize: 'clamp(16px, 3vw, 34px)' }}
      >
        {words.map((word, wi) => (
          <span key={wi} className="inline-block mr-3">
            {word.split('').map((char, ci) => (
              <motion.span
                key={ci}
                className="inline-block"
                style={word === 'Inventory' ? { color } : {}}
                initial={{ opacity: 0, y: 20, rotate: -5 }}
                animate={inView ? { opacity: 1, y: 0, rotate: 0 } : {}}
                transition={{
                  delay: wi * 0.12 + ci * 0.04,
                  duration: 0.4,
                  type: 'spring',
                  stiffness: 300,
                  damping: 20,
                }}
              >
                {char}
              </motion.span>
            ))}
          </span>
        ))}
      </h2>
      {sub && (
        <motion.p
          className="text-white/40 mt-4 max-w-lg mx-auto text-sm font-body"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          {sub}
        </motion.p>
      )}
      <motion.div
        className="mc-divider mt-5 max-w-xs mx-auto"
        initial={{ scaleX: 0 }}
        animate={inView ? { scaleX: 1 } : {}}
        transition={{ delay: 0.9, duration: 0.7 }}
      />
    </div>
  );
}

/* ── Individual 3D Project Card ─────────────────────── */
function ProjectCard3D({ project, index, onClick }) {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const img    = PROJECT_IMAGES[index % PROJECT_IMAGES.length];
  const mc     = MC_COLORS[project.color] ?? MC_COLORS['#6C63FF'];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60, scale: 0.92 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{
        delay:    index * 0.15,
        duration: 0.7,
        ease:     [0.22, 1, 0.36, 1],
      }}
    >
      <CardContainer containerClassName="py-0 w-full h-full">
        <CardBody
          className="relative w-full group cursor-pointer"
          style={{
            border:     `2px solid ${mc.border}44`,
            background: '#0f0f0f',
            boxShadow: `
              inset -3px -3px 0 0 rgba(0,0,0,0.7),
              inset 3px 3px 0 0 rgba(255,255,255,0.05),
              0 0 0 1px rgba(0,0,0,0.8)
            `,
          }}
        >
          {/* ── Image ─────────────────────────────── */}
          <CardItem translateZ={60} className="w-full block overflow-hidden">
            <div className="relative w-full h-48 overflow-hidden">
              <motion.img
                src={img}
                alt={project.title}
                className="w-full h-full object-cover"
                whileHover={{ scale: 1.08 }}
                transition={{ duration: 0.5 }}
              />
              {/* Pixel grid */}
              <div
                className="absolute inset-0 opacity-[0.07] pointer-events-none"
                style={{
                  backgroundImage:
                    'linear-gradient(rgba(68,223,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(68,223,255,1) 1px, transparent 1px)',
                  backgroundSize: '16px 16px',
                }}
              />
              {/* Shimmer on hover */}
              <motion.div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: `linear-gradient(135deg, ${mc.border}18 0%, transparent 60%)`,
                }}
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              />
              {/* Category badge */}
              <CardItem translateZ={90} className="absolute top-3 left-3">
                <motion.span
                  className="font-pixel text-[9px] px-2 py-1 block"
                  style={{
                    background: mc.bg,
                    border:     `1px solid ${mc.border}88`,
                    color:       mc.border,
                    boxShadow:  'inset -2px -2px 0 rgba(0,0,0,0.5)',
                  }}
                  whileHover={{ scale: 1.08, boxShadow: `0 0 12px ${mc.glow}` }}
                >
                  {mc.label}
                </motion.span>
              </CardItem>
              {/* Year */}
              <CardItem translateZ={70} className="absolute top-3 right-3">
                <span className="font-pixel text-[9px] text-white/40">{project.year}</span>
              </CardItem>
            </div>
          </CardItem>

          {/* ── Card content ─────────────────────── */}
          <div className="p-5">
            <CardItem translateZ={55} className="w-full">
              <h3
                className="font-mc text-[11px] sm:text-[13px] leading-relaxed mb-0.5"
                style={{ color: mc.border }}
              >
                {project.title}
              </h3>
              <p className="font-pixel text-[9px] text-white/35 mb-3">{project.subtitle}</p>
            </CardItem>

            <CardItem translateZ={40} className="w-full">
              <p className="text-white/50 text-xs leading-relaxed line-clamp-2 font-body mb-4">
                {project.description}
              </p>
            </CardItem>

            {/* Tags */}
            <CardItem translateZ={35} className="w-full">
              <div className="flex flex-wrap gap-1.5 mb-5">
                {project.tags.slice(0, 3).map((tag) => (
                  <motion.span
                    key={tag}
                    className="font-pixel text-[9px] px-2 py-0.5"
                    style={{
                      background: 'rgba(255,255,255,0.04)',
                      border:     '1px solid rgba(255,255,255,0.09)',
                      color:      'rgba(255,255,255,0.40)',
                      boxShadow:  'inset -1px -1px 0 rgba(0,0,0,0.4)',
                    }}
                    whileHover={{ color: mc.border, borderColor: `${mc.border}55` }}
                  >
                    {tag}
                  </motion.span>
                ))}
              </div>
            </CardItem>

            {/* XP bar */}
            <CardItem translateZ={30} className="w-full mb-5">
              <div className="flex items-center gap-2">
                <span className="font-pixel text-[9px] text-white/25 shrink-0">XP</span>
                <div className="xp-bar flex-1">
                  <motion.div
                    className="xp-fill"
                    initial={{ width: 0 }}
                    animate={inView ? { width: `${60 + (index * 12) % 40}%` } : {}}
                    transition={{ delay: index * 0.15 + 0.5, duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>
                <span className="font-pixel text-[9px] shrink-0" style={{ color: mc.border }}>
                  LVL {index + 1}
                </span>
              </div>
            </CardItem>

            {/* Buttons */}
            <div className="flex items-center justify-between">
              <CardItem translateZ={20} className="flex gap-2">
                {[
                  { icon: FiExternalLink, label: 'Live', href: project.liveUrl },
                  { icon: FiGithub,       label: 'Git',  href: project.githubUrl },
                ].map(({ icon: Icon, label, href }) => (
                  <motion.button
                    key={label}
                    onClick={(e) => { e.stopPropagation(); window.open(href, '_blank'); }}
                    className="flex items-center gap-1 font-pixel text-[9px] px-2 py-1.5"
                    style={{
                      background: 'rgba(255,255,255,0.04)',
                      border:     '1px solid rgba(255,255,255,0.09)',
                      color:      'rgba(255,255,255,0.40)',
                      boxShadow:  'inset -1px -1px 0 rgba(0,0,0,0.5)',
                    }}
                    whileHover={{
                      background: 'rgba(255,255,255,0.08)',
                      color: '#fff',
                      y: -1,
                    }}
                    whileTap={{ scale: 0.95, y: 1 }}
                  >
                    <Icon size={10} /> {label}
                  </motion.button>
                ))}
              </CardItem>

              <CardItem translateZ={20}>
                <motion.button
                  onClick={(e) => { e.stopPropagation(); onClick(project); }}
                  className="flex items-center gap-1 font-pixel text-[9px] px-3 py-1.5"
                  style={{
                    background: mc.bg,
                    border:     `1px solid ${mc.border}55`,
                    color:       mc.border,
                    boxShadow:  `inset -2px -2px 0 rgba(0,0,0,0.5), inset 2px 2px 0 rgba(255,255,255,0.08)`,
                  }}
                  whileHover={{
                    boxShadow: `inset -2px -2px 0 rgba(0,0,0,0.5), 0 0 16px ${mc.glow}`,
                    scale: 1.05,
                  }}
                  whileTap={{ scale: 0.95, x: 2, y: 2, boxShadow: 'inset 2px 2px 0 rgba(0,0,0,0.5)' }}
                >
                  <FiBookOpen size={10} /> Study ▶
                </motion.button>
              </CardItem>
            </div>
          </div>

          {/* Hover border glow */}
          <motion.div
            className="absolute inset-0 pointer-events-none"
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            transition={{ duration: 0.25 }}
            style={{
              boxShadow: `inset 0 0 0 1px ${mc.border}44, 0 0 35px ${mc.glow}`,
            }}
          />
        </CardBody>
      </CardContainer>
    </motion.div>
  );
}

/* ═══ Main Projects Section ════════════════════════ */
export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section
      id="projects"
      className="section-padding relative overflow-hidden"
      aria-label="Projects section"
    >
      {/* Floating diamond particles */}
      {[
        { x: 5,  y: 25, delay: 0,   size: 5,  color: '#44DFFF' },
        { x: 92, y: 10, delay: 1.2, size: 7,  color: '#5CDB6F' },
        { x: 48, y: 60, delay: 0.6, size: 4,  color: '#FFAC1C' },
        { x: 80, y: 80, delay: 2.1, size: 6,  color: '#44DFFF' },
        { x: 15, y: 70, delay: 1.7, size: 5,  color: '#FF4444' },
        { x: 65, y: 30, delay: 0.3, size: 8,  color: '#5CDB6F' },
        { x: 35, y: 90, delay: 2.8, size: 4,  color: '#44DFFF' },
      ].map((p, i) => <FloatingDiamond key={i} {...p} />)}

      {/* Background scanline effect */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.02]"
        style={{
          backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(68,223,255,0.5) 2px, rgba(68,223,255,0.5) 4px)',
          backgroundSize: '100% 4px',
        }}
      />

      <div className="container-custom relative z-10">
        <SectionTitle
          color="#44DFFF"
          sub="A curated selection of projects — each one crafted like rare Minecraft drops."
        >
          My Inventory
        </SectionTitle>

        {/* 3D Card grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <ProjectCard3D
              key={project.id}
              project={project}
              index={i}
              onClick={setSelectedProject}
            />
          ))}
        </div>

        {/* View all — animated entrance */}
        <motion.div
          className="text-center mt-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <motion.button
            className="btn-mc btn-mc-diamond font-pixel text-[10px] px-8 py-3.5 inline-flex items-center gap-2"
            onClick={() => window.open('#', '_blank')}
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97, y: 1 }}
          >
            <span>▶ View All on Behance</span>
            <motion.span
              animate={{ x: [0, 4, 0] }}
              transition={{ duration: 1.2, repeat: Infinity }}
            >↗</motion.span>
          </motion.button>
        </motion.div>
      </div>

      {/* Project modal */}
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

// src/sections/About.jsx — Minecraft Character Profile + Word-Glow Bio
import { useRef, useState, useEffect } from 'react';
import {
  motion,
  useInView,
  useScroll,
  useTransform,
  useSpring,
} from 'framer-motion';
import ScrollReveal from '../components/ui/ScrollReveal';

/* ─── Real honest bio ───────────────────────────────── */
const BIO =
  "I'm Tanishka — a passionate, self-taught designer who loves creating beautiful things. " +
  "I'm just getting started, with 2 websites built and a whole world of possibilities ahead. " +
  "Every project teaches me something new, and I bring creativity, curiosity, and a lot of " +
  "enthusiasm to everything I make. Think of me as a Minecraft player in creative mode — " +
  "always building, always experimenting, never stopping.";

const STATS = [
  { label: 'Websites Built',  value: 2,   max: 10,  color: '#44DFFF', icon: '🌐' },
  { label: 'Creativity',      value: 90,  max: 100, color: '#5CDB6F', icon: '🎨' },
  { label: 'Dedication',      value: 85,  max: 100, color: '#FFAC1C', icon: '⚡' },
  { label: 'Design Eye',      value: 75,  max: 100, color: '#EC4899', icon: '👁' },
];

const ACHIEVEMENTS = [
  { icon: '🏆', title: 'First Website Shipped',   desc: 'Built and deployed a real website',      unlocked: true  },
  { icon: '🏆', title: 'Second Website Crafted',  desc: 'Leveled up skills on project #2',        unlocked: true  },
  { icon: '🔒', title: 'Design Pro',              desc: 'Complete 10 projects to unlock',         unlocked: false },
  { icon: '🔒', title: 'Open Source Hero',        desc: 'Push a public repo to unlock',           unlocked: false },
];

const SKILLS = [
  { name: 'HTML',   icon: '🔷', level: 3 },
  { name: 'CSS',    icon: '🎨', level: 3 },
  { name: 'Figma',  icon: '🖊',  level: 2 },
  { name: 'React',  icon: '⚛️',  level: 2 },
  { name: 'Canva',  icon: '🖼',  level: 4 },
  { name: 'JS',     icon: '📜', level: 1 },
  { name: 'Git',    icon: '🌿', level: 1 },
  { name: 'UI/UX',  icon: '💎', level: 2 },
];

/* ─── Glow-on-scroll word-by-word paragraph ────────── */
function AnimatedBio({ text, accentColor = '#44DFFF' }) {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const words  = text.split(' ');

  // Highlight every ~8th word in accent color
  const isAccent = (i) => [4, 12, 20, 28, 35, 42].includes(i);

  return (
    <p
      ref={ref}
      className="font-body text-sm leading-8 text-white/50"
      style={{ wordSpacing: '2px' }}
    >
      {words.map((word, i) => (
        <motion.span
          key={i}
          className="inline-block mr-[5px]"
          initial={{ opacity: 0.15, y: 8 }}
          animate={
            inView
              ? {
                  opacity: 1,
                  y: 0,
                  color: isAccent(i) ? accentColor : 'rgba(255,255,255,0.72)',
                }
              : {}
          }
          transition={{
            delay:    i * 0.028,
            duration: 0.5,
            ease:     'easeOut',
          }}
        >
          {word}
        </motion.span>
      ))}
    </p>
  );
}

/* ─── Animated stat bar ─────────────────────────────── */
function StatBar({ stat, index }) {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const [w, setW] = useState(0);

  useEffect(() => {
    if (inView) setTimeout(() => setW((stat.value / stat.max) * 100), index * 120 + 250);
  }, [inView, stat, index]);

  return (
    <motion.div
      ref={ref}
      className="space-y-1.5"
      initial={{ opacity: 0, x: -24 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="flex justify-between">
        <span className="font-pixel text-xs sm:text-sm text-white/80">
          {stat.icon} {stat.label}
        </span>
        <span className="font-pixel text-xs sm:text-sm" style={{ color: stat.color }}>
          {stat.value}/{stat.max}
        </span>
      </div>
      <div
        className="h-3 w-full relative overflow-hidden"
        style={{
          background: 'rgba(0,0,0,0.55)',
          border: '1px solid rgba(255,255,255,0.07)',
          boxShadow: 'inset 0 2px 0 rgba(0,0,0,0.5)',
        }}
      >
        <motion.div
          className="absolute inset-y-0 left-0"
          initial={{ width: 0 }}
          animate={{ width: `${w}%` }}
          transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
          style={{
            background: `linear-gradient(90deg, ${stat.color}aa, ${stat.color})`,
            boxShadow:  `0 0 10px ${stat.color}80`,
            borderRight:`2px solid ${stat.color}`,
          }}
        />
        {/* Segment marks */}
        {Array.from({ length: 9 }).map((_, i) => (
          <div
            key={i}
            className="absolute inset-y-0 w-px"
            style={{ left: `${(i + 1) * 10}%`, background: 'rgba(0,0,0,0.35)' }}
          />
        ))}
      </div>
    </motion.div>
  );
}

/* ─── Achievement row ───────────────────────────────── */
function AchievementRow({ ach, index }) {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true });
  return (
    <motion.div
      ref={ref}
      className="flex items-start gap-3 p-3"
      initial={{ opacity: 0, x: 28 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay: index * 0.14, duration: 0.5, ease: 'easeOut' }}
      style={{
        background: ach.unlocked ? 'rgba(68,223,255,0.04)' : 'rgba(0,0,0,0.18)',
        border:     `1px solid ${ach.unlocked ? 'rgba(68,223,255,0.18)' : 'rgba(255,255,255,0.04)'}`,
        boxShadow:  'inset -2px -2px 0 rgba(0,0,0,0.4), inset 2px 2px 0 rgba(255,255,255,0.04)',
      }}
    >
      <span className={`text-xl mt-0.5 ${!ach.unlocked && 'grayscale opacity-50'}`}>
        {ach.icon}
      </span>
      <div className="flex-1 min-w-0">
        <p
          className="font-pixel text-xs sm:text-sm leading-snug"
          style={{ color: ach.unlocked ? '#44DFFF' : 'rgba(255,255,255,0.55)' }}
        >
          {ach.title}
        </p>
        <p className="text-xs text-white/55 mt-1 font-body">{ach.desc}</p>
      </div>
      {ach.unlocked && (
        <motion.span
          className="font-pixel text-xs self-center"
          style={{ color: '#5CDB6F' }}
          animate={{ opacity: [1, 0.3, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          ✓
        </motion.span>
      )}
    </motion.div>
  );
}

/* ─── Skill inventory slot ──────────────────────────── */
function SkillSlot({ skill, index }) {
  const ref       = useRef(null);
  const inView    = useInView(ref, { once: true });
  const tierColor = skill.level >= 4 ? '#5CDB6F' : skill.level >= 2 ? '#FFAC1C' : '#FF4444';

  return (
    <motion.div
      ref={ref}
      className="inv-slot !aspect-auto flex-col items-stretch justify-between gap-2.5 p-3 min-h-[96px]"
      style={{
        background:  '#171a22',
        borderColor: `${tierColor}44`,
      }}
      initial={{ opacity: 0, scale: 0.85, y: 18 }}
      animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
      transition={{ delay: index * 0.06, duration: 0.4, type: 'spring', stiffness: 280, damping: 18 }}
      whileHover={{ y: -2, borderColor: tierColor, boxShadow: `0 0 16px ${tierColor}33` }}
      title={`${skill.name} — Level ${skill.level}/5`}
    >
      <div className="flex items-center justify-between gap-2 w-full">
        <span className="text-2xl leading-none">{skill.icon}</span>
        <span
          className="font-pixel text-xs sm:text-sm leading-none px-1.5 py-0.5"
          style={{
            color:      tierColor,
            background: `${tierColor}18`,
            border:     `1px solid ${tierColor}44`,
          }}
        >
          {skill.level}/5
        </span>
      </div>

      <span className="font-pixel text-base sm:text-lg text-white/95 leading-none tracking-wide text-left w-full">
        {skill.name}
      </span>

      <div
        className="w-full h-2 overflow-hidden"
        style={{
          background: '#0b0c10',
          border:     '1px solid rgba(255,255,255,0.14)',
          boxShadow:  'inset 0 1px 0 rgba(0,0,0,0.8)',
        }}
      >
        <div
          className="h-full"
          style={{
            width:      `${(skill.level / 5) * 100}%`,
            background: tierColor,
            boxShadow:  `0 0 8px ${tierColor}80`,
          }}
        />
      </div>
    </motion.div>
  );
}

/* ─── Floating pixel ────────────────────────────────── */
function FloatingPixel({ x, y, delay, color = '#44DFFF', size = 4 }) {
  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{ left: `${x}%`, top: `${y}%`, width: size, height: size, background: color, opacity: 0 }}
      animate={{ y: [0, -40, -80], opacity: [0, 0.65, 0], scale: [1, 1.5, 0.3] }}
      transition={{ duration: 3.5, delay, repeat: Infinity, ease: 'easeOut' }}
    />
  );
}

/* ═══ MAIN ABOUT SECTION ══════════════════════════════ */
export default function About() {
  const sectionRef = useRef(null);
  const [blink, setBlink] = useState(true);

  useEffect(() => {
    const t = setInterval(() => setBlink(b => !b), 530);
    return () => clearInterval(t);
  }, []);

  /* Parallax on character image */
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="section-padding relative overflow-hidden"
      aria-label="About Tanishka"
    >
      {/* Ambient floating pixels */}
      {[
        { x: 6,  y: 18, delay: 0,   color: '#44DFFF' },
        { x: 87, y: 12, delay: 0.9, color: '#5CDB6F' },
        { x: 52, y: 65, delay: 1.6, color: '#FFAC1C' },
        { x: 22, y: 78, delay: 2.3, color: '#44DFFF' },
        { x: 74, y: 52, delay: 0.5, color: '#5CDB6F' },
        { x: 91, y: 72, delay: 1.3, color: '#FFAC1C', size: 6 },
      ].map((p, i) => <FloatingPixel key={i} {...p} />)}

      <div className="container-custom relative z-10">

        {/* ── Section heading ────────────────────────────── */}
        <ScrollReveal variant="flipUp" className="text-center mb-14">
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="font-pixel text-xs text-white/25">[ </span>
            <span className="font-pixel text-sm" style={{ color: '#5CDB6F' }}>PLAYER PROFILE</span>
            <motion.span
              className="font-pixel text-sm ml-0.5"
              style={{ color: '#5CDB6F' }}
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 1.06, repeat: Infinity }}
            >_</motion.span>
            <span className="font-pixel text-xs text-white/25"> ]</span>
          </div>
          <h2 className="font-mc text-white" style={{ fontSize: 'clamp(18px, 3.5vw, 40px)' }}>
            About <span style={{ color: '#44DFFF' }}>Me</span>
          </h2>
          <motion.div
            className="mc-divider mt-5 max-w-xs mx-auto"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.7 }}
          />
        </ScrollReveal>

        {/* ══════════ Two-column layout ══════════════════ */}
        <div className="grid lg:grid-cols-[300px_1fr] gap-10 items-start">

          {/* ── LEFT: Character card with parallax ──────── */}
          <ScrollReveal variant="fadeLeft">
            <motion.div
              className="relative overflow-hidden"
              style={{
                background:  'linear-gradient(160deg, #111 0%, #0b1818 100%)',
                border:      '2px solid rgba(68,223,255,0.22)',
                boxShadow:   `
                  inset -4px -4px 0 rgba(0,0,0,0.65),
                  inset 4px 4px 0 rgba(255,255,255,0.05),
                  0 0 40px rgba(68,223,255,0.07)
                `,
              }}
              whileHover={{
                boxShadow: `inset -4px -4px 0 rgba(0,0,0,0.65), inset 4px 4px 0 rgba(255,255,255,0.08), 0 0 60px rgba(68,223,255,0.18)`,
              }}
              transition={{ duration: 0.3 }}
            >
              {/* Header bar */}
              <div
                className="px-4 py-2.5 flex items-center justify-between"
                style={{
                  background:   'rgba(68,223,255,0.07)',
                  borderBottom: '1px solid rgba(68,223,255,0.14)',
                }}
              >
                <span className="font-pixel text-xs sm:text-sm" style={{ color: '#44DFFF' }}>PLAYER INFO</span>
                <div className="flex items-center gap-1.5">
                  <motion.span
                    className="w-2 h-2"
                    style={{ background: '#5CDB6F', display: 'block' }}
                    animate={{ boxShadow: ['0 0 4px #5CDB6F', '0 0 10px #5CDB6F', '0 0 4px #5CDB6F'] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                  <span className="font-pixel text-xs text-white/70">ONLINE</span>
                </div>
              </div>

              {/* Character image — parallax */}
              <div className="relative flex justify-center pt-6 pb-2 overflow-hidden">
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 60%, rgba(68,223,255,0.10) 0%, transparent 70%)' }}
                />
                <motion.img
                  src="/mc-profile.png"
                  alt="Tanishka Minecraft Character"
                  className="relative z-10 h-52 object-contain"
                  style={{ imageRendering: 'pixelated', y: imgY }}
                  whileHover={{ scale: 1.04 }}
                  transition={{ type: 'spring', stiffness: 200 }}
                />
              </div>

              {/* Name + level */}
              <div className="px-4 py-3" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <p className="font-pixel text-sm sm:text-base" style={{ color: '#44DFFF' }}>TANISHKA_D</p>
                    <p className="font-pixel text-xs text-white/65 mt-1">🎮 Gamemode: CREATIVE</p>
                  </div>
                  <motion.div
                    className="flex flex-col items-center justify-center w-12 h-12"
                    style={{
                      background: 'rgba(255,172,28,0.13)',
                      border:     '2px solid rgba(255,172,28,0.35)',
                      boxShadow:  'inset -2px -2px 0 rgba(0,0,0,0.5)',
                    }}
                    animate={{ borderColor: ['rgba(255,172,28,0.35)', 'rgba(255,172,28,0.75)', 'rgba(255,172,28,0.35)'] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <span className="font-pixel text-[11px] text-white/65 leading-none">LVL</span>
                    <span className="font-pixel text-base leading-none mt-0.5" style={{ color: '#FFAC1C' }}>1</span>
                  </motion.div>
                </div>
                {/* Stat bars */}
                <div className="space-y-3">
                  {STATS.map((s, i) => <StatBar key={s.label} stat={s} index={i} />)}
                </div>
              </div>
            </motion.div>
          </ScrollReveal>

          {/* ── RIGHT: Bio + achievements + skills ──────── */}
          <div className="space-y-6">

            {/* ── BIO PARAGRAPH ────────────────────────── */}
            <ScrollReveal variant="blur" delay={0.1}>
              <div
                className="p-6 relative overflow-hidden"
                style={{
                  background:  'rgba(68,223,255,0.03)',
                  border:      '2px solid rgba(68,223,255,0.14)',
                  boxShadow:   'inset -3px -3px 0 rgba(0,0,0,0.5), inset 3px 3px 0 rgba(255,255,255,0.04)',
                }}
              >
                {/* Panel header */}
                <div className="flex items-center gap-2 mb-4">
                  <span className="font-pixel text-xs sm:text-sm" style={{ color: '#44DFFF' }}>
                    📖 BIO
                  </span>
                  <div className="flex-1 h-px" style={{ background: 'rgba(68,223,255,0.15)' }} />
                </div>
                {/* Animated word-glow paragraph */}
                <AnimatedBio text={BIO} accentColor="#44DFFF" />
                {/* Decorative quote marks */}
                <div
                  className="absolute top-3 right-4 font-pixel text-4xl leading-none pointer-events-none select-none"
                  style={{ color: 'rgba(68,223,255,0.06)' }}
                >
                  "
                </div>
              </div>
            </ScrollReveal>

            {/* ── ACHIEVEMENTS ─────────────────────────── */}
            <ScrollReveal variant="fadeRight" delay={0.15}>
              <div>
                <div
                  className="px-4 py-2.5"
                  style={{
                    background:   'rgba(255,172,28,0.07)',
                    border:       '2px solid rgba(255,172,28,0.18)',
                    borderBottom: 'none',
                    boxShadow:    'inset -3px -3px 0 rgba(0,0,0,0.45)',
                  }}
                >
                  <span className="font-pixel text-xs sm:text-sm" style={{ color: '#FFAC1C' }}>
                    ⭐ ACHIEVEMENTS
                  </span>
                </div>
                <div
                  className="grid grid-cols-1 sm:grid-cols-2"
                  style={{ border: '2px solid rgba(255,172,28,0.12)', borderTop: 'none' }}
                >
                  {ACHIEVEMENTS.map((a, i) => <AchievementRow key={i} ach={a} index={i} />)}
                </div>
              </div>
            </ScrollReveal>

            {/* ── SKILLS INVENTORY ─────────────────────── */}
            <ScrollReveal variant="zoomIn" delay={0.2}>
              <div>
                <div
                  className="px-4 py-2.5 flex items-center justify-between gap-2"
                  style={{
                    background:   'rgba(68,223,255,0.10)',
                    border:       '2px solid rgba(68,223,255,0.30)',
                    borderBottom: 'none',
                    boxShadow:    'inset -3px -3px 0 rgba(0,0,0,0.45)',
                  }}
                >
                  <span className="font-pixel text-sm sm:text-base tracking-wider" style={{ color: '#44DFFF' }}>
                    💎 SKILLS INVENTORY
                  </span>
                  <span className="font-pixel text-xs sm:text-sm text-white/70">
                    {SKILLS.length} / {SKILLS.length} EQUIPPED
                  </span>
                </div>
                <div
                  className="p-3.5 grid grid-cols-2 sm:grid-cols-4 gap-3"
                  style={{
                    border:     '2px solid rgba(68,223,255,0.22)',
                    borderTop:  'none',
                    background: 'rgba(10,12,16,0.75)',
                  }}
                >
                  {SKILLS.map((skill, i) => <SkillSlot key={skill.name} skill={skill} index={i} />)}
                </div>
                <div className="flex flex-wrap items-center justify-center gap-4 mt-3 pb-1">
                  {[
                    { color: '#5CDB6F', label: 'Expert (4–5)'   },
                    { color: '#FFAC1C', label: 'Learning (2–3)' },
                    { color: '#FF4444', label: 'Beginner (1)'   },
                  ].map((item) => (
                    <span key={item.label} className="inline-flex items-center gap-1.5 font-pixel text-xs sm:text-sm text-white/75">
                      <span
                        className="w-2.5 h-2.5 inline-block"
                        style={{ background: item.color, boxShadow: `0 0 6px ${item.color}88` }}
                      />
                      {item.label}
                    </span>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}

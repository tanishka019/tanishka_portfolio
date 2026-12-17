// src/sections/Hero.jsx — Minecraft Edition (Touch + Mobile friendly)
import { useRef, useState, useCallback } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { PaintReveal } from '../components/ui/PaintReveal';

// BASE_IMAGE   : Minecraft Alex character (always visible)
// REVEAL_IMAGE : Alex in a tech/coding setup (revealed on hover / swipe)
const BASE_IMAGE   = '/mc-alex.png';
const REVEAL_IMAGE = '/mc-tech.png';

const BRUSH_RADIUS = 100;
const ACCENT       = '#44DFFF'; // diamond blue

// Detect coarse pointer (phone/tablet) — used to swap hint text
const IS_TOUCH = typeof window !== 'undefined'
  && window.matchMedia('(pointer: coarse)').matches;

export default function Hero() {
  const sectionRef = useRef(null);
  const [cursorPos, setCursorPos] = useState(null);

  // Spring-smoothed cursor ring for desktop
  const springConfig = { stiffness: 600, damping: 40, mass: 0.4 };
  const cx = useSpring(0, springConfig);
  const cy = useSpring(0, springConfig);

  const handleCursorPos = useCallback((pos) => {
    if (pos) { cx.set(pos.x); cy.set(pos.y); }
    setCursorPos(pos);
  }, [cx, cy]);

  // Scroll parallax + fade
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const fadeOut = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const driftUp = useTransform(scrollYProgress, [0, 1],   ['0%', '-10%']);

  const scrollToWork = () =>
    document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-[100dvh] overflow-hidden bg-[#0c0c0c]"
      aria-label="Hero — Tanishka Dhanudharmi"
    >
      {/* ══ PAINT REVEAL — full viewport ═══════════════════════ */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{ opacity: fadeOut, y: driftUp }}
      >
        <PaintReveal
          baseImage={BASE_IMAGE}
          revealImage={REVEAL_IMAGE}
          brushRadius={BRUSH_RADIUS}
          glowColor={ACCENT}
          onCursorPos={handleCursorPos}
        />
      </motion.div>

      {/* ══ DESKTOP CURSOR — Minecraft diamond ring ════════════ */}
      {cursorPos && (
        <>
          {/* Outer halo */}
          <motion.div
            className="absolute pointer-events-none z-[30] hidden md:block"
            style={{
              x: cx, y: cy,
              translateX: '-50%', translateY: '-50%',
              width:  BRUSH_RADIUS * 2 + 48,
              height: BRUSH_RADIUS * 2 + 48,
              background: `radial-gradient(circle, ${ACCENT}18 0%, transparent 70%)`,
            }}
          />
          {/* Square pixel ring */}
          <motion.div
            className="absolute pointer-events-none z-[31] hidden md:block"
            style={{
              x: cx, y: cy,
              translateX: '-50%', translateY: '-50%',
              width:  BRUSH_RADIUS * 2,
              height: BRUSH_RADIUS * 2,
              border: `2px solid ${ACCENT}99`,
              borderRadius: 0,
              boxShadow: `0 0 0 1px #000, 0 0 20px ${ACCENT}60`,
            }}
          />
          {/* Corner pixel dots */}
          {[[-1,-1],[1,-1],[-1,1],[1,1]].map(([dx,dy], i) => (
            <motion.div
              key={i}
              className="absolute pointer-events-none z-[32] hidden md:block"
              style={{
                x: cx, y: cy,
                translateX: `calc(-50% + ${dx * (BRUSH_RADIUS + 2)}px)`,
                translateY: `calc(-50% + ${dy * (BRUSH_RADIUS + 2)}px)`,
                width: 6, height: 6,
                background: ACCENT,
                boxShadow: `0 0 8px ${ACCENT}`,
                borderRadius: 0,
              }}
            />
          ))}
          {/* Centre dot */}
          <motion.div
            className="absolute pointer-events-none z-[32] hidden md:block"
            style={{
              x: cx, y: cy,
              translateX: '-50%', translateY: '-50%',
              width: 4, height: 4,
              background: ACCENT,
              borderRadius: 0,
              boxShadow: `0 0 10px ${ACCENT}`,
            }}
          />
        </>
      )}

      {/* ══ VIGNETTE ════════════════════════════════════════════ */}
      <div
        className="absolute inset-0 z-[5] pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse 80% 60% at 50% 50%,
              transparent 20%, rgba(12,12,12,0.5) 100%),
            linear-gradient(to top,
              rgba(12,12,12,0.98) 0%,
              rgba(12,12,12,0.35) 30%,
              transparent 55%),
            linear-gradient(to bottom,
              rgba(12,12,12,0.65) 0%,
              transparent 16%)
          `,
        }}
      />

      {/* ══ PIXEL GRID OVERLAY ══════════════════════════════════ */}
      <div
        className="absolute inset-0 z-[6] pointer-events-none opacity-[0.05]"
        style={{
          backgroundImage:
            'linear-gradient(#44DFFF 1px, transparent 1px), linear-gradient(90deg, #44DFFF 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      {/* ══ MOBILE TOUCH RIPPLE — appears on touch ══════════════ */}
      {cursorPos && IS_TOUCH && (
        <motion.div
          className="absolute pointer-events-none z-[30]"
          style={{
            left: cursorPos.x,
            top:  cursorPos.y,
            translateX: '-50%',
            translateY: '-50%',
          }}
          initial={{ scale: 0.5, opacity: 0.8 }}
          animate={{ scale: 2.5, opacity: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          key={`${cursorPos.x}-${cursorPos.y}`}
        >
          <div
            className="w-12 h-12 rounded-full"
            style={{
              border: `2px solid ${ACCENT}`,
              boxShadow: `0 0 16px ${ACCENT}60`,
            }}
          />
        </motion.div>
      )}

      {/* ══ HERO TEXT — bottom of hero ══════════════════════════ */}
      <motion.div
        className="absolute bottom-0 inset-x-0 z-[10] pointer-events-none select-none
                   flex flex-col items-center px-4"
        style={{
          opacity: fadeOut,
          paddingBottom: 'clamp(48px, 8vh, 80px)',
        }}
      >
        {/* Hint text — swaps for mobile */}
        <motion.p
          className="font-pixel tracking-widest mb-4 text-center"
          style={{
            color:    `${ACCENT}BB`,
            fontSize: 'clamp(9px, 2vw, 16px)',
          }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          {IS_TOUCH ? '▶ Swipe to reveal ◀' : '▶ Paint with your cursor ◀'}
        </motion.p>

        {/* TANISHKA — stroke outline, responsive size */}
        <motion.h1
          className="font-mc text-center leading-normal"
          style={{ fontSize: 'clamp(20px, 8vw, 80px)' }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <span
            style={{
              WebkitTextStroke: cursorPos
                ? `2px ${ACCENT}`
                : '1.5px rgba(255,255,255,0.5)',
              color: 'transparent',
              display: 'block',
              transition: 'all 0.35s ease',
              textShadow: cursorPos
                ? `0 0 40px ${ACCENT}50, 0 0 80px ${ACCENT}25`
                : 'none',
            }}
          >
            TANISHKA
          </span>
        </motion.h1>

        {/* DHANUDHARMI */}
        <motion.p
          className="font-mc text-center"
          style={{
            fontSize:      'clamp(9px, 3.5vw, 28px)',
            letterSpacing: '0.12em',
            marginTop:     'clamp(4px, 1vw, 10px)',
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <span
            style={{
              WebkitTextStroke: cursorPos
                ? '1.5px #5CDB6F'
                : '1px rgba(255,255,255,0.38)',
              color: 'transparent',
              display: 'block',
              transition: 'all 0.35s ease',
            }}
          >
            DHANUDHARMI
          </span>
        </motion.p>

        {/* Role badge */}
        <motion.div
          className="mt-4 font-pixel text-center px-4 py-2"
          style={{
            fontSize:   'clamp(8px, 1.8vw, 14px)',
            color:      '#5CDB6F',
            border:     '2px solid rgba(92,219,111,0.4)',
            background: 'rgba(92,219,111,0.07)',
            boxShadow:  'inset -2px -2px 0 rgba(0,0,0,0.5), inset 2px 2px 0 rgba(255,255,255,0.08)',
          }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.9, duration: 0.7 }}
        >
          UI/UX Designer · Level 99 ⚔
        </motion.div>
      </motion.div>

      {/* ══ SCROLL INDICATOR ════════════════════════════════════ */}
      <motion.button
        onClick={scrollToWork}
        className="absolute left-1/2 -translate-x-1/2 z-[20]
                   font-pixel flex flex-col items-center gap-1.5"
        style={{
          bottom:   'clamp(12px, 3vh, 20px)',
          color:    `${ACCENT}70`,
          fontSize: 'clamp(8px, 1.5vw, 11px)',
        }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.8, duration: 0.7 }}
        aria-label="Scroll to work"
      >
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
          style={{ fontSize: 'clamp(14px, 3vw, 22px)', lineHeight: 1 }}
        >
          ▼
        </motion.span>
      </motion.button>
    </section>
  );
}

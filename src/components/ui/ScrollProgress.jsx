// src/components/ui/ScrollProgress.jsx — Interactive Precision Side Ruler & Section Dock
import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion';

const SECTIONS = [
  { id: 'home',       label: 'HOME',       color: '#44DFFF' },
  { id: 'about',      label: 'ABOUT',      color: '#5CDB6F' },
  { id: 'projects',   label: 'INVENTORY',  color: '#44DFFF' },
  { id: 'skills',     label: 'SKILLS',     color: '#FFAC1C' },
  { id: 'experience', label: 'EXPERIENCE', color: '#5CDB6F' },
  { id: 'contact',    label: 'CONTACT',    color: '#FFAC1C' },
];

const RULER_WIDTH   = 60;
const TOP_OFFSET    = 76;   // clears fixed Navbar
const BOTTOM_OFFSET = 28;
const TICK_STEP_PX  = 52;   // 52px per 1% => 5200px total tick span
const TICK_SPAN_PX  = 100 * TICK_STEP_PX;
const DIGITS        = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];

function OdometerDigit({ digit }) {
  return (
    <span className="inline-block h-[1.05em] overflow-hidden align-top leading-[1.05em]">
      <span
        className="flex flex-col transition-transform duration-150 ease-out"
        style={{ transform: `translateY(-${digit * 1.05}em)` }}
      >
        {DIGITS.map((d) => (
          <span key={d} className="block h-[1.05em] leading-[1.05em]">
            {d}
          </span>
        ))}
      </span>
    </span>
  );
}

export default function ScrollProgress() {
  const railRef     = useRef(null);
  const draggingRef = useRef(false);
  const scrollTimer = useRef(null);

  const [progress, setProgress]           = useState(0);       // 0..1
  const [viewportH, setViewportH]         = useState(900);
  const [docH, setDocH]                   = useState(3600);
  const [activeIdx, setActiveIdx]         = useState(0);
  const [sectionStarts, setSectionStarts] = useState([0, 0.18, 0.36, 0.56, 0.74, 0.9]);
  const [railHover, setRailHover]         = useState(false);
  const [isDragging, setIsDragging]       = useState(false);
  const [isScrolling, setIsScrolling]     = useState(false);
  const [hoverY, setHoverY]               = useState(null);
  const [hoveredDockId, setHoveredDockId] = useState(null);

  const syncMetrics = useCallback(() => {
    const vh = window.innerHeight || 900;
    const totalScroll = Math.max(1, document.documentElement.scrollHeight - vh);
    const p = Math.min(1, Math.max(0, window.scrollY / totalScroll));

    setViewportH(vh);
    setDocH(document.documentElement.scrollHeight || vh * 4);
    setProgress(p);

    // Compute normalized scroll position (0..1) of each section waypoint
    const triggerY = vh * 0.36;
    let current = 0;
    const starts = SECTIONS.map((sec, idx) => {
      const el = document.getElementById(sec.id);
      if (!el) return idx / Math.max(1, SECTIONS.length - 1);
      const rect = el.getBoundingClientRect();
      if (rect.top <= triggerY) current = idx;
      const absTop = rect.top + window.scrollY;
      return Math.min(1, Math.max(0, absTop / totalScroll));
    });

    setSectionStarts(starts);
    setActiveIdx(current);
  }, []);

  useEffect(() => {
    syncMetrics();
    const onScroll = () => {
      syncMetrics();
      setIsScrolling(true);
      clearTimeout(scrollTimer.current);
      scrollTimer.current = setTimeout(() => setIsScrolling(false), 180);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', syncMetrics, { passive: true });
    const ro = new ResizeObserver(syncMetrics);
    ro.observe(document.body);
    return () => {
      clearTimeout(scrollTimer.current);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', syncMetrics);
      ro.disconnect();
    };
  }, [syncMetrics]);

  /* Scrub scroll position from pointer Y on the ruler */
  const clientYToRatio = useCallback((clientY, vh) => {
    const usable = Math.max(1, vh - TOP_OFFSET - BOTTOM_OFFSET);
    return Math.min(1, Math.max(0, (clientY - TOP_OFFSET) / usable));
  }, []);

  const scrubToClientY = useCallback((clientY) => {
    const vh = window.innerHeight || 900;
    const ratio = clientYToRatio(clientY, vh);
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - vh);
    window.scrollTo({ top: ratio * maxScroll, behavior: 'auto' });
  }, [clientYToRatio]);

  useEffect(() => {
    const handlePointerMove = (e) => {
      if (draggingRef.current) {
        setHoverY(e.clientY);
        scrubToClientY(e.clientY);
      }
    };
    const handlePointerUp = () => {
      draggingRef.current = false;
      setIsDragging(false);
    };
    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerUp);
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
    };
  }, [scrubToClientY]);

  const jumpToSection = (e, id) => {
    if (e) e.preventDefault();
    const target = document.getElementById(id);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  };

  /* Ruler playhead & aligned tick translation */
  const usableSpan      = Math.max(120, viewportH - TOP_OFFSET - BOTTOM_OFFSET);
  const playheadY       = TOP_OFFSET + progress * usableSpan;
  const tickYInTrack    = TOP_OFFSET + progress * TICK_SPAN_PX;
  const trackTranslateY = playheadY - tickYInTrack;

  /* Viewport range bracket inside the ruler */
  const thumbRatio = Math.min(1, viewportH / Math.max(viewportH, docH));
  const thumbH     = Math.max(36, thumbRatio * usableSpan);
  const thumbTop   = TOP_OFFSET + progress * Math.max(0, usableSpan - thumbH);

  /* Hover preview calculations */
  const hoverRatio = hoverY !== null ? clientYToRatio(hoverY, viewportH) : null;
  const hoverPct   = hoverRatio !== null ? Math.round(hoverRatio * 100) : null;
  const hoverSecIdx = hoverRatio !== null
    ? sectionStarts.reduce((best, start, idx) => (hoverRatio >= start - 0.03 ? idx : best), 0)
    : activeIdx;
  const hoverSection = SECTIONS[hoverSecIdx] ?? SECTIONS[0];

  /* 3-digit percentage (000..100) */
  const pct = Math.min(100, Math.max(0, Math.round(progress * 100)));
  const d0  = Math.floor(pct / 100);
  const d1  = Math.floor((pct % 100) / 10);
  const d2  = pct % 10;

  const topSections    = SECTIONS.slice(0, activeIdx + 1);
  const bottomSections = SECTIONS.slice(activeIdx + 1);
  const nextSection    = SECTIONS[(activeIdx + 1) % SECTIONS.length];

  return (
    <LayoutGroup>
      {/* Mobile compact interactive progress bar + tap-to-jump pill */}
      <div className="md:hidden">
        <div className="fixed top-0 left-0 right-0 h-[3px] z-[9998] bg-white/5 pointer-events-none">
          <div
            className="h-full transition-[width] duration-75"
            style={{
              width:      `${pct}%`,
              background: 'linear-gradient(90deg, #44DFFF 0%, #5CDB6F 60%, #FFAC1C 100%)',
              boxShadow:  '0 0 10px rgba(68,223,255,0.7)',
            }}
          />
        </div>
        <button
          type="button"
          onClick={(e) => jumpToSection(e, nextSection.id)}
          aria-label={`Current section ${SECTIONS[activeIdx].label}. Tap to jump to ${nextSection.label}`}
          className="fixed bottom-4 right-4 z-[450] px-3 py-1.5 bg-[#0e1015]/90 backdrop-blur-md border border-primary/40 flex items-center gap-2 shadow-lg"
        >
          <span className="font-pixel text-xs text-primary">{String(pct).padStart(3, '0')}%</span>
          <span className="text-white/25 font-pixel text-xs">·</span>
          <span className="font-pixel text-xs text-white/80">
            {SECTIONS[activeIdx].label} {nextSection.id === 'home' ? '↑' : '↓'}
          </span>
        </button>
      </div>

      {/* Desktop interactive ArtCraft-style precision ruler + section docks */}
      <div className="hidden md:block">
        {/* Soft radial-masked corner pads for label legibility */}
        <div className="pointer-events-none fixed inset-0 z-[440]" aria-hidden="true">
          <div
            className="absolute top-[56px] right-0"
            style={{
              width:           340,
              height:          185,
              backdropFilter:  'blur(9px)',
              backgroundColor: 'rgba(12, 12, 12, 0.72)',
              maskImage:
                'radial-gradient(100% 100% at 100% 0%, black 34%, rgba(0,0,0,0.75) 56%, rgba(0,0,0,0.3) 76%, transparent 96%)',
            }}
          />
          {bottomSections.length > 0 && (
            <div
              className="absolute bottom-0 right-0"
              style={{
                width:           320,
                height:          170,
                backdropFilter:  'blur(9px)',
                backgroundColor: 'rgba(12, 12, 12, 0.72)',
                maskImage:
                  'radial-gradient(100% 100% at 100% 100%, black 34%, rgba(0,0,0,0.75) 56%, rgba(0,0,0,0.3) 76%, transparent 96%)',
              }}
            />
          )}
        </div>

        {/* Interactive Hover Preview HUD Pill (tracks ruler pointer outside dock zones) */}
        <AnimatePresence>
          {(railHover || isDragging) && hoverY !== null && (
            <motion.div
              initial={{ opacity: 0, x: 8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 8 }}
              transition={{ duration: 0.14 }}
              className="pointer-events-none fixed right-[68px] z-[455] px-3 py-1.5 bg-[#0e1016]/95 border border-primary/50 shadow-[0_0_20px_rgba(68,223,255,0.18)] flex items-center gap-2"
              style={{
                top: Math.min(viewportH - 155, Math.max(155, hoverY - 16)),
              }}
            >
              <span
                className="w-1.5 h-1.5 shrink-0"
                style={{ background: hoverSection.color, boxShadow: `0 0 6px ${hoverSection.color}` }}
              />
              <span className="font-pixel text-xs text-primary">
                {String(hoverPct).padStart(3, '0')}%
              </span>
              <span className="font-pixel text-xs text-white/30">→</span>
              <span className="font-pixel text-xs text-white tracking-wider">
                {hoverSection.label}
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Right-Edge Precision Ruler Scrollbar */}
        <div
          ref={railRef}
          role="scrollbar"
          aria-controls="main-content"
          aria-orientation="vertical"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={pct}
          aria-label="Page position — click or drag to scrub"
          data-cursor="hover"
          tabIndex={0}
          onKeyDown={(e) => {
            const step = window.innerHeight * 0.25;
            if (e.key === 'ArrowDown' || e.key === 'PageDown') {
              e.preventDefault();
              window.scrollBy({ top: step, behavior: 'smooth' });
            } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
              e.preventDefault();
              window.scrollBy({ top: -step, behavior: 'smooth' });
            } else if (e.key === 'Home') {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            } else if (e.key === 'End') {
              e.preventDefault();
              window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'smooth' });
            }
          }}
          onMouseEnter={(e) => {
            setRailHover(true);
            setHoverY(e.clientY);
          }}
          onMouseMove={(e) => setHoverY(e.clientY)}
          onMouseLeave={() => {
            setRailHover(false);
            if (!draggingRef.current) setHoverY(null);
          }}
          onPointerDown={(e) => {
            e.preventDefault();
            draggingRef.current = true;
            setIsDragging(true);
            setHoverY(e.clientY);
            e.currentTarget.setPointerCapture?.(e.pointerId);
            scrubToClientY(e.clientY);
          }}
          onPointerUp={(e) => {
            draggingRef.current = false;
            setIsDragging(false);
            e.currentTarget.releasePointerCapture?.(e.pointerId);
          }}
          className="fixed inset-y-0 right-0 z-[450] cursor-crosshair overflow-hidden select-none"
          style={{ width: RULER_WIDTH }}
        >
          {/* Frosted gradient veil behind ticks */}
          <div
            aria-hidden="true"
            className="absolute inset-0 transition-opacity duration-200"
            style={{
              backdropFilter:  'blur(9px)',
              backgroundColor: railHover || isDragging ? 'rgba(14, 18, 26, 0.72)' : 'rgba(12, 12, 12, 0.55)',
              maskImage:
                'linear-gradient(to left, black 40%, rgba(0,0,0,0.75) 50%, rgba(0,0,0,0.35) 70%, transparent 100%)',
            }}
          />

          {/* Section waypoint markers pinned along usable rail */}
          <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
            {SECTIONS.map((sec, idx) => {
              const wy = TOP_OFFSET + (sectionStarts[idx] ?? 0) * usableSpan;
              const isHighlighted = hoveredDockId === sec.id || activeIdx === idx;
              return (
                <span
                  key={sec.id}
                  className="absolute right-0 block transition-all duration-200"
                  style={{
                    top:        wy - 2,
                    width:      isHighlighted ? 8 : 4,
                    height:     isHighlighted ? 5 : 3,
                    background: sec.color,
                    opacity:    isHighlighted ? 1 : 0.45,
                    boxShadow:  isHighlighted ? `0 0 8px ${sec.color}` : 'none',
                  }}
                />
              );
            })}
          </div>

          {/* Scrolling 0..100 tick ruler with magnetic pointer lens */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 pointer-events-none will-change-transform"
            style={{
              height:    TOP_OFFSET + TICK_SPAN_PX + BOTTOM_OFFSET,
              transform: `translate3d(0, ${trackTranslateY}px, 0)`,
            }}
          >
            {Array.from({ length: 101 }).map((_, n) => {
              const isMajor = n % 5 === 0;
              const y = TOP_OFFSET + n * TICK_STEP_PX;

              // Magnetic lens near cursor when hovering the ruler
              let mag = 0;
              if ((railHover || isDragging) && hoverY !== null) {
                const screenY = y + trackTranslateY;
                const dist = Math.abs(screenY - hoverY);
                if (dist < 56) {
                  mag = 1 - dist / 56;
                }
              }

              const tickW = (isMajor ? 20 : 10) + Math.round(mag * 14);
              const tickOpacity = (isMajor ? 0.68 : 0.26) + mag * 0.32;

              return (
                <div key={n} className="absolute inset-x-0" style={{ top: y, height: 0 }}>
                  <span
                    className="absolute right-0 block transition-[width,background-color] duration-75"
                    style={{
                      top:        0,
                      width:      tickW,
                      height:     mag > 0.45 ? 2 : 1,
                      background: mag > 0.35 ? '#44DFFF' : '#FFFFFF',
                      opacity:    Math.min(1, tickOpacity),
                    }}
                  />
                  {isMajor && (
                    <span
                      className={`absolute font-pixel transition-colors duration-75 ${
                        n === 0 || n === 100 ? '-translate-y-full' : '-translate-y-1/2'
                      }`}
                      style={{
                        right:         24 + Math.round(mag * 12),
                        top:           0,
                        fontSize:      12,
                        letterSpacing: '0.06em',
                        color:         mag > 0.35 ? '#44DFFF' : 'rgba(255,255,255,0.55)',
                      }}
                    >
                      {n}
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Viewport range bracket shown softly on hover/drag */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 pointer-events-none transition-opacity duration-200"
            style={{
              top:     thumbTop,
              height:  thumbH,
              opacity: railHover || isDragging ? 1 : 0,
            }}
          >
            <div className="absolute inset-0 bg-primary/10" />
            <span className="absolute inset-x-0 top-0 block h-px bg-primary/50" />
            <span className="absolute inset-x-0 bottom-0 block h-px bg-primary/50" />
          </div>

          {/* Ghost hover guide laser */}
          {(railHover || isDragging) && hoverY !== null && (
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 pointer-events-none"
              style={{ transform: `translate3d(0, ${hoverY}px, 0)` }}
            >
              <span
                className="absolute inset-x-0 block h-px"
                style={{ background: 'rgba(92, 219, 111, 0.75)', boxShadow: '0 0 6px rgba(92, 219, 111, 0.5)' }}
              />
            </div>
          )}

          {/* Cyan Playhead Laser + Rolling Odometer % */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 pointer-events-none will-change-transform"
            style={{ transform: `translate3d(0, ${playheadY}px, 0)` }}
          >
            <span
              className="absolute inset-x-0 block transition-all duration-150"
              style={{
                top:        0,
                height:     isScrolling || isDragging ? 2 : 1,
                background: '#44DFFF',
                boxShadow:  isScrolling || isDragging ? '0 0 14px #44DFFF' : '0 0 8px #44DFFF',
              }}
            />
            <span
              className="absolute right-1 top-1.5 whitespace-nowrap font-pixel text-primary flex items-center"
              style={{ fontSize: 12, letterSpacing: '0.06em', textShadow: '0 0 8px rgba(68,223,255,0.45)' }}
            >
              <OdometerDigit digit={d0} />
              <OdometerDigit digit={d1} />
              <OdometerDigit digit={d2} />
              <span className="ml-0.5">%</span>
            </span>
          </div>
        </div>

        {/* Top-Right Active & Passed Section Dock */}
        <nav
          aria-label="Section progress navigation"
          className="pointer-events-none fixed top-[74px] right-[68px] z-[451] flex flex-col items-end gap-1"
        >
          {topSections.map((sec, idx) => {
            const isActive  = idx === topSections.length - 1;
            const isHovered = hoveredDockId === sec.id;
            return (
              <motion.a
                key={sec.id}
                layout
                layoutId={`dock-${sec.id}`}
                href={`#${sec.id}`}
                onClick={(e) => jumpToSection(e, sec.id)}
                onMouseEnter={() => setHoveredDockId(sec.id)}
                onMouseLeave={() => setHoveredDockId(null)}
                aria-current={isActive ? 'location' : undefined}
                transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                whileHover={{ x: -4 }}
                className="pointer-events-auto inline-flex items-center gap-1.5 text-right leading-none"
                style={{
                  textShadow: '0 0 6px #0c0c0c, 0 0 14px #0c0c0c',
                }}
              >
                {(isActive || isHovered) && (
                  <span
                    className="w-1.5 h-1.5 shrink-0"
                    style={{ background: sec.color, boxShadow: `0 0 6px ${sec.color}` }}
                  />
                )}
                <span
                  className={
                    isActive
                      ? 'font-mc text-xs sm:text-sm text-white tracking-wide'
                      : 'font-pixel text-xs text-white/40 hover:text-white/90 tracking-wider transition-colors'
                  }
                >
                  {sec.label}
                </span>
              </motion.a>
            );
          })}
        </nav>

        {/* Bottom-Right Upcoming Section Dock */}
        {bottomSections.length > 0 && (
          <div className="pointer-events-none fixed bottom-6 right-[68px] z-[451] flex flex-col items-end gap-1">
            {bottomSections.map((sec) => {
              const isHovered = hoveredDockId === sec.id;
              return (
                <motion.a
                  key={sec.id}
                  layout
                  layoutId={`dock-${sec.id}`}
                  href={`#${sec.id}`}
                  onClick={(e) => jumpToSection(e, sec.id)}
                  onMouseEnter={() => setHoveredDockId(sec.id)}
                  onMouseLeave={() => setHoveredDockId(null)}
                  transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                  whileHover={{ x: -4 }}
                  className="pointer-events-auto inline-flex items-center gap-1.5 text-right leading-none font-pixel text-xs sm:text-sm text-white/45 hover:text-white tracking-wider transition-colors"
                  style={{
                    textShadow: '0 0 6px #0c0c0c, 0 0 14px #0c0c0c',
                  }}
                >
                  {isHovered && (
                    <span
                      className="w-1.5 h-1.5 shrink-0"
                      style={{ background: sec.color, boxShadow: `0 0 6px ${sec.color}` }}
                    />
                  )}
                  <span>{sec.label}</span>
                </motion.a>
              );
            })}
          </div>
        )}
      </div>
    </LayoutGroup>
  );
}

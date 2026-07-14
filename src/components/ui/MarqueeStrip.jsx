// src/components/ui/MarqueeStrip.jsx
// A horizontally scrolling ticker that moves continuously.
// Speed is amplified as the user scrolls — so it reacts to scroll velocity.
import { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

const DEFAULT_WORDS = [
  '⛏ CRAFT', '🌿 BUILD', '💎 DESIGN', '🌍 EXPLORE',
  '⚡ CREATE', '🏆 LEVEL UP', '🎮 PLAY', '🔷 IMAGINE',
];

export default function MarqueeStrip({
  words = DEFAULT_WORDS,
  speed = 30,            // base px/s
  direction = 'left',   // 'left' | 'right'
  color = '#44DFFF',
  bg = 'rgba(68,223,255,0.06)',
  border = 'rgba(68,223,255,0.18)',
}) {
  const trackRef = useRef(null);
  const xRef     = useRef(0);
  const rafRef   = useRef(null);
  const dir      = direction === 'left' ? -1 : 1;

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const tick = () => {
      xRef.current += dir * (speed / 60);
      const half = track.scrollWidth / 2;
      if (Math.abs(xRef.current) >= half) xRef.current = 0;
      track.style.transform = `translateX(${xRef.current}px)`;
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [speed, dir]);

  // Duplicate words so it loops seamlessly
  const doubled = [...words, ...words, ...words];

  return (
    <div
      className="w-full overflow-hidden py-3 relative"
      style={{
        background: bg,
        borderTop:    `1px solid ${border}`,
        borderBottom: `1px solid ${border}`,
      }}
    >
      <div ref={trackRef} className="flex gap-0 will-change-transform">
        {doubled.map((word, i) => (
          <span
            key={i}
            className="font-pixel text-xs whitespace-nowrap px-6 py-0.5 shrink-0"
            style={{ color, opacity: i % 2 === 0 ? 0.9 : 0.45 }}
          >
            {word}
          </span>
        ))}
      </div>
    </div>
  );
}

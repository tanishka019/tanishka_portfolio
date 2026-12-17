// src/components/ui/MarqueeStrip.jsx
// A horizontally scrolling ticker that moves continuously.
import { useRef, useEffect } from 'react';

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

    const getHalf = () => track.scrollWidth / 2;
    let half = getHalf();
    xRef.current = dir === 1 ? -half : 0;
    let lastTime = performance.now();

    const tick = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      half = getHalf();

      if (half > 0) {
        xRef.current += dir * speed * dt;
        if (dir === -1 && xRef.current <= -half) {
          xRef.current += half;
        } else if (dir === 1 && xRef.current >= 0) {
          xRef.current -= half;
        }
        track.style.transform = `translate3d(${xRef.current}px, 0, 0)`;
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [speed, dir]);

  // Four copies so each half (2 copies) exceeds viewport width and loops seamlessly
  const items = [...words, ...words, ...words, ...words];

  return (
    <div
      className="w-full overflow-hidden py-3.5 relative select-none"
      style={{
        background: bg,
        borderTop:    `1px solid ${border}`,
        borderBottom: `1px solid ${border}`,
      }}
    >
      <div ref={trackRef} className="flex w-max will-change-transform">
        {items.map((word, i) => (
          <span
            key={i}
            className="font-pixel text-sm sm:text-base tracking-wider whitespace-nowrap px-7 py-0.5 shrink-0 inline-flex items-center"
            style={{ color, opacity: i % 2 === 0 ? 0.95 : 0.72 }}
          >
            {word}
          </span>
        ))}
      </div>
    </div>
  );
}

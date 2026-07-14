// src/components/ui/ImageReveal.jsx
// Adapted from 21st.dev image-reveal component
// Converted from TypeScript to JavaScript, refactored to fill any parent container

import { useRef, useState, useEffect } from 'react';

// Responsive radius values based on viewport width
const getResponsiveValues = () => {
  const width = typeof window !== 'undefined' ? window.innerWidth : 1024;

  let baseRadius;
  if (width < 768) {
    baseRadius = 90 + (width / 768) * 40;
  } else if (width < 1440) {
    baseRadius = 130 + ((width - 768) / (1440 - 768)) * 50;
  } else {
    baseRadius = 180 + ((Math.min(width, 2560) - 1440) / (2560 - 1440)) * 40;
  }

  const multiplier = baseRadius / 100;

  return {
    MAX_RADIUS: Math.round(baseRadius),
    MIN_RADIUS: 0,
    SOFT_EDGE: Math.round(55 * multiplier),
    LERP_SPEED: 0.18,
    RADIUS_LERP_SPEED: 0.13,
  };
};

/**
 * ImageReveal — fills its parent container (parent must be `relative` with defined size).
 *
 * Props:
 *   src        {string}  — image URL
 *   alt        {string}  — image alt text
 *   overlayClassName {string} — extra Tailwind classes on the dark overlay (optional)
 */
export function ImageReveal({ src, alt = 'Background image', overlayClassName = '' }) {
  const containerRef = useRef(null);

  const [mousePos, setMousePos] = useState(null);
  const [lerpedPos, setLerpedPos] = useState(null);
  const [hovered, setHovered] = useState(false);
  const [radius, setRadius] = useState(0);
  const [targetRadius, setTargetRadius] = useState(0);
  const [values, setValues] = useState(getResponsiveValues);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  // Detect touch + track responsive values
  useEffect(() => {
    const handleResize = () => setValues(getResponsiveValues());
    setIsTouchDevice('ontouchstart' in window || navigator.maxTouchPoints > 0);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Lerp cursor position for silky smooth reveal movement
  useEffect(() => {
    if (!hovered || !mousePos || isTouchDevice) {
      setLerpedPos(null);
      return;
    }
    let frame;
    const animate = () => {
      setLerpedPos((prev) => {
        if (!prev) return mousePos;
        const dx = mousePos.x - prev.x;
        const dy = mousePos.y - prev.y;
        if (Math.sqrt(dx * dx + dy * dy) < 0.5) return mousePos;
        return {
          x: prev.x + dx * values.LERP_SPEED,
          y: prev.y + dy * values.LERP_SPEED,
        };
      });
      frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [mousePos, hovered, isTouchDevice, values.LERP_SPEED]);

  // Lerp the reveal radius (smooth expand / collapse)
  useEffect(() => {
    setTargetRadius(hovered ? values.MAX_RADIUS : values.MIN_RADIUS);
  }, [hovered, values.MAX_RADIUS, values.MIN_RADIUS]);

  useEffect(() => {
    let frame;
    const animateRadius = () => {
      setRadius((prev) => {
        if (Math.abs(prev - targetRadius) < 1) return targetRadius;
        return prev + (targetRadius - prev) * values.RADIUS_LERP_SPEED;
      });
      frame = requestAnimationFrame(animateRadius);
    };
    frame = requestAnimationFrame(animateRadius);
    return () => cancelAnimationFrame(frame);
  }, [targetRadius, values.RADIUS_LERP_SPEED]);

  // Mouse handlers
  const handleMouseMove = (e) => {
    if (isTouchDevice) return;
    const rect = containerRef.current?.getBoundingClientRect();
    if (rect) setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };
  const handleMouseEnter = () => !isTouchDevice && setHovered(true);
  const handleMouseLeave = () => {
    setHovered(false);
    setMousePos(null);
    setLerpedPos(null);
  };

  // Touch handlers (no lerp — direct position)
  const handleTouchMove = (e) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (rect && e.touches[0]) {
      const x = e.touches[0].clientX - rect.left;
      const y = e.touches[0].clientY - rect.top;
      setMousePos({ x, y });
      setLerpedPos({ x, y });
      setHovered(true);
    }
  };
  const handleTouchEnd = handleMouseLeave;

  // Build the CSS mask that creates the circular reveal hole
  const maskStyle =
    lerpedPos && radius > 0
      ? {
          WebkitMaskImage: `radial-gradient(circle ${radius}px at ${lerpedPos.x}px ${lerpedPos.y}px,
            transparent 0 ${radius - values.SOFT_EDGE - 20}px,
            rgba(0,0,0,0.10) ${radius - values.SOFT_EDGE}px,
            rgba(0,0,0,0.28) ${radius - values.SOFT_EDGE / 1.5}px,
            rgba(0,0,0,0.55) ${radius - values.SOFT_EDGE / 2}px,
            rgba(0,0,0,0.82) ${radius}px,
            black 100%)`,
          maskImage: `radial-gradient(circle ${radius}px at ${lerpedPos.x}px ${lerpedPos.y}px,
            transparent 0 ${radius - values.SOFT_EDGE - 20}px,
            rgba(0,0,0,0.10) ${radius - values.SOFT_EDGE}px,
            rgba(0,0,0,0.28) ${radius - values.SOFT_EDGE / 1.5}px,
            rgba(0,0,0,0.55) ${radius - values.SOFT_EDGE / 2}px,
            rgba(0,0,0,0.82) ${radius}px,
            black 100%)`,
        }
      : { WebkitMaskImage: 'none', maskImage: 'none' };

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 overflow-hidden"
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onTouchMove={handleTouchMove}
      onTouchStart={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* ── Base image (always visible underneath) ─────────────── */}
      <img
        src={src}
        alt={alt}
        className="absolute inset-0 w-full h-full object-cover"
        loading="eager"
        draggable={false}
      />

      {/* ── Dark blur overlay — the mask punches a hole for the reveal ── */}
      <div
        className={`absolute inset-0 bg-black/80 backdrop-blur-[7px] transition-opacity duration-300 pointer-events-none ${overlayClassName}`}
        style={maskStyle}
      />

      {/* ── Soft glow ring around the reveal edge ──────────────── */}
      {lerpedPos && radius > 0 && (
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: `radial-gradient(circle ${radius + 40}px at ${lerpedPos.x}px ${lerpedPos.y}px,
              rgba(108,99,255,0.18) 0,
              rgba(139,92,246,0.10) 50%,
              transparent 100%)`,
            mixBlendMode: 'screen',
          }}
        />
      )}
    </div>
  );
}

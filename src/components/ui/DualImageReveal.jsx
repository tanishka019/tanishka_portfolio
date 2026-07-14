// src/components/ui/DualImageReveal.jsx
//
// Full-section background dual image reveal.
// Images are object-contain + padded so they appear smaller and centered.
// Mouse position controlled externally from the parent section.

import { useState, useEffect } from 'react';

const getResponsiveValues = () => {
  const w = typeof window !== 'undefined' ? window.innerWidth : 1024;
  const base = w < 768 ? 110 : w < 1440 ? 160 : 190;
  return {
    MAX_RADIUS:        base,
    MIN_RADIUS:        0,
    SOFT_EDGE:         14,
    LERP_SPEED:        0.30,
    RADIUS_LERP_SPEED: 0.28,
  };
};

export function DualImageReveal({
  baseImage,
  revealImage,
  baseAlt    = 'Base image',
  revealAlt  = 'Reveal image',
  glowColor  = '#6C63FF',
  mousePos   = null,
  hovered    = false,
}) {
  const [lerpedPos,    setLerpedPos]    = useState(null);
  const [radius,       setRadius]       = useState(0);
  const [targetRadius, setTargetRadius] = useState(0);
  const [values,       setValues]       = useState(getResponsiveValues);

  useEffect(() => {
    const onResize = () => setValues(getResponsiveValues());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  /* ── Lerp cursor ────────────────────────────────────────── */
  useEffect(() => {
    if (!hovered || !mousePos) { setLerpedPos(null); return; }
    let frame;
    const loop = () => {
      setLerpedPos(prev => {
        if (!prev) return mousePos;
        const dx = mousePos.x - prev.x;
        const dy = mousePos.y - prev.y;
        if (Math.hypot(dx, dy) < 0.2) return mousePos;
        return { x: prev.x + dx * values.LERP_SPEED, y: prev.y + dy * values.LERP_SPEED };
      });
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }, [mousePos, hovered, values.LERP_SPEED]);

  /* ── Lerp radius ────────────────────────────────────────── */
  useEffect(() => {
    setTargetRadius(hovered ? values.MAX_RADIUS : values.MIN_RADIUS);
  }, [hovered, values.MAX_RADIUS, values.MIN_RADIUS]);

  useEffect(() => {
    let frame;
    const loop = () => {
      setRadius(prev => {
        const d = targetRadius - prev;
        if (Math.abs(d) < 0.5) return targetRadius;
        return prev + d * values.RADIUS_LERP_SPEED;
      });
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }, [targetRadius, values.RADIUS_LERP_SPEED]);

  const { SOFT_EDGE } = values;
  const crispEdge = Math.max(0, radius - SOFT_EDGE);

  /* ── Mask: reveal image visible INSIDE the circle ────────
     Uses coordinates relative to the full parent container   */
  const revealMask = lerpedPos && radius > 1
    ? {
        WebkitMaskImage: `radial-gradient(circle ${radius}px at ${lerpedPos.x}px ${lerpedPos.y}px,
          black 0px,
          black ${crispEdge}px,
          rgba(0,0,0,0.5) ${crispEdge + SOFT_EDGE * 0.6}px,
          transparent ${radius}px)`,
        maskImage: `radial-gradient(circle ${radius}px at ${lerpedPos.x}px ${lerpedPos.y}px,
          black 0px,
          black ${crispEdge}px,
          rgba(0,0,0,0.5) ${crispEdge + SOFT_EDGE * 0.6}px,
          transparent ${radius}px)`,
        willChange: 'mask-image,-webkit-mask-image',
      }
    : { WebkitMaskImage: 'none', maskImage: 'none' };

  return (
    <div className="absolute inset-0 overflow-hidden">

      {/* ── Layer 1: Base image — always visible ──────── */}
      <img
        src={baseImage}
        alt={baseAlt}
        className="absolute inset-0 w-full h-full object-cover select-none"
        draggable={false}
        loading="eager"
      />

      {/* ── Layer 2: Reveal image — masked to cursor circle ── */}
      <img
        src={revealImage}
        alt={revealAlt}
        className="absolute inset-0 w-full h-full object-cover select-none"
        style={revealMask}
        draggable={false}
        loading="eager"
      />

      {/* ── Layer 3: Crisp ring at circle boundary ─────────── */}
      {lerpedPos && radius > 4 && (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(circle ${radius}px at ${lerpedPos.x}px ${lerpedPos.y}px,
              transparent ${crispEdge - 2}px,
              rgba(255,255,255,0.55) ${crispEdge + 1}px,
              ${glowColor}BB         ${crispEdge + 3}px,
              rgba(255,255,255,0.10) ${crispEdge + 8}px,
              transparent ${radius}px)`,
          }}
        />
      )}

      {/* ── Layer 4: Outer halo glow ─────────────────────── */}
      {lerpedPos && radius > 4 && (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(circle ${radius + 40}px at ${lerpedPos.x}px ${lerpedPos.y}px,
              transparent 0px,
              transparent ${radius - 2}px,
              ${glowColor}30 ${radius + 10}px,
              transparent ${radius + 40}px)`,
            mixBlendMode: 'screen',
          }}
        />
      )}
    </div>
  );
}

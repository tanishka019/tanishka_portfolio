// src/components/ui/PaintReveal.jsx
//
// Canvas paint-brush reveal — mouse + touch supported.
// On mobile, auto-animates a slow circular reveal so users can still see it.
//
// Props:
//   baseImage   — always visible background image
//   revealImage — painted on as user moves mouse / finger
//   brushRadius — brush size (default 90)
//   glowColor   — accent colour for the cursor ring
//   onCursorPos — callback({ x, y } | null) for parent cursor indicator

import { useRef, useEffect, useCallback } from 'react';

export function PaintReveal({
  baseImage,
  revealImage,
  brushRadius = 90,
  glowColor   = '#6C63FF',
  onCursorPos,
}) {
  const containerRef     = useRef(null);
  const displayCanvasRef = useRef(null);
  const maskCanvasRef    = useRef(null);
  const revealImgRef     = useRef(null);
  const fadeRafRef       = useRef(null);
  const autoRafRef       = useRef(null);
  const insideRef        = useRef(false);
  const isTouchRef       = useRef(false);
  const isDraggingRef    = useRef(false);

  /* ── Preload reveal image ─────────────────────────────── */
  useEffect(() => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => { revealImgRef.current = img; };
    img.src = revealImage;
  }, [revealImage]);

  /* ── Resize canvases to match container ──────────────── */
  useEffect(() => {
    const container     = containerRef.current;
    const displayCanvas = displayCanvasRef.current;
    const maskCanvas    = maskCanvasRef.current;
    if (!container || !displayCanvas || !maskCanvas) return;

    const sync = () => {
      const { width, height } = container.getBoundingClientRect();
      const w = Math.round(width);
      const h = Math.round(height);
      if (displayCanvas.width !== w) {
        displayCanvas.width  = w;
        displayCanvas.height = h;
        maskCanvas.width     = w;
        maskCanvas.height    = h;
      }
    };
    sync();
    const ro = new ResizeObserver(sync);
    ro.observe(container);
    return () => ro.disconnect();
  }, []);

  /* ── Detect if user is on a touch device ─────────────── */
  useEffect(() => {
    isTouchRef.current = window.matchMedia('(pointer: coarse)').matches;
  }, []);

  /* ── Composite: apply mask over reveal image ─────────── */
  const composite = useCallback(() => {
    const dc  = displayCanvasRef.current;
    const mc  = maskCanvasRef.current;
    const img = revealImgRef.current;
    if (!dc || !mc || !img) return;

    const ctx = dc.getContext('2d');
    const { width, height } = dc;

    ctx.clearRect(0, 0, width, height);
    ctx.globalCompositeOperation = 'source-over';
    ctx.drawImage(img, 0, 0, width, height);
    ctx.globalCompositeOperation = 'destination-in';
    ctx.drawImage(mc, 0, 0);
    ctx.globalCompositeOperation = 'source-over';
  }, []);

  /* ── Paint soft circle on the mask canvas ────────────── */
  const paintAt = useCallback((x, y, radius = brushRadius) => {
    const mc = maskCanvasRef.current;
    if (!mc) return;
    const ctx = mc.getContext('2d');

    const grad = ctx.createRadialGradient(x, y, 0, x, y, radius);
    grad.addColorStop(0,    'rgba(255,255,255,1)');
    grad.addColorStop(0.55, 'rgba(255,255,255,1)');
    grad.addColorStop(0.80, 'rgba(255,255,255,0.6)');
    grad.addColorStop(1,    'rgba(255,255,255,0)');

    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();

    composite();
  }, [brushRadius, composite]);

  /* ── Slow fade when pointer leaves ───────────────────── */
  const startFade = useCallback(() => {
    if (fadeRafRef.current) cancelAnimationFrame(fadeRafRef.current);
    const tick = () => {
      if (insideRef.current) return;
      const mc = maskCanvasRef.current;
      if (!mc) return;
      const ctx = mc.getContext('2d');
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = 'rgba(0,0,0,0.025)';
      ctx.fillRect(0, 0, mc.width, mc.height);
      ctx.globalCompositeOperation = 'source-over';
      composite();
      fadeRafRef.current = requestAnimationFrame(tick);
    };
    fadeRafRef.current = requestAnimationFrame(tick);
  }, [composite]);

  /* ── Auto-reveal animation for mobile/touch ─────────── */
  // Slowly sweeps a large brush in a figure-8 / sine pattern
  // so mobile users see the reveal effect without swiping
  const startAutoReveal = useCallback(() => {
    if (autoRafRef.current) return; // already running
    let t = 0;
    const canvas = displayCanvasRef.current;

    const tick = () => {
      if (insideRef.current) {
        autoRafRef.current = null;
        return;
      }
      if (!canvas) { autoRafRef.current = requestAnimationFrame(tick); return; }

      const W = canvas.width;
      const H = canvas.height;
      if (!W || !H) { autoRafRef.current = requestAnimationFrame(tick); return; }

      // Lissajous-style path across the canvas
      const x = (W / 2) + (W * 0.38) * Math.sin(t * 0.9);
      const y = (H / 2) + (H * 0.34) * Math.sin(t * 0.55 + 1.1);

      paintAt(x, y, brushRadius * 1.5);
      t += 0.018;

      autoRafRef.current = requestAnimationFrame(tick);
    };
    autoRafRef.current = requestAnimationFrame(tick);
  }, [paintAt, brushRadius]);

  /* ── Position from mouse ─────────────────────────────── */
  const getPosFromMouse = (e) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return null;
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  /* ── Position from touch ─────────────────────────────── */
  const getPosFromTouch = (e) => {
    const rect  = containerRef.current?.getBoundingClientRect();
    const touch = e.touches[0] ?? e.changedTouches[0];
    if (!rect || !touch) return null;
    return { x: touch.clientX - rect.left, y: touch.clientY - rect.top };
  };

  /* ── Mouse handlers ──────────────────────────────────── */
  const handleMouseMove = useCallback((e) => {
    const pos = getPosFromMouse(e);
    if (!pos) return;
    paintAt(pos.x, pos.y);
    onCursorPos?.(pos);
  }, [paintAt, onCursorPos]);

  const handleMouseEnter = useCallback((e) => {
    insideRef.current = true;
    if (fadeRafRef.current) cancelAnimationFrame(fadeRafRef.current);
    if (autoRafRef.current) { cancelAnimationFrame(autoRafRef.current); autoRafRef.current = null; }
    const pos = getPosFromMouse(e);
    if (pos) { paintAt(pos.x, pos.y); onCursorPos?.(pos); }
  }, [paintAt, onCursorPos]);

  const handleMouseLeave = useCallback(() => {
    insideRef.current = false;
    onCursorPos?.(null);
    startFade();
    // Restart auto-reveal after a pause on touch devices
    if (isTouchRef.current) {
      setTimeout(startAutoReveal, 2000);
    }
  }, [startFade, startAutoReveal, onCursorPos]);

  /* ── Touch handlers ──────────────────────────────────── */
  const handleTouchStart = useCallback((e) => {
    e.preventDefault();
    insideRef.current = true;
    isDraggingRef.current = true;
    if (autoRafRef.current) { cancelAnimationFrame(autoRafRef.current); autoRafRef.current = null; }
    if (fadeRafRef.current) cancelAnimationFrame(fadeRafRef.current);

    const pos = getPosFromTouch(e);
    if (pos) { paintAt(pos.x, pos.y); onCursorPos?.(pos); }
  }, [paintAt, onCursorPos]);

  const handleTouchMove = useCallback((e) => {
    e.preventDefault();
    if (!isDraggingRef.current) return;
    const pos = getPosFromTouch(e);
    if (!pos) return;
    paintAt(pos.x, pos.y);
    onCursorPos?.(pos);
  }, [paintAt, onCursorPos]);

  const handleTouchEnd = useCallback(() => {
    isDraggingRef.current = false;
    insideRef.current = false;
    onCursorPos?.(null);
    startFade();
    // Resume auto-reveal after user lifts finger
    setTimeout(startAutoReveal, 1500);
  }, [startFade, startAutoReveal, onCursorPos]);

  /* ── Start auto-reveal on first mount (for mobile) ───── */
  useEffect(() => {
    // Small delay so images & canvas have time to load/size
    const timer = setTimeout(() => {
      if (isTouchRef.current) startAutoReveal();
    }, 1200);
    return () => {
      clearTimeout(timer);
      if (autoRafRef.current) cancelAnimationFrame(autoRafRef.current);
      if (fadeRafRef.current) cancelAnimationFrame(fadeRafRef.current);
    };
  }, [startAutoReveal]);

  return (
    <div ref={containerRef} className="absolute inset-0 overflow-hidden cursor-none">

      {/* Layer 1 — base image, always visible */}
      <img
        src={baseImage}
        alt=""
        className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none"
        draggable={false}
        loading="eager"
      />

      {/* Layer 2 — canvas: painted reveal image composited over base */}
      <canvas
        ref={displayCanvasRef}
        className="absolute inset-0 w-full h-full touch-none"
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      />

      {/* Hidden mask canvas — accumulates strokes */}
      <canvas ref={maskCanvasRef} style={{ display: 'none' }} />
    </div>
  );
}

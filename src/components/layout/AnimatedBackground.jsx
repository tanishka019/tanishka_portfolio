// src/components/layout/AnimatedBackground.jsx
import { useEffect, useRef } from 'react';

export default function AnimatedBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
      {/* Gradient mesh */}
      <div className="absolute inset-0 mesh-bg" />

      {/* Blob 1 */}
      <div
        className="blob-morph absolute -top-40 -left-40 w-[600px] h-[600px] opacity-[0.12]"
        style={{
          background: 'radial-gradient(circle, #6C63FF 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />

      {/* Blob 2 */}
      <div
        className="blob-morph absolute -bottom-40 -right-20 w-[500px] h-[500px] opacity-[0.1]"
        style={{
          background: 'radial-gradient(circle, #8B5CF6 0%, transparent 70%)',
          filter: 'blur(60px)',
          animationDelay: '-5s',
        }}
      />

      {/* Blob 3 — center faint */}
      <div
        className="blob-morph absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] opacity-[0.04]"
        style={{
          background: 'radial-gradient(circle, #6C63FF 0%, transparent 60%)',
          filter: 'blur(80px)',
          animationDelay: '-2.5s',
        }}
      />

      {/* Noise overlay */}
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            'url(\'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="4" stitchTiles="stitch"/></filter><rect width="100%" height="100%" filter="url(%23n)" opacity="1"/></svg>\')',
          backgroundRepeat: 'repeat',
          backgroundSize: '200px 200px',
        }}
      />

      {/* Grid lines */}
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />
    </div>
  );
}

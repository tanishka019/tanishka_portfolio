// src/components/ui/CursorFollower.jsx
import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CursorFollower() {
  const cursorRef = useRef(null);
  const dotRef = useRef(null);
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isVisible, setIsVisible]   = useState(false);
  const [isTouchDevice]             = useState(() =>
    typeof window !== 'undefined' &&
    (window.matchMedia('(pointer: coarse)').matches ||
      /Mobi|Android/i.test(navigator.userAgent))
  );

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  const cursorX = useSpring(rawX, { stiffness: 120, damping: 24, mass: 0.5 });
  const cursorY = useSpring(rawY, { stiffness: 120, damping: 24, mass: 0.5 });

  const dotX = useSpring(rawX, { stiffness: 600, damping: 30, mass: 0.3 });
  const dotY = useSpring(rawY, { stiffness: 600, damping: 30, mass: 0.3 });

  useEffect(() => {
    if (isTouchDevice) return;

    const move = (e) => {
      setIsVisible(true);
      rawX.set(e.clientX);
      rawY.set(e.clientY);
    };

    const over = (e) => {
      const el = e.target;
      const isInteractive =
        el.tagName === 'A' ||
        el.tagName === 'BUTTON' ||
        el.closest('a') ||
        el.closest('button') ||
        el.dataset.cursor === 'hover';
      setIsHovering(!!isInteractive);
    };

    const down = () => setIsClicking(true);
    const up = () => setIsClicking(false);

    window.addEventListener('mousemove', move);
    window.addEventListener('mouseover', over);
    window.addEventListener('mousedown', down);
    window.addEventListener('mouseup', up);

    return () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseover', over);
      window.removeEventListener('mousedown', down);
      window.removeEventListener('mouseup', up);
    };
  }, [rawX, rawY, isTouchDevice]);

  if (isTouchDevice || !isVisible) return null;

  return (
    <>
      {/* Outer ring */}
      <motion.div
        ref={cursorRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full border border-primary/60"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
          width: isHovering ? 52 : isClicking ? 20 : 36,
          height: isHovering ? 52 : isClicking ? 20 : 36,
          backgroundColor: isHovering ? 'rgba(108,99,255,0.15)' : 'transparent',
          backdropFilter: isHovering ? 'blur(4px)' : 'none',
          borderColor: isHovering
            ? 'rgba(108,99,255,0.8)'
            : 'rgba(108,99,255,0.5)',
          transition: 'width 0.25s ease, height 0.25s ease, background-color 0.25s ease',
          mixBlendMode: 'normal',
        }}
      />

      {/* Inner dot */}
      <motion.div
        ref={dotRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full bg-primary"
        style={{
          x: dotX,
          y: dotY,
          translateX: '-50%',
          translateY: '-50%',
          width: isHovering ? 6 : isClicking ? 3 : 5,
          height: isHovering ? 6 : isClicking ? 3 : 5,
          opacity: isHovering ? 0.8 : 1,
          transition: 'width 0.2s ease, height 0.2s ease',
        }}
      />
    </>
  );
}

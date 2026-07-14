// src/components/ui/ScrollReveal.jsx
// Reusable scroll-triggered reveal wrapper.
// Usage: <ScrollReveal variant="fadeUp"> ... </ScrollReveal>
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const VARIANTS = {
  fadeUp: {
    hidden:  { opacity: 0, y: 60 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
  },
  fadeDown: {
    hidden:  { opacity: 0, y: -50 },
    visible: { opacity: 1, y: 0,  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
  },
  fadeLeft: {
    hidden:  { opacity: 0, x: -70 },
    visible: { opacity: 1, x: 0,  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
  },
  fadeRight: {
    hidden:  { opacity: 0, x: 70 },
    visible: { opacity: 1, x: 0,  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
  },
  zoomIn: {
    hidden:  { opacity: 0, scale: 0.75 },
    visible: { opacity: 1, scale: 1,    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
  },
  flipUp: {
    hidden:  { opacity: 0, rotateX: 60, y: 40 },
    visible: { opacity: 1, rotateX: 0,  y: 0,
               transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
  },
  blur: {
    hidden:  { opacity: 0, filter: 'blur(16px)', y: 20 },
    visible: { opacity: 1, filter: 'blur(0px)',  y: 0,
               transition: { duration: 0.8, ease: 'easeOut' } },
  },
};

export default function ScrollReveal({
  children,
  variant  = 'fadeUp',
  delay    = 0,
  margin   = '-80px',
  once     = true,
  className = '',
  style     = {},
}) {
  const ref    = useRef(null);
  const inView = useInView(ref, { once, margin });

  const base = VARIANTS[variant] ?? VARIANTS.fadeUp;
  const v = {
    hidden:  base.hidden,
    visible: {
      ...base.visible,
      transition: { ...base.visible.transition, delay },
    },
  };

  return (
    <motion.div
      ref={ref}
      variants={v}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      className={className}
      style={{ perspective: '1200px', ...style }}
    >
      {children}
    </motion.div>
  );
}

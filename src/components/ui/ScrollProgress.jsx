// src/components/ui/ScrollProgress.jsx — Minecraft diamond-blue edition
import { useScroll, useSpring, motion } from 'framer-motion';

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <>
      {/* Main progress bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[3px] z-[9998] origin-left"
        style={{
          scaleX,
          background: 'linear-gradient(90deg, #44DFFF 0%, #5CDB6F 50%, #FFAC1C 100%)',
          boxShadow: '0 0 12px rgba(68,223,255,0.8)',
        }}
      />
      {/* Glowing leading edge dot */}
      <motion.div
        className="fixed top-0 z-[9999] w-3 h-3 rounded-none"
        style={{
          scaleX: 1,
          left: useSpring(
            useScroll().scrollYProgress,
            { stiffness: 120, damping: 30 }
          ),
          background: '#44DFFF',
          boxShadow: '0 0 12px #44DFFF, 0 0 24px #44DFFF',
          translateX: '-50%',
          translateY: '-40%',
        }}
      />
    </>
  );
}

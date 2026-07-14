// src/App.jsx
import { useEffect } from 'react';
import Lenis from 'lenis';

// Layout
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import AnimatedBackground from './components/layout/AnimatedBackground';

// UI
import CursorFollower from './components/ui/CursorFollower';
import ScrollProgress from './components/ui/ScrollProgress';
import MarqueeStrip from './components/ui/MarqueeStrip';

// Sections
import Hero from './sections/Hero';
import About from './sections/About';
import Projects from './sections/Projects';
import Skills from './sections/Skills';
import Testimonials from './sections/Testimonials';
import Certifications from './sections/Certifications';
import Contact from './sections/Contact';
// CaseStudies ("My UX Design Process") — REMOVED
// Experience ("Where I've Made An Impact") — REMOVED

/* ── Marquee content ────────────────────────────────────────── */
const STRIP_1 = ['⛏ CRAFT', '🌿 BUILD', '💎 DESIGN', '🌍 EXPLORE', '⚡ CREATE', '🏆 LEVEL UP', '🎮 PLAY', '🔷 IMAGINE'];
const STRIP_2 = ['📐 WIREFRAME', '🖊 PROTOTYPE', '🧪 TEST', '🚀 SHIP', '🎨 ITERATE', '✨ POLISH', '🔮 DREAM', '📦 DELIVER'];
const STRIP_3 = ['💻 CODE', '🐍 PYTHON', '⚛️ REACT', '🗄 MYSQL', '📊 PANDAS', '🌐 HTML', '🎨 CSS', '⚡ JS'];

export default function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration:        1.6,
      easing:          (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t)),
      orientation:     'vertical',
      smoothWheel:     true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.8,
      infinite:        false,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);

  return (
    <div className="relative min-h-screen bg-bg text-text font-body overflow-x-hidden">
      {/* Global overlays */}
      <CursorFollower />
      <ScrollProgress />
      <AnimatedBackground />

      {/* Navigation */}
      <Navbar />

      {/* Page content */}
      <main id="main-content" tabIndex={-1}>
        <Hero />

        {/* After Hero */}
        <MarqueeStrip words={STRIP_1} speed={28} direction="left"  color="#44DFFF" border="rgba(68,223,255,0.15)" bg="rgba(68,223,255,0.04)" />

        <About />

        {/* After About */}
        <MarqueeStrip words={STRIP_2} speed={22} direction="right" color="#5CDB6F" border="rgba(92,219,111,0.15)"  bg="rgba(92,219,111,0.04)" />

        <Projects />

        {/* After Projects — tech-stack themed strip */}
        <MarqueeStrip words={STRIP_3} speed={30} direction="left"  color="#FFAC1C" border="rgba(255,172,28,0.15)"  bg="rgba(255,172,28,0.04)" />

        <Skills />
        <Testimonials />
        <Certifications />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

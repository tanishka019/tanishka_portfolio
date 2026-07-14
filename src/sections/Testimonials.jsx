// src/sections/Testimonials.jsx
import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiStar } from 'react-icons/fi';
import { testimonials } from '../data/testimonials';
import GlassCard from '../components/ui/GlassCard';
import { fadeInUp } from '../utils/animations';

function TestimonialCard({ testimonial }) {
  return (
    <GlassCard className="p-6 min-w-[320px] max-w-[360px] flex-shrink-0 mx-2 group hover:shadow-glow-sm transition-all duration-300 gradient-border">
      {/* Stars */}
      <div className="flex gap-1 mb-4">
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <FiStar key={i} size={14} className="fill-yellow-400 text-yellow-400" />
        ))}
      </div>

      {/* Quote */}
      <blockquote className="text-sm text-muted leading-relaxed mb-5">
        "{testimonial.text}"
      </blockquote>

      {/* Author */}
      <div className="flex items-center gap-3 pt-4 border-t border-white/5">
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white font-heading flex-shrink-0"
          style={{ background: `linear-gradient(135deg, ${testimonial.color} 0%, ${testimonial.color}88 100%)` }}
        >
          {testimonial.initials}
        </div>
        <div>
          <p className="text-white text-sm font-semibold">{testimonial.name}</p>
          <p className="text-muted text-xs">{testimonial.role}</p>
        </div>
      </div>
    </GlassCard>
  );
}

export default function Testimonials() {
  const trackRef = useRef(null);
  const animFrameRef = useRef(null);
  const pausedRef = useRef(false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let pos = 0;
    const speed = 0.4;

    const animate = () => {
      if (!pausedRef.current) {
        pos += speed;
        const halfWidth = track.scrollWidth / 2;
        if (pos >= halfWidth) pos = 0;
        track.style.transform = `translateX(-${pos}px)`;
      }
      animFrameRef.current = requestAnimationFrame(animate);
    };

    animFrameRef.current = requestAnimationFrame(animate);

    const pause = () => { pausedRef.current = true; };
    const resume = () => { pausedRef.current = false; };

    track.addEventListener('mouseenter', pause);
    track.addEventListener('mouseleave', resume);

    return () => {
      cancelAnimationFrame(animFrameRef.current);
      track.removeEventListener('mouseenter', pause);
      track.removeEventListener('mouseleave', resume);
    };
  }, []);

  // Duplicate for infinite scroll effect
  const doubled = [...testimonials, ...testimonials];

  return (
    <section id="testimonials" className="section-padding relative overflow-hidden" aria-label="Testimonials section">
      <div className="mb-16 text-center container-custom">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <span className="text-primary text-sm font-semibold tracking-widest uppercase">
            Testimonials
          </span>
          <h2 className="font-heading text-4xl sm:text-5xl font-bold mt-3 text-white">
            What people say
          </h2>
          <p className="text-muted mt-4 max-w-lg mx-auto text-base">
            Real words from clients and collaborators who've experienced the work firsthand.
          </p>
        </motion.div>
      </div>

      {/* Auto-scrolling carousel */}
      <div className="relative">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to right, #0B0B0B, transparent)' }} />
        <div className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to left, #0B0B0B, transparent)' }} />

        <div className="overflow-hidden">
          <div
            ref={trackRef}
            className="flex"
            style={{ willChange: 'transform' }}
          >
            {doubled.map((t, i) => (
              <TestimonialCard key={`${t.id}-${i}`} testimonial={t} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

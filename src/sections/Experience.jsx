// src/sections/Experience.jsx — Minimal Architectural Ledger
import { motion } from 'framer-motion';
import { FiArrowUpRight } from 'react-icons/fi';
import { experience } from '../data/experience';
import ScrollReveal from '../components/ui/ScrollReveal';

function CraftTrack({ steps, liveUrl }) {
  return (
    <div className="relative pt-2">
      {/* Subtle 1px track with traveling pixel pulse */}
      <div className="relative h-px w-full bg-white/10 overflow-hidden mb-3">
        <motion.div
          className="absolute top-0 h-full w-16"
          style={{
            background: 'linear-gradient(90deg, transparent, #44DFFF, #5CDB6F, transparent)',
          }}
          animate={{ left: ['-15%', '115%'] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: 'linear' }}
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          {steps.map((step, idx) => (
            <div key={step} className="flex items-center gap-2 sm:gap-3">
              <span className="inline-flex items-center gap-1.5 font-pixel text-xs sm:text-sm text-white/75">
                <span className="w-1.5 h-1.5 bg-primary/80" />
                {step}
              </span>
              {idx < steps.length - 1 && (
                <span className="font-pixel text-xs text-white/25">→</span>
              )}
            </div>
          ))}
        </div>

        {liveUrl && (
          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-pixel text-xs sm:text-sm text-primary hover:underline"
          >
            parmarproperties.in <FiArrowUpRight size={13} />
          </a>
        )}
      </div>
    </div>
  );
}

function ExperienceRow({ exp, index }) {
  return (
    <ScrollReveal variant="fadeUp" delay={index * 0.08}>
      <article className="border-t border-white/10 pt-10 grid md:grid-cols-[210px_1fr] gap-6 md:gap-12 items-start">
        {/* Left: Quiet Time & Stack Anchor */}
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <span
              className="w-2 h-2 shrink-0"
              style={{ background: '#5CDB6F', boxShadow: '0 0 8px rgba(92,219,111,0.65)' }}
            />
            <span className="font-pixel text-sm sm:text-base text-white/90 tracking-wide">
              {exp.period}
            </span>
          </div>
          <p className="font-pixel text-xs text-white/45 pl-4">
            {exp.duration} · {exp.type}
          </p>
        </div>

        {/* Right: Clean Editorial Content */}
        <div>
          <h3 className="font-mc text-sm sm:text-base text-white leading-snug">
            {exp.role}
          </h3>
          <p className="font-pixel text-lg sm:text-xl text-primary mt-1.5 leading-none">
            {exp.company}
          </p>

          <p className="text-white/75 text-sm sm:text-base leading-relaxed font-body mt-5 max-w-2xl">
            {exp.summary}
          </p>

          {/* Hairline Numbered Contributions */}
          <ul className="mt-7 border-t border-white/8 divide-y divide-white/6">
            {exp.highlights.map((item, idx) => (
              <li
                key={item}
                className="py-3 flex items-baseline gap-4 group"
              >
                <span className="font-pixel text-xs text-primary/70 group-hover:text-primary transition-colors shrink-0">
                  0{idx + 1}
                </span>
                <span className="text-sm text-white/70 group-hover:text-white/95 transition-colors font-body">
                  {item}
                </span>
              </li>
            ))}
          </ul>

          {/* Minimal Animated Build Track */}
          <div className="mt-6">
            <CraftTrack steps={exp.pipeline} liveUrl={exp.liveUrl} />
          </div>
        </div>
      </article>
    </ScrollReveal>
  );
}

export default function Experience() {
  return (
    <section
      id="experience"
      className="section-padding relative overflow-hidden"
      aria-label="Experience section"
    >
      <div className="container-custom relative z-10 max-w-4xl">
        {/* Minimal Header */}
        <ScrollReveal variant="fadeUp" className="mb-10">
          <span className="font-pixel text-sm sm:text-base tracking-wider text-secondary">
            ▶ Experience
          </span>
          <h2 className="font-mc mt-3 text-white" style={{ fontSize: 'clamp(16px, 2.8vw, 30px)' }}>
            Where I&apos;ve <span className="text-primary">Built</span>
          </h2>
          <p className="text-white/45 text-sm font-body mt-3 max-w-md">
            Shipping real products from scratch.
          </p>
        </ScrollReveal>

        {/* Entries */}
        <div className="space-y-12">
          {experience.map((exp, i) => (
            <ExperienceRow key={exp.id} exp={exp} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

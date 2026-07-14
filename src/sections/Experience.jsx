// src/sections/Experience.jsx
import { motion } from 'framer-motion';
import { FiMapPin, FiCalendar, FiBriefcase } from 'react-icons/fi';
import { experience } from '../data/experience';
import GlassCard from '../components/ui/GlassCard';
import Badge from '../components/ui/Badge';
import { fadeInUp, staggerContainer, staggerItem } from '../utils/animations';

export default function Experience() {
  return (
    <section id="experience" className="section-padding relative" aria-label="Experience section">
      <div className="container-custom">
        {/* Header */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold tracking-widest uppercase">
            Experience
          </span>
          <h2 className="font-heading text-4xl sm:text-5xl font-bold mt-3 text-white">
            Where I've made an impact
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-3xl mx-auto">
          {/* Vertical line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/60 via-secondary/30 to-transparent md:-translate-x-1/2" />

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            className="space-y-8"
          >
            {experience.map((exp, i) => {
              const isEven = i % 2 === 0;
              return (
                <motion.div
                  key={exp.id}
                  variants={staggerItem}
                  className={`relative flex items-start gap-6 md:gap-0 ${
                    isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Dot */}
                  <div className="absolute left-4 md:left-1/2 w-3 h-3 rounded-full bg-primary border-2 border-bg md:-translate-x-1/2 mt-5 z-10" />

                  {/* Spacer for desktop */}
                  <div className="hidden md:block md:w-1/2" />

                  {/* Card */}
                  <div className={`flex-1 ml-10 md:ml-0 ${isEven ? 'md:pl-8' : 'md:pr-8'} md:w-1/2`}>
                    <GlassCard className="p-6 gradient-border group hover:shadow-glow-sm transition-all duration-300">
                      {/* Role + type */}
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <div>
                          <h3 className="font-heading text-base font-bold text-white">
                            {exp.role}
                          </h3>
                          <a
                            href={exp.companyUrl}
                            className="text-primary text-sm font-medium hover:underline"
                          >
                            {exp.company}
                          </a>
                        </div>
                        <Badge>{exp.type}</Badge>
                      </div>

                      {/* Meta */}
                      <div className="flex flex-wrap gap-3 text-xs text-muted mb-4">
                        <span className="flex items-center gap-1">
                          <FiCalendar size={12} />
                          {exp.period}
                        </span>
                        <span className="flex items-center gap-1">
                          <FiMapPin size={12} />
                          {exp.location}
                        </span>
                      </div>

                      {/* Description */}
                      <p className="text-muted text-sm leading-relaxed">{exp.description}</p>

                      {/* Highlights */}
                      <ul className="mt-4 space-y-1.5">
                        {exp.highlights.map((h, j) => (
                          <li key={j} className="flex items-start gap-2 text-xs text-muted">
                            <span className="text-primary mt-0.5 flex-shrink-0">✦</span>
                            {h}
                          </li>
                        ))}
                      </ul>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-1.5 mt-4 pt-4 border-t border-white/5">
                        {exp.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-xs px-2 py-1 rounded-full bg-white/5 text-muted border border-white/8"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </GlassCard>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

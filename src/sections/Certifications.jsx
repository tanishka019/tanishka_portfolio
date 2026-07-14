// src/sections/Certifications.jsx
import { motion } from 'framer-motion';
import { FiExternalLink } from 'react-icons/fi';
import { certifications } from '../data/certifications';
import GlassCard from '../components/ui/GlassCard';
import { fadeInUp, staggerContainer, staggerItem } from '../utils/animations';

export default function Certifications() {
  return (
    <section id="certifications" className="section-padding relative" aria-label="Certifications section">
      <div className="container-custom">
        {/* Header */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-primary text-sm font-semibold tracking-widest uppercase">
            Certifications
          </span>
          <h2 className="font-heading text-4xl sm:text-5xl font-bold mt-3 text-white">
            Always learning
          </h2>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {certifications.map((cert) => (
            <motion.div key={cert.id} variants={staggerItem}>
              <GlassCard className="p-5 group gradient-border hover:shadow-glow-sm transition-all duration-300">
                <div className="flex items-start justify-between gap-3">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
                    style={{ background: `${cert.color}18` }}
                  >
                    {cert.icon}
                  </div>
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted hover:text-white transition-colors opacity-0 group-hover:opacity-100"
                    aria-label={`View ${cert.name} credential`}
                  >
                    <FiExternalLink size={15} />
                  </a>
                </div>

                <div className="mt-4">
                  <h3 className="font-heading text-sm font-bold text-white leading-tight">
                    {cert.name}
                  </h3>
                  <div className="flex items-center justify-between mt-2">
                    <span
                      className="text-xs font-medium"
                      style={{ color: cert.color }}
                    >
                      {cert.issuer}
                    </span>
                    <span className="text-xs text-muted">{cert.date}</span>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

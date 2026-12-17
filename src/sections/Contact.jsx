// src/sections/Contact.jsx — Minimal Pixel Beacon & Target Lock
import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail, FiArrowUpRight, FiCopy, FiCheck } from 'react-icons/fi';
import ScrollReveal from '../components/ui/ScrollReveal';

const EMAIL = '57.tanishkadhanudharmi@gmail.com';

const CHANNELS = [
  {
    id:       'github',
    code:     'CH-01',
    label:    'GitHub',
    value:    'github.com/tanishka019',
    href:     'https://github.com/tanishka019',
    color:    '#44DFFF',
    freq:     'CODE · REPOS',
    icon:     FiGithub,
    external: true,
  },
  {
    id:       'linkedin',
    code:     'CH-02',
    label:    'LinkedIn',
    value:    'Connect on LinkedIn',
    href:     'https://www.linkedin.com/in/',
    color:    '#5CDB6F',
    freq:     'CAREER · NETWORK',
    icon:     FiLinkedin,
    external: true,
  },
  {
    id:       'email',
    code:     'CH-03',
    label:    'Email',
    value:    EMAIL,
    href:     `mailto:${EMAIL}`,
    color:    '#FFAC1C',
    freq:     'DIRECT · MAILTO',
    icon:     FiMail,
    external: false,
    copyable: true,
  },
];

/* ── Animated Pixel Beacon Core ─────────────────────────── */
function SignalBeacon({ channel }) {
  return (
    <div className="relative flex flex-col items-center justify-center py-6 px-4">
      <div className="relative w-40 h-40 flex items-center justify-center">
        {/* Ambient radial glow */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          animate={{
            background: `radial-gradient(circle, ${channel.color}28 0%, transparent 70%)`,
          }}
          transition={{ duration: 0.35 }}
        />

        {/* Outer rotating pixel diamond frame */}
        <motion.div
          className="absolute w-28 h-28 border"
          animate={{
            rotate:      [45, 135, 225, 315, 405],
            borderColor: `${channel.color}44`,
          }}
          transition={{
            rotate:      { duration: 18, repeat: Infinity, ease: 'linear' },
            borderColor: { duration: 0.3 },
          }}
        />

        {/* Middle pulsing square frame */}
        <motion.div
          className="absolute w-20 h-20 border-2"
          animate={{
            scale:       [1, 1.07, 1],
            borderColor: `${channel.color}88`,
          }}
          transition={{
            scale:       { duration: 2.4, repeat: Infinity, ease: 'easeInOut' },
            borderColor: { duration: 0.3 },
          }}
        />

        {/* Vertical beacon beam */}
        <motion.div
          className="absolute w-px h-36 pointer-events-none"
          animate={{
            background: `linear-gradient(180deg, transparent, ${channel.color}88, transparent)`,
          }}
          transition={{ duration: 0.3 }}
        />

        {/* Center pixel core */}
        <motion.div
          className="relative z-10 w-10 h-10 flex items-center justify-center"
          animate={{
            backgroundColor: '#12141b',
            borderColor:     channel.color,
            boxShadow:       `0 0 22px ${channel.color}66`,
          }}
          style={{ borderWidth: 2, borderStyle: 'solid' }}
          transition={{ duration: 0.3 }}
        >
          <channel.icon size={18} style={{ color: channel.color }} />
        </motion.div>
      </div>

      {/* Frequency readout */}
      <div className="mt-2 text-center">
        <p className="font-pixel text-xs tracking-widest" style={{ color: channel.color }}>
          {channel.code} · {channel.freq}
        </p>
      </div>
    </div>
  );
}

/* ── Target-Lock Pixel Corner Brackets ──────────────────── */
function CrosshairBrackets({ color }) {
  const corner = 'absolute w-2.5 h-2.5 pointer-events-none';
  return (
    <motion.div
      layoutId="contact-target-lock"
      className="absolute inset-0 pointer-events-none"
      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
    >
      <span className={`${corner} top-0 left-0 border-t-2 border-l-2`} style={{ borderColor: color }} />
      <span className={`${corner} top-0 right-0 border-t-2 border-r-2`} style={{ borderColor: color }} />
      <span className={`${corner} bottom-0 left-0 border-b-2 border-l-2`} style={{ borderColor: color }} />
      <span className={`${corner} bottom-0 right-0 border-b-2 border-r-2`} style={{ borderColor: color }} />
    </motion.div>
  );
}

export default function Contact() {
  const [activeId, setActiveId] = useState(CHANNELS[0].id);
  const [copied, setCopied]     = useState(false);
  const timerRef                = useRef(null);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  const activeChannel = CHANNELS.find((c) => c.id === activeId) ?? CHANNELS[0];

  const handleCopyEmail = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <section
      id="contact"
      className="section-padding relative overflow-hidden"
      aria-label="Contact section"
    >
      <div className="container-custom relative z-10 max-w-4xl">
        {/* Minimal Header */}
        <ScrollReveal variant="fadeUp" className="mb-12">
          <span className="font-pixel text-sm sm:text-base tracking-wider text-secondary">
            ▶ Contact
          </span>
          <h2 className="font-mc mt-3 text-white" style={{ fontSize: 'clamp(16px, 2.8vw, 30px)' }}>
            Drop a <span className="text-primary">Signal</span>
          </h2>
        </ScrollReveal>

        {/* Minimal Unique Split: Pixel Beacon + Target-Locked Channels */}
        <ScrollReveal variant="fadeUp" delay={0.08}>
          <div className="grid md:grid-cols-[220px_1fr] gap-8 md:gap-12 items-center border-t border-white/10 pt-10">
            {/* Left: Reactive Pixel Beacon */}
            <div className="hidden md:block">
              <SignalBeacon channel={activeChannel} />
            </div>

            {/* Right: 3 Direct Channels with Snap Crosshair Brackets */}
            <div className="space-y-3">
              {CHANNELS.map((ch) => {
                const Icon     = ch.icon;
                const isActive = activeId === ch.id;

                return (
                  <div
                    key={ch.id}
                    onMouseEnter={() => setActiveId(ch.id)}
                    onFocus={() => setActiveId(ch.id)}
                    className="relative p-4 sm:p-5 transition-colors duration-200 group"
                    style={{
                      background: isActive ? 'rgba(255,255,255,0.03)' : 'transparent',
                    }}
                  >
                    {isActive && <CrosshairBrackets color={ch.color} />}

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="flex items-center gap-3.5">
                        <Icon
                          size={18}
                          className="shrink-0 transition-colors"
                          style={{ color: isActive ? ch.color : 'rgba(255,255,255,0.45)' }}
                        />
                        <span className="font-mc text-xs sm:text-sm text-white">
                          {ch.label}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 min-w-0">
                        <a
                          href={ch.href}
                          target={ch.external ? '_blank' : undefined}
                          rel={ch.external ? 'noopener noreferrer' : undefined}
                          className="inline-flex items-center gap-1.5 font-pixel text-sm sm:text-lg break-all sm:break-normal transition-colors"
                          style={{ color: isActive ? ch.color : 'rgba(255,255,255,0.72)' }}
                        >
                          <span>{ch.value}</span>
                          <FiArrowUpRight
                            size={15}
                            className="shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          />
                        </a>

                        {ch.copyable && (
                          <button
                            type="button"
                            onClick={handleCopyEmail}
                            aria-label={copied ? 'Email copied' : 'Copy email address'}
                            className="inline-flex items-center gap-1 font-pixel text-xs px-2.5 py-1 border shrink-0 transition-colors"
                            style={{
                              borderColor: copied ? '#5CDB6F' : 'rgba(255,255,255,0.16)',
                              color:       copied ? '#5CDB6F' : 'rgba(255,255,255,0.65)',
                              background:  copied ? 'rgba(92,219,111,0.12)' : 'transparent',
                            }}
                          >
                            {copied ? <FiCheck size={12} /> : <FiCopy size={12} />}
                            <span>{copied ? 'Copied' : 'Copy'}</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

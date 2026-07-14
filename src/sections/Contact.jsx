// src/sections/Contact.jsx — Minecraft Interactive Edition
import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail, FiSend } from 'react-icons/fi';
import { SiLeetcode } from 'react-icons/si';
import ScrollReveal from '../components/ui/ScrollReveal';

/* ── Social links ────────────────────────────────────── */
const SOCIALS = [
  { icon: FiGithub,    label: 'GitHub',    href: 'https://github.com/',     color: '#E8E8E8', mc: '⬛', desc: 'My code' },
  { icon: FiLinkedin,  label: 'LinkedIn',  href: 'https://linkedin.com/in/', color: '#0A66C2', mc: '🟦', desc: 'Connect' },
  { icon: SiLeetcode,  label: 'LeetCode',  href: 'https://leetcode.com/',    color: '#FFA116', mc: '⭐', desc: 'Solve' },
  { icon: FiMail,      label: 'Email',     href: 'mailto:tanishka@example.com', color: '#44DFFF', mc: '💌', desc: 'Message' },
];

/* ── Minecraft chat log lines that appear on load ───── */
const CHAT_LOG = [
  { user: 'System',    color: '#FFAC1C', text: 'Welcome to Tanishka\'s world!' },
  { user: 'System',    color: '#FFAC1C', text: 'She is online and ready to collaborate.' },
  { user: 'Tanishka',  color: '#5CDB6F', text: 'Hey there! Drop me a message below 👇' },
  { user: 'Tanishka',  color: '#5CDB6F', text: 'Open to internships, collabs & new ideas ✨' },
];

/* ── Floating pixel ──────────────────────────────────── */
function FloatingPixel({ x, y, delay, color, size = 4 }) {
  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{ left: `${x}%`, top: `${y}%`, width: size, height: size, background: color, rotate: 45 }}
      animate={{ y: [0, -50, -100], opacity: [0, 0.7, 0], scale: [1, 1.4, 0.2] }}
      transition={{ duration: 4, delay, repeat: Infinity, ease: 'easeOut' }}
    />
  );
}

/* ── Minecraft-style input ───────────────────────────── */
function McInput({ id, label, type = 'text', value, onChange, placeholder, multiline, rows = 4, accent = '#44DFFF' }) {
  const [focused, setFocused] = useState(false);
  const Tag = multiline ? 'textarea' : 'input';

  return (
    <div>
      <label
        htmlFor={id}
        className="font-pixel text-[10px] block mb-1.5"
        style={{ color: focused ? accent : 'rgba(255,255,255,0.38)' }}
      >
        {label}
      </label>
      <div className="relative">
        <Tag
          id={id}
          name={id}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          rows={multiline ? rows : undefined}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          required
          style={{
            width: '100%',
            background:  focused ? 'rgba(68,223,255,0.06)' : 'rgba(0,0,0,0.4)',
            border:      `2px solid ${focused ? accent : 'rgba(255,255,255,0.10)'}`,
            boxShadow:   focused
              ? `inset -2px -2px 0 rgba(0,0,0,0.5), 0 0 14px ${accent}30`
              : 'inset -2px -2px 0 rgba(0,0,0,0.5)',
            padding:     '12px 14px',
            color:       '#e8e8e8',
            fontSize:    '13px',
            fontFamily:  'Inter, sans-serif',
            outline:     'none',
            borderRadius: 0,
            resize:      'none',
            transition:  'all 0.2s',
          }}
          className="placeholder:text-white/20"
        />
        {/* blinking cursor line when focused + empty */}
        {focused && !value && (
          <motion.div
            className="absolute left-3.5 top-3 w-0.5 h-4 pointer-events-none"
            style={{ background: accent }}
            animate={{ opacity: [1, 0, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
          />
        )}
      </div>
    </div>
  );
}

/* ── Chat message row ────────────────────────────────── */
function ChatLine({ user, color, text, index }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), index * 600 + 400);
    return () => clearTimeout(t);
  }, [index]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="font-pixel text-[10px] leading-relaxed flex gap-2"
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.35 }}
        >
          <span style={{ color, flexShrink: 0 }}>&lt;{user}&gt;</span>
          <span className="text-white/65">{text}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ── TNT Send button ─────────────────────────────────── */
function TntButton({ loading, submitted }) {
  return (
    <motion.button
      type="submit"
      disabled={loading || submitted}
      className="w-full flex items-center justify-center gap-3 font-pixel text-xs py-4 relative overflow-hidden"
      style={{
        background:  loading ? 'rgba(255,68,68,0.15)' : 'rgba(255,68,68,0.18)',
        border:      '2px solid rgba(255,68,68,0.55)',
        color:       loading ? 'rgba(255,100,100,0.6)' : '#FF6666',
        boxShadow:   'inset -3px -3px 0 rgba(0,0,0,0.6), inset 3px 3px 0 rgba(255,255,255,0.08)',
      }}
      whileHover={!loading ? {
        boxShadow: 'inset -3px -3px 0 rgba(0,0,0,0.5), inset 3px 3px 0 rgba(255,255,255,0.12), 0 0 24px rgba(255,68,68,0.4)',
        borderColor: 'rgba(255,68,68,0.8)',
      } : {}}
      whileTap={!loading ? { scale: 0.98, x: 2, y: 2, boxShadow: 'inset 3px 3px 0 rgba(0,0,0,0.6)' } : {}}
    >
      {/* Animated TNT stripes bg on hover */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'repeating-linear-gradient(45deg, rgba(255,68,68,0.07) 0px, rgba(255,68,68,0.07) 4px, transparent 4px, transparent 12px)',
        }}
        animate={loading ? { backgroundPositionX: ['0px', '48px'] } : {}}
        transition={{ duration: 0.6, repeat: Infinity, ease: 'linear' }}
      />
      {loading ? (
        <>
          <motion.span
            animate={{ rotate: 360 }}
            transition={{ duration: 0.7, repeat: Infinity, ease: 'linear' }}
            style={{ display: 'inline-block' }}
          >⚙</motion.span>
          SENDING…
        </>
      ) : (
        <>
          <span>💥</span> SEND MESSAGE (TNT)
          <FiSend size={13} />
        </>
      )}
    </motion.button>
  );
}

/* ── Success "LEVEL UP" screen ───────────────────────── */
function SuccessScreen({ onReset }) {
  return (
    <motion.div
      className="flex flex-col items-center justify-center text-center gap-5 py-12"
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: 'spring', stiffness: 220, damping: 18 }}
    >
      {/* Spinning diamond */}
      <motion.div
        className="text-6xl"
        animate={{ rotate: [0, 360], scale: [1, 1.2, 1] }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      >
        💎
      </motion.div>

      {/* Level up flash */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="w-full"
      >
        <div
          className="font-pixel text-lg py-3 text-center"
          style={{
            background:  'rgba(92,219,111,0.12)',
            border:      '2px solid rgba(92,219,111,0.5)',
            color:       '#5CDB6F',
            boxShadow:   'inset -3px -3px 0 rgba(0,0,0,0.5), 0 0 30px rgba(92,219,111,0.25)',
          }}
        >
          ★ MESSAGE DELIVERED! ★
        </div>
      </motion.div>

      <motion.p
        className="font-pixel text-[10px] leading-loose"
        style={{ color: 'rgba(255,255,255,0.4)' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        &lt;Tanishka&gt; Thanks! I'll reply within 24h 🎮
      </motion.p>

      <motion.button
        onClick={onReset}
        className="font-pixel text-[10px] px-5 py-2.5 mt-2"
        style={{
          background: 'rgba(68,223,255,0.1)',
          border:     '2px solid rgba(68,223,255,0.35)',
          color:      '#44DFFF',
          boxShadow:  'inset -2px -2px 0 rgba(0,0,0,0.5)',
        }}
        whileHover={{ borderColor: 'rgba(68,223,255,0.7)', boxShadow: '0 0 14px rgba(68,223,255,0.3)' }}
        whileTap={{ scale: 0.95, x: 1, y: 1 }}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
      >
        ↩ Send another
      </motion.button>
    </motion.div>
  );
}

/* ═══ MAIN CONTACT SECTION ══════════════════════════════ */
export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: '-80px' });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSubmitted(true); }, 1800);
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="section-padding relative overflow-hidden"
      aria-label="Contact section"
    >
      {/* Ambient glow */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[250px] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(68,223,255,0.07) 0%, transparent 70%)' }}
      />

      {/* Floating pixels */}
      {[
        { x: 4,  y: 20, delay: 0,   color: '#44DFFF', size: 5 },
        { x: 90, y: 15, delay: 1.1, color: '#5CDB6F', size: 6 },
        { x: 50, y: 75, delay: 0.7, color: '#FFAC1C', size: 4 },
        { x: 82, y: 65, delay: 2,   color: '#44DFFF', size: 5 },
        { x: 18, y: 70, delay: 1.5, color: '#FF4444', size: 4 },
      ].map((p, i) => <FloatingPixel key={i} {...p} />)}

      <div className="container-custom relative z-10 max-w-5xl">

        {/* ── Section heading ─────────────────────────── */}
        <ScrollReveal variant="flipUp" className="text-center mb-14">
          <span className="font-pixel text-xs" style={{ color: '#5CDB6F' }}>▶ Contact</span>
          <h2 className="font-mc mt-4 text-white" style={{ fontSize: 'clamp(15px, 2.8vw, 32px)' }}>
            Let's Build <span style={{ color: '#44DFFF' }}>Something Great</span>
          </h2>
          <p className="text-white/40 mt-4 max-w-md mx-auto text-sm font-body">
            Open to internships, collaborations, and cool ideas.
            Drop a message — I respond fast!
          </p>
          <motion.div
            className="mc-divider mt-5 max-w-xs mx-auto"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.7 }}
          />
        </ScrollReveal>

        <div className="grid lg:grid-cols-[1fr_1.4fr] gap-6 items-start">

          {/* ══ LEFT: Chat log + socials ══════════════ */}
          <div className="space-y-5">

            {/* Minecraft chat window */}
            <ScrollReveal variant="fadeLeft">
              <div
                style={{
                  background: 'rgba(0,0,0,0.55)',
                  border:     '2px solid rgba(68,223,255,0.18)',
                  boxShadow:  'inset -3px -3px 0 rgba(0,0,0,0.6), inset 3px 3px 0 rgba(255,255,255,0.04)',
                }}
              >
                {/* Chat header */}
                <div
                  className="px-4 py-2 flex items-center justify-between"
                  style={{ borderBottom: '1px solid rgba(68,223,255,0.1)', background: 'rgba(68,223,255,0.06)' }}
                >
                  <span className="font-pixel text-[9px]" style={{ color: '#44DFFF' }}>💬 CHAT</span>
                  <div className="flex gap-1">
                    {['#FF5F57','#FFBD2E','#28CA41'].map(c => (
                      <div key={c} className="w-2.5 h-2.5 rounded-full" style={{ background: c }} />
                    ))}
                  </div>
                </div>

                {/* Chat messages */}
                <div className="p-4 space-y-2.5 min-h-[140px]">
                  {CHAT_LOG.map((line, i) => (
                    <ChatLine key={i} {...line} index={i} />
                  ))}
                </div>

                {/* "Typing..." footer */}
                <motion.div
                  className="px-4 py-2 border-t border-white/5"
                  animate={{ opacity: [0.4, 1, 0.4] }}
                  transition={{ duration: 1.8, repeat: Infinity }}
                >
                  <span className="font-pixel text-[9px] text-white/30">Tanishka is online…</span>
                </motion.div>
              </div>
            </ScrollReveal>

            {/* Social links as inventory slots */}
            <ScrollReveal variant="fadeLeft" delay={0.1}>
              <div
                style={{
                  border:     '2px solid rgba(255,172,28,0.18)',
                  borderBottom: 'none',
                  background: 'rgba(255,172,28,0.06)',
                  boxShadow:  'inset -2px -2px 0 rgba(0,0,0,0.4)',
                }}
                className="px-4 py-2.5"
              >
                <span className="font-pixel text-[10px]" style={{ color: '#FFAC1C' }}>
                  🔗 FIND ME ONLINE
                </span>
              </div>
              <div
                className="grid grid-cols-2 gap-0"
                style={{ border: '2px solid rgba(255,172,28,0.12)', borderTop: 'none' }}
              >
                {SOCIALS.map(({ icon: Icon, label, href, color, mc, desc }, i) => (
                  <motion.a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-4 group"
                    style={{
                      borderRight:  i % 2 === 0 ? '1px solid rgba(255,255,255,0.05)' : 'none',
                      borderBottom: i < 2       ? '1px solid rgba(255,255,255,0.05)' : 'none',
                      background:   'rgba(0,0,0,0.25)',
                    }}
                    whileHover={{
                      background: `${color}10`,
                      transition: { duration: 0.15 },
                    }}
                    whileTap={{ scale: 0.97 }}
                    initial={{ opacity: 0, y: 14 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: i * 0.1 + 0.5 }}
                  >
                    <motion.div
                      className="w-10 h-10 flex items-center justify-center shrink-0"
                      style={{
                        background: `${color}15`,
                        border:     `1px solid ${color}30`,
                        boxShadow:  'inset -2px -2px 0 rgba(0,0,0,0.4)',
                      }}
                      whileHover={{ scale: 1.12, boxShadow: `0 0 12px ${color}50` }}
                    >
                      <Icon size={18} style={{ color }} />
                    </motion.div>
                    <div>
                      <p className="font-pixel text-[10px] text-white/80 leading-none mb-1">{label}</p>
                      <p className="font-pixel text-[9px]" style={{ color: 'rgba(255,255,255,0.3)' }}>{desc}</p>
                    </div>
                  </motion.a>
                ))}
              </div>
            </ScrollReveal>

            {/* Response time badge */}
            <ScrollReveal variant="fadeLeft" delay={0.2}>
              <motion.div
                className="flex items-center gap-3 p-4"
                style={{
                  background: 'rgba(92,219,111,0.06)',
                  border:     '2px solid rgba(92,219,111,0.18)',
                  boxShadow:  'inset -2px -2px 0 rgba(0,0,0,0.4)',
                }}
              >
                <motion.div
                  className="w-3 h-3 shrink-0"
                  style={{ background: '#5CDB6F' }}
                  animate={{ boxShadow: ['0 0 4px #5CDB6F', '0 0 14px #5CDB6F', '0 0 4px #5CDB6F'] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
                <div>
                  <p className="font-pixel text-[10px]" style={{ color: '#5CDB6F' }}>ONLINE · Based in India</p>
                  <p className="font-pixel text-[9px] text-white/30 mt-1">Replies within 24 hours</p>
                </div>
              </motion.div>
            </ScrollReveal>
          </div>

          {/* ══ RIGHT: Message form ═══════════════════ */}
          <ScrollReveal variant="fadeRight" delay={0.05}>
            <div
              style={{
                background: '#0c0c0c',
                border:     '2px solid rgba(68,223,255,0.2)',
                boxShadow: `
                  inset -4px -4px 0 rgba(0,0,0,0.6),
                  inset 4px 4px 0 rgba(255,255,255,0.04),
                  0 0 40px rgba(68,223,255,0.06)
                `,
              }}
            >
              {/* Form header */}
              <div
                className="px-5 py-3 flex items-center gap-3"
                style={{ borderBottom: '1px solid rgba(68,223,255,0.1)', background: 'rgba(68,223,255,0.06)' }}
              >
                <span className="font-pixel text-[10px]" style={{ color: '#44DFFF' }}>
                  📩 DROP A MESSAGE
                </span>
                <motion.span
                  className="font-pixel text-[9px]"
                  style={{ color: 'rgba(255,255,255,0.25)' }}
                  animate={{ opacity: [0.3, 0.8, 0.3] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  [SECURE CHANNEL]
                </motion.span>
              </div>

              <div className="p-6">
                <AnimatePresence mode="wait">
                  {submitted ? (
                    <SuccessScreen
                      key="success"
                      onReset={() => { setSubmitted(false); setForm({ name: '', email: '', message: '' }); }}
                    />
                  ) : (
                    <motion.form
                      key="form"
                      onSubmit={handleSubmit}
                      className="space-y-4"
                      noValidate
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0, y: -20 }}
                    >
                      {/* Name + Email */}
                      <div className="grid sm:grid-cols-2 gap-4">
                        <McInput
                          id="name"
                          label="▶ Your Name"
                          value={form.name}
                          onChange={handleChange}
                          placeholder="Steve / Alex…"
                          accent="#5CDB6F"
                        />
                        <McInput
                          id="email"
                          label="▶ Email"
                          type="email"
                          value={form.email}
                          onChange={handleChange}
                          placeholder="you@example.com"
                          accent="#44DFFF"
                        />
                      </div>

                      {/* Message */}
                      <McInput
                        id="message"
                        label="▶ Message"
                        value={form.message}
                        onChange={handleChange}
                        placeholder="Tell me about your project, idea, or just say hi…"
                        multiline
                        rows={5}
                        accent="#FFAC1C"
                      />

                      {/* Character count */}
                      <div className="flex justify-end">
                        <span className="font-pixel text-[9px] text-white/25">
                          {form.message.length} / 500
                        </span>
                      </div>

                      {/* TNT send button */}
                      <TntButton loading={loading} submitted={submitted} />

                      {/* Fine print */}
                      <p className="font-pixel text-[8px] text-center text-white/20 leading-relaxed">
                        No spam. No creepers. Just good vibes. 🎮
                      </p>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

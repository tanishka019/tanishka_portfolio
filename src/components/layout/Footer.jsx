// src/components/layout/Footer.jsx
import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiDribbble, FiArrowUp, FiMail } from 'react-icons/fi';

const socials = [
  { icon: FiGithub, href: 'https://github.com/tanishka019', label: 'GitHub' },
  { icon: FiLinkedin, href: 'https://linkedin.com/in/', label: 'LinkedIn' },
  { icon: FiDribbble, href: 'https://dribbble.com/', label: 'Dribbble' },
  { icon: FiMail, href: 'mailto:57.tanishkadhanudharmi@gmail.com', label: 'Email' },
];

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="relative border-t border-white/5 overflow-hidden" role="contentinfo">
      {/* Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] rounded-full bg-primary/5 blur-3xl" />
      </div>

      <div className="container-custom pt-12 pb-20 md:py-12 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="text-center md:text-left">
            <p className="font-heading text-lg font-bold">
              <span className="gradient-text">T.</span>
              <span className="text-muted">design</span>
            </p>
            <p className="text-muted text-sm mt-1">
              Designing experiences people remember.
            </p>
          </div>

          {/* Socials */}
          <div className="flex items-center gap-3">
            {socials.map(({ icon: Icon, href, label }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-10 h-10 glass rounded-xl flex items-center justify-center text-muted hover:text-white hover:border-primary/30 transition-all duration-200"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <Icon size={17} />
              </motion.a>
            ))}
          </div>

          {/* Back to top */}
          <motion.button
            onClick={scrollTop}
            className="w-10 h-10 glass rounded-xl flex items-center justify-center text-muted hover:text-white hover:border-primary/30 transition-all"
            whileHover={{ scale: 1.1, y: -3 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Back to top"
          >
            <FiArrowUp size={17} />
          </motion.button>
        </div>

        <div className="mt-8 pt-6 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-muted text-xs">
            © {new Date().getFullYear()} Tanishka. Built with ♥ and too much coffee.
          </p>
          <p className="text-muted text-xs">
            Designed & developed by Tanishka
          </p>
        </div>
      </div>
    </footer>
  );
}

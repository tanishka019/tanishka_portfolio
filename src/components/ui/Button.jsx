// src/components/ui/Button.jsx
import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

const variants = {
  primary:
    'bg-gradient-to-r from-primary to-secondary text-white shadow-glow-sm hover:shadow-glow',
  secondary:
    'bg-transparent border border-white/20 text-white hover:border-primary/60 hover:bg-white/5',
  ghost:
    'bg-transparent text-muted hover:text-white hover:bg-white/5',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  onClick,
  href,
  target,
  type = 'button',
  icon,
  ...props
}) {
  const sizeClasses = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-sm',
    lg: 'px-8 py-4 text-base',
  };

  const classes = cn(
    'relative inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-300 overflow-hidden md:cursor-none select-none',
    variants[variant],
    sizeClasses[size],
    className
  );

  const content = (
    <>
      {icon && <span className="flex-shrink-0">{icon}</span>}
      <span>{children}</span>
      {/* Ripple shine on hover */}
      <motion.span
        className="absolute inset-0 rounded-full pointer-events-none"
        initial={{ opacity: 0, scale: 0 }}
        whileHover={{ opacity: 1 }}
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.1) 0%, transparent 70%)',
        }}
      />
    </>
  );

  const motionProps = {
    whileTap: { scale: 0.97 },
    whileHover: { scale: 1.03 },
    transition: { type: 'spring', stiffness: 400, damping: 20 },
  };

  if (href) {
    return (
      <motion.a href={href} target={target} className={classes} {...motionProps} {...props}>
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button type={type} onClick={onClick} className={classes} {...motionProps} {...props}>
      {content}
    </motion.button>
  );
}

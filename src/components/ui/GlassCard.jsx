// src/components/ui/GlassCard.jsx
import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

export default function GlassCard({ children, className = '', hover = true, ...props }) {
  return (
    <motion.div
      className={cn(
        'glass rounded-2xl relative overflow-hidden',
        hover && 'transition-all duration-300 hover:border-primary/20 hover:shadow-glow-sm hover:bg-white/[0.06]',
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
}

// src/components/ui/Badge.jsx
import { cn } from '../../utils/cn';

export default function Badge({ children, color, className = '' }) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border',
        className
      )}
      style={
        color
          ? {
              backgroundColor: `${color}18`,
              borderColor: `${color}30`,
              color: color,
            }
          : {
              backgroundColor: 'rgba(108,99,255,0.1)',
              borderColor: 'rgba(108,99,255,0.25)',
              color: '#a78bfa',
            }
      }
    >
      {children}
    </span>
  );
}

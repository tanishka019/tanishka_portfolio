// src/hooks/useScrollAnimation.js
import { useInView } from 'react-intersection-observer';

export function useScrollAnimation(threshold = 0.15, triggerOnce = true) {
  const { ref, inView } = useInView({ threshold, triggerOnce });
  return { ref, inView, controls: inView ? 'visible' : 'hidden' };
}

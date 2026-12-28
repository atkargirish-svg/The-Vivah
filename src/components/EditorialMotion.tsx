import { ReactNode } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

export const LUXURY_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface FadeRevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

export function FadeReveal({ children, delay = 0, y = 20, className = '' }: FadeRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.75, delay, ease: LUXURY_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ImageRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function ImageReveal({ children, delay = 0, className = '' }: ImageRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 1.03 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.95, delay, ease: LUXURY_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function GoldRule({ className = '', origin = 'left' }: { className?: string; origin?: 'left' | 'center' }) {
  return (
    <motion.div
      initial={{ scaleX: 0, opacity: 0 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.85, ease: LUXURY_EASE }}
      style={{ transformOrigin: origin }}
      className={`h-px bg-[#B99A65]/55 ${className}`}
      aria-hidden="true"
    />
  );
}

export function ScrollProgressLine() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX, transformOrigin: '0% 50%' }}
      className="fixed top-0 left-0 right-0 h-[2px] bg-[#B99A65] z-[60] pointer-events-none"
      aria-hidden="true"
    />
  );
}

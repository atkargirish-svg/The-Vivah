import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BRAND } from '../data/vivahData';
import { LUXURY_EASE } from './EditorialMotion';

const PETALS = [
  { left: '8%', size: 9, duration: '24s', delay: '-4s', color: '#FAF6ED' },
  { left: '24%', size: 7, duration: '29s', delay: '-11s', color: '#E9C98E' },
  { left: '46%', size: 10, duration: '26s', delay: '-2s', color: '#FFFDF8' },
  { left: '68%', size: 8, duration: '31s', delay: '-15s', color: '#DEC398' },
  { left: '84%', size: 9, duration: '27s', delay: '-7s', color: '#FAF6ED' },
  { left: '93%', size: 6, duration: '22s', delay: '-18s', color: '#D4B07A' },
];

/**
 * Quiet, organic wedding atmosphere: subtle cotton-paper texture,
 * warm slow-drifting golden-hour light orbs, and faint mogra/gold petals.
 * Strictly pointer-events-none and compositor-only for butter-smooth 60fps.
 */
export function WeddingAtmosphere() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      {/* Subtle handmade cotton-paper grain */}
      <div className="absolute inset-0 paper-grain" />

      {/* Warm golden-hour bokeh light orbs */}
      <div
        className="animate-float-slow absolute -top-24 -left-24 w-96 h-96 rounded-full blur-3xl opacity-45"
        style={{ background: 'radial-gradient(circle, rgba(255,248,230,0.95) 0%, rgba(255,248,230,0) 72%)' }}
      />
      <div
        className="animate-float-slow absolute top-[35%] -right-28 w-[26rem] h-[26rem] rounded-full blur-3xl opacity-35"
        style={{
          animationDelay: '-6s',
          background: 'radial-gradient(circle, rgba(185,154,101,0.45) 0%, rgba(185,154,101,0) 72%)',
        }}
      />
      <div
        className="animate-float-slow absolute bottom-[-8%] left-[25%] w-[24rem] h-[24rem] rounded-full blur-3xl opacity-30"
        style={{
          animationDelay: '-3s',
          background: 'radial-gradient(circle, rgba(132,134,101,0.34) 0%, rgba(132,134,101,0) 72%)',
        }}
      />

      {/* Delicate slow-drifting jasmine / warm gold petals */}
      {PETALS.map((p, idx) => (
        <span
          key={idx}
          className="animate-petal-drift absolute top-0 block rounded-tl-full rounded-br-full"
          style={{
            left: p.left,
            width: `${p.size}px`,
            height: `${Math.round(p.size * 1.45)}px`,
            backgroundColor: p.color,
            animationDuration: p.duration,
            animationDelay: p.delay,
            boxShadow: '0 0 8px rgba(185, 154, 101, 0.25)',
          }}
        />
      ))}
    </div>
  );
}

/**
 * Brief, graceful 0.65s invitation veil featuring the transparent THE VIVAH logo.
 * Never blocks real content for long and unmounts completely once settled.
 */
export function IntroVeil() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), 680);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.48, ease: LUXURY_EASE } }}
          className="fixed inset-0 z-[100] bg-[#FAF6ED] flex flex-col items-center justify-center pointer-events-none"
          aria-hidden="true"
        >
          <motion.img
            src={BRAND.logoDark}
            alt=""
            initial={{ opacity: 0, scale: 0.94, y: 6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.03, y: -8 }}
            transition={{ duration: 0.45, ease: LUXURY_EASE }}
            className="h-24 sm:h-28 w-auto object-contain select-none"
          />
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.55, delay: 0.08, ease: LUXURY_EASE }}
            style={{ transformOrigin: 'center' }}
            className="w-28 h-px bg-[#B99A65] mt-4"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

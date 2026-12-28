import { motion } from 'framer-motion';
import { Camera, Compass, MessageCircle, Sparkles, Star } from 'lucide-react';
import { PROCESS_STEPS } from '../data/vivahData';
import { LUXURY_EASE } from './EditorialMotion';

function StepIcon({ name }: { name: (typeof PROCESS_STEPS)[number]['icon'] }) {
  const props = { className: 'w-4 h-4 stroke-[1.5] text-[#38251D]', 'aria-hidden': true as const };
  switch (name) {
    case 'message':
      return <MessageCircle {...props} />;
    case 'compass':
      return <Compass {...props} />;
    case 'camera':
      return <Camera {...props} />;
    case 'wand':
      return <Sparkles {...props} />;
    case 'star':
      return <Star {...props} />;
  }
}

export function ProcessSection() {
  return (
    <section id="process" className="px-4 sm:px-6 lg:px-10 py-8 sm:py-12">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.65, ease: LUXURY_EASE }}
          className="rounded-[34px] glass-bubble glass-sheen p-7 sm:p-9"
        >
          <div className="relative z-10">
            <div className="text-center mb-8">
              <p className="text-[11px] tracking-[0.26em] uppercase text-[#B99A65] font-medium mb-1.5">
                How It Works
              </p>
              <h2 className="font-editorial text-[clamp(1.9rem,3.4vw,2.75rem)] leading-[1.08] text-[#38251D] font-normal">
                Connect to <span className="italic text-[#B99A65]">Celebrate.</span>
              </h2>
            </div>

            <div className="relative grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5 lg:gap-3">
              {/* Self-drawing champagne-gold connector line */}
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 1.05, delay: 0.15, ease: LUXURY_EASE }}
                style={{ transformOrigin: 'left center' }}
                className="hidden lg:block absolute top-5 left-[10%] right-[10%] h-px bg-[#B99A65]/55 pointer-events-none"
                aria-hidden="true"
              />

              {PROCESS_STEPS.map((step, idx) => (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 14, scale: 0.96 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 'some' }}
                  whileHover={{ y: -3, transition: { type: 'spring', stiffness: 380, damping: 24 } }}
                  transition={{ duration: 0.45, delay: 0.08 * idx, ease: LUXURY_EASE }}
                  className="relative flex flex-col items-center text-center group"
                >
                  <div className="relative z-10 w-10 h-10 rounded-full bg-white/88 border border-white flex items-center justify-center shadow-[0_6px_18px_-6px_rgba(56,37,29,0.22)] mb-3 group-hover:bg-[#38251D] group-hover:border-[#38251D] transition-colors duration-300">
                    <span className="group-hover:[&_svg]:text-[#FAF6ED] transition-colors">
                      <StepIcon name={step.icon} />
                    </span>
                  </div>
                  <span className="text-[10px] tracking-[0.2em] text-[#B99A65] font-medium tabular-nums">
                    {step.number}
                  </span>
                  <h3 className="font-editorial text-xl sm:text-2xl text-[#38251D] leading-tight mt-0.5">
                    {step.title}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-[#38251D]/68 font-light mt-0.5">
                    {step.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

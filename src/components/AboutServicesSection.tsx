import { motion } from 'framer-motion';
import { Camera, Clock, Film, Globe, Instagram, Sparkles } from 'lucide-react';
import { SERVICES, ServiceItem } from '../data/vivahData';
import { LUXURY_EASE } from './EditorialMotion';

function ServiceIcon({ name }: { name: ServiceItem['icon'] }) {
  const props = { className: 'w-4 h-4 stroke-[1.5] text-[#38251D]', 'aria-hidden': true as const };
  switch (name) {
    case 'camera':
      return <Camera {...props} />;
    case 'film':
      return <Film {...props} />;
    case 'clock':
      return <Clock {...props} />;
    case 'instagram':
      return <Instagram {...props} />;
    case 'sparkles':
      return <Sparkles {...props} />;
    case 'globe':
      return <Globe {...props} />;
  }
}

export function AboutServicesSection() {
  return (
    <section id="services" className="px-4 sm:px-6 lg:px-10 py-10 sm:py-14">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.6, ease: LUXURY_EASE }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7 px-2"
        >
          <div>
            <p className="text-[11px] tracking-[0.26em] uppercase text-[#B99A65] font-medium mb-2">
              What We Do
            </p>
            <h2 className="font-editorial text-[clamp(2rem,3.6vw,3rem)] leading-[1.05] text-[#38251D] font-normal">
              Stories Beyond <span className="italic text-[#B99A65]">The Ordinary.</span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#38251D]/72 font-light max-w-sm leading-relaxed">
            Your wedding cheerleaders — turning authentic moments into reels, live stories and digital invitations.
          </p>
        </motion.div>

        {/* Smooth 2-Row × 3-Column Cylindrical Frosted Bubble Cards with Specular Sheen */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {SERVICES.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              whileHover={{ y: -6, transition: { type: 'spring', stiffness: 360, damping: 26 } }}
              whileTap={{ scale: 0.985 }}
              transition={{ duration: 0.55, delay: 0.045 * idx, ease: LUXURY_EASE }}
              className="rounded-[28px] glass-bubble glass-sheen p-6 group cursor-default"
            >
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-full bg-white/80 border border-white flex items-center justify-center shadow-[inset_0_1px_0_rgba(255,255,255,0.95)] group-hover:bg-[#38251D] group-hover:border-[#38251D] transition-colors duration-300">
                    <span className="group-hover:[&_svg]:text-[#FAF6ED] transition-colors">
                      <ServiceIcon name={service.icon} />
                    </span>
                  </div>
                  <span className="text-[11px] tracking-[0.2em] text-[#B99A65] font-medium tabular-nums">
                    {service.number}
                  </span>
                </div>

                <h3 className="font-editorial text-[24px] leading-tight text-[#38251D] font-normal mb-1.5">
                  {service.title}
                </h3>
                <p className="text-[13px] text-[#38251D]/74 font-light leading-relaxed">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

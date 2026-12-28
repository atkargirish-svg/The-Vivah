import { motion } from 'framer-motion';
import { ArrowUpRight, Check } from 'lucide-react';
import { BRAND, PACKAGES, buildWhatsAppUrl } from '../data/vivahData';
import { StarMark } from './BotanicalArtwork';
import { LUXURY_EASE } from './EditorialMotion';

export function ExperiencesSection() {
  return (
    <section id="packages" className="px-4 sm:px-6 lg:px-10 py-10 sm:py-14">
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
              Signature Experiences
            </p>
            <h2 className="font-editorial text-[clamp(2rem,3.6vw,3rem)] leading-[1.05] text-[#38251D] font-normal">
              Pick Your <span className="italic text-[#B99A65]">Wedding Story.</span>
            </h2>
          </div>

          <p className="text-xs text-[#38251D]/68 max-w-xs sm:text-right leading-relaxed">
            Tailored for every celebration. Pricing is shared directly on WhatsApp during enquiry.
          </p>
        </motion.div>

        {/* 4 Rounded Cylindrical Transparent Glass Package Cards — Zero Prices */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5 items-stretch">
          {PACKAGES.map((pkg, idx) => {
            const isRoyal = Boolean(pkg.featured);

            return (
              <motion.article
                key={pkg.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                whileHover={{ y: -7, transition: { type: 'spring', stiffness: 360, damping: 26 } }}
                transition={{ duration: 0.58, delay: 0.055 * idx, ease: LUXURY_EASE }}
                className={`rounded-[32px] p-6 flex flex-col justify-between relative glass-sheen ${
                  isRoyal
                    ? 'glass-bubble-royal glass-sheen-royal text-[#FAF6ED]'
                    : 'glass-bubble text-[#38251D]'
                }`}
              >
                {/* Soft top-corner bubble sheen */}
                <div
                  className={`pointer-events-none absolute -top-12 -right-12 w-32 h-32 rounded-full blur-2xl ${
                    isRoyal ? 'bg-[#B99A65]/28' : 'bg-white/65'
                  }`}
                  aria-hidden="true"
                />

                <div className="relative z-10">
                  <div
                    className={`flex items-center justify-between pb-3.5 mb-4 border-b ${
                      isRoyal ? 'border-[#B99A65]/35' : 'border-[#B99A65]/25'
                    }`}
                  >
                    <span
                      className={`text-[10px] tracking-[0.22em] uppercase font-medium tabular-nums ${
                        isRoyal ? 'text-[#E9DDC8]' : 'text-[#B99A65]'
                      }`}
                    >
                      {pkg.index}
                    </span>

                    {pkg.badge ? (
                      <span
                        className={`inline-flex items-center gap-1 text-[10px] tracking-[0.14em] uppercase ${
                          isRoyal ? 'text-[#E9DDC8]' : 'text-[#38251D]/62'
                        }`}
                      >
                        {isRoyal && <StarMark className="w-2.5 h-2.5 text-[#D8B478]" />}
                        {pkg.badge}
                      </span>
                    ) : (
                      <span
                        className={`text-[10px] tracking-[0.14em] uppercase ${
                          isRoyal ? 'text-[#E9DDC8]/70' : 'text-[#38251D]/50'
                        }`}
                      >
                        Story
                      </span>
                    )}
                  </div>

                  {isRoyal && (
                    <img
                      src={BRAND.logoLight}
                      alt=""
                      aria-hidden="true"
                      draggable={false}
                      className="h-9 w-auto object-contain mb-3 opacity-92 select-none"
                    />
                  )}

                  <h3
                    className={`font-editorial text-[27px] leading-[1.08] font-normal mb-2 ${
                      isRoyal ? 'text-[#FFFDF8]' : 'text-[#38251D]'
                    }`}
                  >
                    {pkg.title}
                  </h3>

                  <p
                    className={`text-xs font-light leading-relaxed mb-5 ${
                      isRoyal ? 'text-[#E9DDC8]/85' : 'text-[#38251D]/70'
                    }`}
                  >
                    {pkg.tagline}
                  </p>

                  <ul className="space-y-2.5 mb-7">
                    {pkg.highlights.map((item) => (
                      <li
                        key={item}
                        className={`flex items-start gap-2.5 text-[13px] font-light ${
                          isRoyal ? 'text-[#FAF6ED]/92' : 'text-[#38251D]/85'
                        }`}
                      >
                        <span
                          className={`mt-0.5 w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${
                            isRoyal ? 'bg-[#B99A65]/28' : 'bg-[#B99A65]/18'
                          }`}
                        >
                          <Check className="w-2.5 h-2.5 text-[#B99A65] stroke-[2.2]" aria-hidden="true" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Cylindrical Pill CTA with Tactile Press */}
                <motion.a
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.96 }}
                  transition={{ type: 'spring', stiffness: 450, damping: 28 }}
                  href={buildWhatsAppUrl(pkg.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`relative z-10 w-full inline-flex items-center justify-center gap-2 rounded-full py-3.5 px-4 text-[11px] tracking-[0.18em] uppercase font-medium whitespace-nowrap transition-colors ${
                    isRoyal
                      ? 'bg-[#FAF6ED] text-[#38251D] hover:bg-[#E9DDC8]'
                      : 'bg-[#38251D] text-[#FAF6ED] hover:bg-[#4F382D]'
                  }`}
                >
                  {pkg.buttonLabel}
                  <ArrowUpRight className="w-3.5 h-3.5 stroke-[1.6]" aria-hidden="true" />
                </motion.a>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import { motion } from 'framer-motion';
import { ArrowUpRight, Instagram, MessageCircle } from 'lucide-react';
import {
  BRAND,
  GENERAL_WHATSAPP_MESSAGE,
  NAV_LINKS,
  buildWhatsAppUrl,
} from '../data/vivahData';
import { OrnamentalDivider } from './BotanicalArtwork';
import { LUXURY_EASE } from './EditorialMotion';

export function ContactFooterSection() {
  return (
    <section id="contact" className="px-4 sm:px-6 lg:px-10 pt-8 pb-10 sm:pt-10 sm:pb-12">
      <div className="max-w-5xl mx-auto space-y-5">
        {/* Final Centered Frosted Glass Bubble Contact Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.72, ease: LUXURY_EASE }}
          className="rounded-[38px] glass-bubble-strong glass-sheen px-6 py-11 sm:px-12 sm:py-14 text-center relative overflow-hidden"
        >
          <div
            className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 w-80 h-44 rounded-full bg-[#B99A65]/22 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-xl mx-auto">
            <img
              src={BRAND.logoDark}
              alt="THE VIVAH transparent original logo"
              loading="lazy"
              draggable={false}
              className="h-20 sm:h-24 w-auto object-contain mx-auto mb-4 select-none"
            />

            <h2 className="font-editorial text-[clamp(2.1rem,4.2vw,3.35rem)] leading-[1.04] text-[#38251D] font-normal mb-4">
              Let&apos;s Turn Your Wedding
              <br />
              <span className="italic text-[#B99A65]">Into A Story.</span>
            </h2>

            <OrnamentalDivider className="max-w-[200px] mx-auto mb-6" />

            <div className="flex flex-wrap items-center justify-center gap-3 mb-7 text-xs sm:text-sm text-[#38251D]/85">
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-white/70 border border-white px-4 py-2.5 inline-flex items-center gap-2 hover:bg-white transition-colors"
              >
                <Instagram className="w-3.5 h-3.5 stroke-[1.6] text-[#B99A65]" aria-hidden="true" />
                <span>{BRAND.instagramHandle}</span>
              </motion.a>

              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
                href={buildWhatsAppUrl(GENERAL_WHATSAPP_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-white/70 border border-white px-4 py-2.5 inline-flex items-center gap-2 hover:bg-white transition-colors tabular-nums"
              >
                <MessageCircle className="w-3.5 h-3.5 stroke-[1.6] text-[#B99A65]" aria-hidden="true" />
                <span>{BRAND.whatsappDisplay}</span>
              </motion.a>
            </div>

            <motion.a
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 440, damping: 28 }}
              href={buildWhatsAppUrl(GENERAL_WHATSAPP_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-[#38251D] text-[#FAF6ED] px-9 py-4 text-[11px] tracking-[0.2em] uppercase font-medium whitespace-nowrap hover:bg-[#4F382D] transition-colors shadow-[0_14px_30px_-10px_rgba(56,37,29,0.48)]"
            >
              Start Your Wedding Enquiry
              <ArrowUpRight className="w-4 h-4 stroke-[1.6]" aria-hidden="true" />
            </motion.a>

            <p className="text-[11px] text-[#38251D]/55 mt-4">
              Opens WhatsApp directly · Sending a message initiates an enquiry, not a confirmed booking.
            </p>
          </div>
        </motion.div>

        {/* Minimal Frosted Capsule Footer */}
        <footer className="rounded-[28px] sm:rounded-full glass-bubble px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-[#38251D]/80">
          <span className="text-[10px] tracking-[0.24em] uppercase text-[#B99A65] font-medium">
            {BRAND.taglineUpper}
          </span>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-[10px] tracking-[0.18em] uppercase"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-[#38251D] transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <p className="font-editorial italic text-base text-[#38251D] whitespace-nowrap">
            {BRAND.statement}
          </p>
        </footer>
      </div>
    </section>
  );
}

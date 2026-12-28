import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { GENERAL_WHATSAPP_MESSAGE, buildWhatsAppUrl } from '../data/vivahData';

export function FloatingWhatsApp() {
  return (
    <motion.a
      href={buildWhatsAppUrl(GENERAL_WHATSAPP_MESSAGE)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Enquire with THE VIVAH on WhatsApp"
      initial={{ opacity: 0, scale: 0.85, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ scale: 1.05, y: -2 }}
      whileTap={{ scale: 0.93 }}
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full glass-bubble-royal text-[#FAF6ED] px-4 py-3.5 sm:py-3"
    >
      <MessageCircle className="w-4 h-4 stroke-[1.7] text-[#E9DDC8] shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline text-[10px] tracking-[0.2em] uppercase font-medium whitespace-nowrap">
        WhatsApp
      </span>
    </motion.a>
  );
}

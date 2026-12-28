import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { BRAND, GENERAL_WHATSAPP_MESSAGE, NAV_LINKS, buildWhatsAppUrl } from '../data/vivahData';
import { LUXURY_EASE } from './EditorialMotion';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>('#home');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Scroll-spy for buttery sliding active pill
  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.href.replace('#', ''));
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveId(`#${id}`);
            }
          });
        },
        { rootMargin: '-38% 0px -52% 0px', threshold: 0.01 }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <div className="sticky top-0 z-50 px-4 sm:px-6 pt-3 pb-1 pointer-events-none">
        <header
          className={`pointer-events-auto max-w-5xl mx-auto rounded-full px-4 sm:px-5 py-2 flex items-center justify-between gap-4 transition-all duration-300 ${
            scrolled ? 'glass-bubble-strong' : 'glass-bubble'
          }`}
        >
          {/* Transparent Background-Removed Original Logo */}
          <motion.a
            href="#home"
            whileTap={{ scale: 0.95 }}
            aria-label="THE VIVAH Home"
            className="flex items-center shrink-0 hover:opacity-80 transition-opacity py-0.5"
          >
            <img
              src={BRAND.logoDark}
              alt="THE VIVAH logo"
              draggable={false}
              className="h-9 sm:h-10 w-auto object-contain select-none"
            />
          </motion.a>

          {/* Navigation Links with Sliding Frosted Active Pill */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-1 text-[11px] tracking-[0.17em] uppercase font-medium"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setActiveId(link.href)}
                  className={`relative px-3.5 py-2 rounded-full whitespace-nowrap shrink-0 transition-colors ${
                    isActive ? 'text-[#38251D]' : 'text-[#38251D]/68 hover:text-[#38251D]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-bubble"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-white/80 border border-white shadow-[0_4px_12px_-4px_rgba(56,37,29,0.16)] -z-10"
                      aria-hidden="true"
                    />
                  )}
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Tactile Capsule CTA + Mobile Trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <motion.a
              href={buildWhatsAppUrl(GENERAL_WHATSAPP_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 450, damping: 28 }}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#38251D] text-[#FAF6ED] px-5 py-2.5 text-[11px] tracking-[0.16em] uppercase font-medium whitespace-nowrap hover:bg-[#4F382D] transition-colors shadow-[0_8px_20px_-8px_rgba(56,37,29,0.5)]"
            >
              Enquire
              <ArrowUpRight className="w-3.5 h-3.5 stroke-[1.6]" aria-hidden="true" />
            </motion.a>

            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/70 border border-white/90 text-[#38251D]"
            >
              <Menu className="w-4 h-4 stroke-[1.6]" aria-hidden="true" />
            </motion.button>
          </div>
        </header>
      </div>

      {/* Smooth Frosted Mobile Menu Sheet */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            className="fixed inset-0 z-[70] bg-[#38251D]/35 backdrop-blur-md flex items-start justify-center p-4 pt-6"
            onClick={() => setMobileOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -14, scale: 0.96 }}
              transition={{ duration: 0.32, ease: LUXURY_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm rounded-[32px] glass-bubble-strong p-6 text-[#38251D]"
            >
              <div className="flex items-center justify-between pb-4 border-b border-[#B99A65]/25">
                <img
                  src={BRAND.logoDark}
                  alt="THE VIVAH logo"
                  draggable={false}
                  className="h-10 w-auto object-contain select-none"
                />
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="w-10 h-10 rounded-full bg-white/75 border border-white flex items-center justify-center text-[#38251D]"
                >
                  <X className="w-4 h-4 stroke-[1.6]" aria-hidden="true" />
                </motion.button>
              </div>

              <nav className="flex flex-col gap-1.5 py-5" aria-label="Mobile links">
                {NAV_LINKS.map((link, idx) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * idx, duration: 0.3, ease: LUXURY_EASE }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => {
                      setActiveId(link.href);
                      setMobileOpen(false);
                    }}
                    className={`rounded-full px-4 py-3 font-editorial text-2xl transition-colors flex items-center justify-between ${
                      activeId === link.href
                        ? 'bg-white/75 text-[#38251D]'
                        : 'text-[#38251D]/85 hover:bg-white/45'
                    }`}
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="w-4 h-4 stroke-[1.4] text-[#B99A65]" aria-hidden="true" />
                  </motion.a>
                ))}
              </nav>

              <motion.a
                whileTap={{ scale: 0.97 }}
                href={buildWhatsAppUrl(GENERAL_WHATSAPP_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#38251D] text-[#FAF6ED] py-3.5 text-xs tracking-[0.18em] uppercase font-medium"
              >
                Start WhatsApp Enquiry
                <ArrowUpRight className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
              </motion.a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

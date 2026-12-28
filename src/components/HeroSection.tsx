import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  PanInfo,
  motion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import {
  BRAND,
  BRAND_STORY_CARDS,
  GENERAL_WHATSAPP_MESSAGE,
  buildWhatsAppUrl,
} from '../data/vivahData';
import { BotanicalSprig } from './BotanicalArtwork';
import { LUXURY_EASE } from './EditorialMotion';

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [paused, setPaused] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const count = BRAND_STORY_CARDS.length;
  const activeCard = BRAND_STORY_CARDS[activeIndex];
  const nextCard = BRAND_STORY_CARDS[(activeIndex + 1) % count];
  const prevCard = BRAND_STORY_CARDS[(activeIndex - 1 + count) % count];

  // Subtle GPU-smooth scroll parallax on botanical sprigs
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const sprigTopY = useTransform(scrollYProgress, [0, 1], [0, -34]);
  const sprigBottomY = useTransform(scrollYProgress, [0, 1], [0, 28]);

  const goNext = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % count);
  };

  const goPrev = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + count) % count);
  };

  const jumpTo = (i: number) => {
    setDirection(i >= activeIndex ? 1 : -1);
    setActiveIndex(i);
  };

  // Gentle auto-advance, pauses cleanly while hovering or viewing lightbox
  useEffect(() => {
    if (paused || lightboxOpen) return;
    const id = window.setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % count);
    }, 4800);
    return () => window.clearInterval(id);
  }, [paused, lightboxOpen, count]);

  useEffect(() => {
    if (!lightboxOpen) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowRight') {
        setDirection(1);
        setActiveIndex((prev) => (prev + 1) % count);
      }
      if (e.key === 'ArrowLeft') {
        setDirection(-1);
        setActiveIndex((prev) => (prev - 1 + count) % count);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [lightboxOpen, count]);

  // Real touch / drag swipe handler with velocity + offset threshold
  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -55 || info.velocity.x < -380) {
      goNext();
    } else if (info.offset.x > 55 || info.velocity.x > 380) {
      goPrev();
    }
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative px-4 sm:px-6 lg:px-10 pt-5 pb-10 sm:pt-8 sm:pb-14"
    >
      {/* Gentle Parallax Botanical Sprigs */}
      <motion.div
        style={{ y: sprigTopY }}
        className="hidden lg:block absolute top-0 right-4 w-56 opacity-45 pointer-events-none"
      >
        <BotanicalSprig className="w-full rotate-180" />
      </motion.div>
      <motion.div
        style={{ y: sprigBottomY }}
        className="hidden lg:block absolute bottom-2 left-4 w-48 opacity-40 pointer-events-none"
      >
        <BotanicalSprig flip className="w-full" />
      </motion.div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center relative z-10">
        {/* Left Frosted Bubble Brand Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.78, delay: 0.12, ease: LUXURY_EASE }}
          className="lg:col-span-6 rounded-[36px] glass-bubble glass-sheen p-7 sm:p-10 lg:p-12 text-center lg:text-left"
        >
          <div className="relative z-10">
            {/* Crisp Background-Removed Original Logo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.75, delay: 0.2, ease: LUXURY_EASE }}
              className="flex justify-center lg:justify-start mb-5"
            >
              <img
                src={BRAND.logoDark}
                alt="THE VIVAH transparent original logo"
                loading="eager"
                draggable={false}
                className="h-24 sm:h-28 md:h-32 w-auto object-contain select-none"
              />
            </motion.div>

            <p className="text-[11px] tracking-[0.28em] uppercase text-[#B99A65] font-medium mb-3">
              {BRAND.taglineUpper}
            </p>

            <h1 className="font-editorial text-[clamp(2.45rem,4.9vw,4rem)] leading-[0.98] text-[#38251D] font-normal tracking-[-0.015em] mb-4">
              Your Wedding.
              <br />
              <span className="italic text-[#B99A65]">Our Storytelling.</span>
            </h1>

            <p className="text-sm sm:text-[15px] text-[#38251D]/78 font-light leading-relaxed max-w-md mx-auto lg:mx-0 mb-7">
              Yes, even if you already have videographers — we preserve the stolen glances, inside jokes, candid chaos &amp; instant reels while the excitement is still live.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
              <motion.a
                href="#packages"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: 'spring', stiffness: 440, damping: 28 }}
                className="w-full sm:w-auto inline-flex items-center justify-center rounded-full bg-[#38251D] text-[#FAF6ED] px-7 py-3.5 text-[11px] tracking-[0.2em] uppercase font-medium whitespace-nowrap hover:bg-[#4F382D] transition-colors shadow-[0_12px_26px_-10px_rgba(56,37,29,0.48)]"
              >
                Explore Packages
              </motion.a>
              <motion.a
                href={buildWhatsAppUrl(GENERAL_WHATSAPP_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: 'spring', stiffness: 440, damping: 28 }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-white/62 border border-white/90 text-[#38251D] px-7 py-3.5 text-[11px] tracking-[0.2em] uppercase font-medium whitespace-nowrap hover:bg-white/85 transition-colors backdrop-blur-md"
              >
                Let&apos;s Connect
                <ArrowUpRight className="w-3.5 h-3.5 stroke-[1.6]" aria-hidden="true" />
              </motion.a>
            </div>
          </div>
        </motion.div>

        {/* Right Interactive Swipeable Story Deck (5 Real Brand Creatives) */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.22, ease: LUXURY_EASE }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={() => setPaused(true)}
          onTouchEnd={() => setPaused(false)}
          className="lg:col-span-6 flex flex-col items-center"
        >
          <div className="relative w-full max-w-[390px] sm:max-w-[420px] aspect-square touch-pan-y">
            {/* Layered stacked background cards */}
            <motion.div
              key={`bg-prev-${prevCard.id}`}
              initial={false}
              animate={{ rotate: -5.5, x: -16, y: 10, scale: 0.92, opacity: 0.52 }}
              transition={{ duration: 0.55, ease: LUXURY_EASE }}
              className="hidden sm:block absolute inset-2 rounded-[32px] overflow-hidden border border-white/65 shadow-lg pointer-events-none"
              aria-hidden="true"
            >
              <img src={prevCard.image} alt="" draggable={false} className="w-full h-full object-cover" />
            </motion.div>

            <motion.div
              key={`bg-next-${nextCard.id}`}
              initial={false}
              animate={{ rotate: 4.5, x: 18, y: 10, scale: 0.92, opacity: 0.62 }}
              transition={{ duration: 0.55, ease: LUXURY_EASE }}
              className="hidden sm:block absolute inset-2 rounded-[32px] overflow-hidden border border-white/70 shadow-lg pointer-events-none"
              aria-hidden="true"
            >
              <img src={nextCard.image} alt="" draggable={false} className="w-full h-full object-cover" />
            </motion.div>

            {/* Primary Touch-Swipeable Card Frame */}
            <div className="relative w-full h-full rounded-[32px] glass-bubble-strong p-2.5 overflow-hidden">
              <div className="relative w-full h-full rounded-[24px] overflow-hidden bg-[#241610]">
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.div
                    key={activeCard.id}
                    custom={direction}
                    initial={{ opacity: 0, x: direction * 48, scale: 0.97 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, x: direction * -48, scale: 0.97 }}
                    transition={{ duration: 0.42, ease: LUXURY_EASE }}
                    drag="x"
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.22}
                    onDragEnd={handleDragEnd}
                    whileDrag={{ scale: 0.98, cursor: 'grabbing' }}
                    className="relative w-full h-full cursor-grab active:cursor-grabbing select-none overflow-hidden"
                  >
                    {activeCard.isTall ? (
                      <>
                        {/* Same image zoomed & blurred smoothly to fill the side edges seamlessly */}
                        <img
                          src={activeCard.image}
                          alt=""
                          aria-hidden="true"
                          draggable={false}
                          className="absolute inset-0 w-full h-full object-cover scale-125 blur-xl brightness-[0.82] saturate-[1.08] pointer-events-none select-none"
                        />
                        {/* Full uncropped 4:5 portrait slide centered sharply on top */}
                        <img
                          src={activeCard.image}
                          alt={activeCard.alt}
                          draggable={false}
                          className="relative z-10 w-full h-full object-contain pointer-events-none select-none shadow-[0_0_32px_rgba(20,12,8,0.45)]"
                        />
                      </>
                    ) : (
                      <img
                        src={activeCard.image}
                        alt={activeCard.alt}
                        draggable={false}
                        className="w-full h-full object-cover pointer-events-none select-none"
                      />
                    )}
                  </motion.div>
                </AnimatePresence>

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setLightboxOpen(true)}
                  aria-label="Expand story slide"
                  className="absolute top-3 right-3 w-10 h-10 rounded-full bg-[#241610]/55 backdrop-blur-md border border-white/30 text-[#FAF6ED] flex items-center justify-center hover:bg-[#241610]/80 transition-colors z-10"
                >
                  <Expand className="w-3.5 h-3.5 stroke-[1.6]" aria-hidden="true" />
                </motion.button>
              </div>
            </div>
          </div>

          {/* Cylindrical Glass Carousel Controls */}
          <div className="mt-5 rounded-full glass-bubble px-3 py-2 flex items-center gap-3">
            <motion.button
              type="button"
              whileTap={{ scale: 0.88 }}
              onClick={goPrev}
              aria-label="Previous brand story slide"
              className="w-9 h-9 rounded-full bg-white/75 border border-white text-[#38251D] flex items-center justify-center hover:bg-[#38251D] hover:text-[#FAF6ED] transition-colors"
            >
              <ChevronLeft className="w-4 h-4 stroke-[1.6]" aria-hidden="true" />
            </motion.button>

            <div className="flex items-center gap-2 px-1" role="tablist" aria-label="Story slides">
              {BRAND_STORY_CARDS.map((card, i) => {
                const isActive = i === activeIndex;
                return (
                  <button
                    key={card.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={card.title}
                    onClick={() => jumpTo(i)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      isActive ? 'w-7 bg-[#38251D]' : 'w-2.5 bg-[#B99A65]/45 hover:bg-[#B99A65]'
                    }`}
                  />
                );
              })}
            </div>

            <motion.button
              type="button"
              whileTap={{ scale: 0.88 }}
              onClick={goNext}
              aria-label="Next brand story slide"
              className="w-9 h-9 rounded-full bg-white/75 border border-white text-[#38251D] flex items-center justify-center hover:bg-[#38251D] hover:text-[#FAF6ED] transition-colors"
            >
              <ChevronRight className="w-4 h-4 stroke-[1.6]" aria-hidden="true" />
            </motion.button>
          </div>

          <AnimatePresence mode="wait">
            <motion.p
              key={activeCard.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3, ease: LUXURY_EASE }}
              className="text-[11px] tracking-[0.12em] text-[#38251D]/68 mt-2.5 text-center px-4"
            >
              <span className="text-[#B99A65] font-medium">{activeCard.eyebrow}</span>
              <span className="mx-2" aria-hidden="true">·</span>
              <span>{activeCard.caption}</span>
            </motion.p>
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Smooth Frosted Lightbox for Full-Size Slide View */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-[80] bg-[#1F120C]/82 backdrop-blur-md flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label={activeCard.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.93, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 10 }}
              transition={{ duration: 0.32, ease: LUXURY_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-lg w-full rounded-[32px] p-2.5 glass-bubble-strong"
            >
              <motion.button
                type="button"
                whileTap={{ scale: 0.9 }}
                onClick={() => setLightboxOpen(false)}
                aria-label="Close slide viewer"
                className="absolute top-5 right-5 z-20 w-10 h-10 rounded-full bg-[#FAF6ED]/92 text-[#38251D] flex items-center justify-center shadow"
              >
                <X className="w-4 h-4 stroke-[1.6]" aria-hidden="true" />
              </motion.button>

              <img
                src={activeCard.image}
                alt={activeCard.alt}
                draggable={false}
                className="w-full h-auto rounded-[24px] object-contain select-none"
              />

              <div className="flex items-center justify-between px-3 pt-3 pb-1 text-xs text-[#38251D]">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.94 }}
                  onClick={goPrev}
                  className="rounded-full bg-white/80 px-4 py-2 inline-flex items-center gap-1 hover:bg-white transition-colors"
                >
                  <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  Prev
                </motion.button>
                <span className="font-editorial italic text-base">{activeCard.title}</span>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.94 }}
                  onClick={goNext}
                  className="rounded-full bg-white/80 px-4 py-2 inline-flex items-center gap-1 hover:bg-white transition-colors"
                >
                  Next
                  <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

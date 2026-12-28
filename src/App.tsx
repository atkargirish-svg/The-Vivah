/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MotionConfig } from 'framer-motion';
import { ScrollProgressLine } from './components/EditorialMotion';
import { IntroVeil, WeddingAtmosphere } from './components/WeddingAtmosphere';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutServicesSection } from './components/AboutServicesSection';
import { ExperiencesSection } from './components/ExperiencesSection';
import { ProcessSection } from './components/ProcessSection';
import { ContactFooterSection } from './components/ContactFooterSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen vivah-ambient-canvas text-[#38251D] selection:bg-[#E9DDC8] selection:text-[#38251D] relative overflow-x-clip">
        <IntroVeil />
        <WeddingAtmosphere />
        <ScrollProgressLine />
        <Navbar />
        <main className="relative z-10">
          <HeroSection />
          <AboutServicesSection />
          <ExperiencesSection />
          <ProcessSection />
          <ContactFooterSection />
        </main>
        <FloatingWhatsApp />
      </div>
    </MotionConfig>
  );
}

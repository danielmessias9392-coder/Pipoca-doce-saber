/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MotionConfig } from 'motion/react';
import { AboutSection } from './components/AboutSection';
import {
  ContactSection,
  FloatingWhatsAppButton,
  Footer,
} from './components/ContactAndFooter';
import { EventBookingSection } from './components/EventBookingSection';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-cocoa-50 text-cocoa-900">
        <Navbar />
        <main className="flex-1">
          <HeroSection />
          <EventBookingSection />
          <AboutSection />
          <GallerySection />
          <ContactSection />
        </main>
        <Footer />
        <FloatingWhatsAppButton />
      </div>
    </MotionConfig>
  );
}

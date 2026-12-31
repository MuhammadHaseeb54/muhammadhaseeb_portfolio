'use client';

import { useState } from 'react';
import { AskHaseebAI } from './AskHaseebAI';
import { AwardsAndTimelineSection } from './AwardsAndTimelineSection';
import { FaqAndFooterSection } from './FaqAndFooterSection';
import { FeaturedWorksSection } from './FeaturedWorksSection';
import { HeaderAndMenu } from './HeaderAndMenu';
import { HeroSection } from './HeroSection';
import { ScrollRevealObserver } from './ScrollRevealObserver';
import { ServicesSection } from './ServicesSection';
import { TestimonialsAndPricingSection } from './TestimonialsAndPricingSection';
import { WhoAmISection } from './WhoAmISection';

export function PortfolioApp() {
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <>
      <ScrollRevealObserver />
      <HeaderAndMenu onOpenContact={() => setContactOpen(true)} />
      <main id="main-content">
        <HeroSection />
        <ServicesSection />
        <FeaturedWorksSection onOpenContact={() => setContactOpen(true)} />
        <WhoAmISection />
        <AwardsAndTimelineSection />
        <TestimonialsAndPricingSection onOpenContact={() => setContactOpen(true)} />
        <FaqAndFooterSection
          contactOpen={contactOpen}
          onOpenContact={() => setContactOpen(true)}
          onCloseContact={() => setContactOpen(false)}
        />
      </main>
      <AskHaseebAI />
    </>
  );
}

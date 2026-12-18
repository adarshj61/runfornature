import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Countdown from './components/Countdown';
import AboutEvent from './components/AboutEvent';
import RaceCategories from './components/RaceCategories';
import ParticipantBenefits from './components/ParticipantBenefits';
import PrizeMoney from './components/PrizeMoney';
import RaceSchedule from './components/RaceSchedule';
import PromotionalBanner from './components/PromotionalBanner';
import EventRules from './components/EventRules';
import FAQ from './components/FAQ';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const mainRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion || !mainRef.current) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      gsap.utils.toArray('.gsap-reveal').forEach((el) => {
        gsap.from(el, {
          y: 22,
          duration: 0.65,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: el,
            start: 'top 92%',
            once: true,
          },
        });
      });

      gsap.utils.toArray('.gsap-stagger-group').forEach((group) => {
        const cards = group.querySelectorAll('.gsap-stagger-card');
        if (!cards.length) return;
        gsap.from(cards, {
          y: 20,
          duration: 0.6,
          stagger: 0.07,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: group,
            start: 'top 90%',
            once: true,
          },
        });
      });
    }, mainRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={mainRef} className="min-h-screen flex flex-col bg-[#FAFAF8] text-[#202020]">
      <Navbar />
      <main id="main-content" className="flex-1">
        <Hero />
        <Countdown />
        <AboutEvent />
        <RaceCategories />
        <ParticipantBenefits />
        <PrizeMoney />
        <RaceSchedule />
        <PromotionalBanner />
        <EventRules />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}

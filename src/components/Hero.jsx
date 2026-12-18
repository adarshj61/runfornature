import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Calendar,
  ChevronRight,
  Clock,
  MapPin,
  Pause,
  Play,
} from 'lucide-react';
import { EVENT_URL } from '../constants/eventUrl';
import { EVENT_META } from '../data/eventData';

import heroMorningMarathon from '../assets/images/hero-morning-marathon.webp';
import heroForestTrail from '../assets/images/hero-forest-trail.webp';
import heroCommunityRace from '../assets/images/hero-community-race.webp';

const HERO_SLIDES = [
  {
    src: heroMorningMarathon,
    alt: 'Marathon runners competing together at sunrise along an open tree-lined road',
  },
  {
    src: heroForestTrail,
    alt: 'Runner pacing along a lush green forest trail surrounded by tall trees',
  },
  {
    src: heroCommunityRace,
    alt: 'Community runners moving forward together along a shaded outdoor course',
  },
];

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => setReducedMotion(mq.matches);
    updatePreference();
    mq.addEventListener('change', updatePreference);
    return () => mq.removeEventListener('change', updatePreference);
  }, []);

  useEffect(() => {
    if (isPaused || reducedMotion) return undefined;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [isPaused, reducedMotion]);

  return (
    <section
      aria-label="Run For Nature 2027 Hero"
      className="relative min-h-[min(92vh,860px)] w-full overflow-hidden bg-[#202020] text-white flex flex-col justify-end pt-28 pb-10 sm:pt-32 sm:pb-14 lg:pb-16"
    >
      {/* Background Slideshow */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === activeIndex;
          return (
            <div
              key={slide.alt}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                isActive ? 'opacity-100 z-10' : 'opacity-0 z-0'
              }`}
            >
              <img
                src={slide.src}
                alt={slide.alt}
                loading="eager"
                fetchPriority={idx === 0 ? 'high' : 'auto'}
                decoding={idx === 0 ? 'sync' : 'async'}
                className={`h-full w-full object-cover object-center ${
                  isActive && !isPaused && !reducedMotion ? 'hero-zoom-active' : ''
                }`}
              />
            </div>
          );
        })}

        {/* Athletic Contrast Scrim */}
        <div className="absolute inset-0 z-20 bg-gradient-to-r from-[#202020]/65 via-[#202020]/30 to-[#202020]/10" />
        <div className="absolute inset-0 z-20 bg-gradient-to-t from-[#202020]/70 via-[#202020]/15 to-[#202020]/25" />
      </div>

      {/* Foreground Content */}
      <div className="relative z-30 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
          {/* Left Hero Copy */}
          <div className="lg:col-span-7 min-w-0 space-y-5">
            <div className="inline-flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/15 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#90EE90]">
                {EVENT_META.subtitle}
              </span>
              <span className="inline-flex items-center rounded-full bg-[#D94E32] px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-white">
                Starting from {EVENT_META.startingPrice}
              </span>
            </div>

            <h1 className="hero-title font-display font-extrabold uppercase text-white tracking-tight">
              RUN FOR <span className="text-[#90EE90] italic">NATURE</span> 2027
            </h1>

            <p className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-wide text-white/95">
              {EVENT_META.tagline}
            </p>

            <p className="max-w-xl text-sm sm:text-base text-white/85 leading-relaxed">
              Organised by{' '}
              <strong className="font-semibold text-white">
                {EVENT_META.organiser}
              </strong>
              , with support from{' '}
              <strong className="font-semibold text-white">
                {EVENT_META.supporter}
              </strong>
              .
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href={EVENT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 rounded-full bg-[#90EE90] pl-6 pr-2.5 py-2.5 text-sm font-bold uppercase tracking-wider text-[#202020] shadow-lg transition-all duration-200 hover:bg-[#7ce47c] hover:scale-[1.02]"
              >
                <span>Register Now</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#202020] text-[#90EE90] transition-transform duration-200 group-hover:translate-x-0.5">
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </a>

              <a
                href={EVENT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/10 backdrop-blur-sm px-6 py-3.5 text-sm font-semibold uppercase tracking-wider text-white transition-all duration-200 hover:bg-white hover:text-[#202020]"
              >
                <span>View Event Details</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Event Info Panel (Inspired by reference video card) */}
          <div className="lg:col-span-5 min-w-0 flex flex-col items-stretch lg:items-end gap-4">
            <div className="w-full max-w-md rounded-3xl overflow-hidden shadow-2xl border border-white/15 bg-[#202020]/85 backdrop-blur-md">
              <div className="grid grid-cols-1 sm:grid-cols-12">
                {/* Dark Info Side */}
                <div className="sm:col-span-8 p-5 sm:p-6 space-y-3">
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#90EE90]">
                    OFFICIAL MARATHON DETAILS
                  </p>
                  <div className="space-y-2.5 text-sm text-white/90">
                    <div className="flex items-start gap-2.5">
                      <Calendar
                        className="h-4 w-4 text-[#90EE90] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span className="font-medium">{EVENT_META.dateLabel}</span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Clock
                        className="h-4 w-4 text-[#90EE90] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{EVENT_META.timeRange}</span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <MapPin
                        className="h-4 w-4 text-[#D94E32] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-medium text-white">
                          {EVENT_META.city}
                        </p>
                        <p className="text-xs text-white/70 mt-0.5">
                          Exact venue: {EVENT_META.venue}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* White Date Accent Block */}
                <div className="sm:col-span-4 bg-white text-[#202020] p-5 flex sm:flex-col items-center justify-between sm:justify-center text-center border-t sm:border-t-0 sm:border-l border-black/10">
                  <div>
                    <span className="font-display block text-4xl sm:text-5xl font-extrabold leading-none text-[#202020]">
                      31
                    </span>
                    <span className="block text-xs font-bold uppercase tracking-wider text-[#D94E32] mt-1">
                      JAN 2027
                    </span>
                  </div>
                  <span className="sm:mt-3 rounded-full bg-[#202020] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#90EE90]">
                    5K &amp; 10K
                  </span>
                </div>
              </div>
            </div>

            {/* Slideshow Controls */}
            <div className="inline-flex items-center self-start lg:self-end gap-2 rounded-full bg-[#202020]/80 backdrop-blur-sm border border-white/15 px-3 py-1.5">
              <button
                type="button"
                onClick={() => setIsPaused((prev) => !prev)}
                aria-pressed={isPaused}
                aria-label={isPaused ? 'Play hero slideshow' : 'Pause hero slideshow'}
                className="inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-xs font-medium text-white/90 hover:text-[#90EE90] transition-colors"
              >
                {isPaused ? (
                  <>
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Play</span>
                  </>
                ) : (
                  <>
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Pause</span>
                  </>
                )}
              </button>
              <span className="h-3.5 w-px bg-white/20" aria-hidden="true" />
              <div className="flex items-center gap-1.5" role="group" aria-label="Slide selection">
                {HERO_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.alt}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Show slide ${idx + 1}`}
                    aria-current={idx === activeIndex ? 'true' : undefined}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      idx === activeIndex
                        ? 'w-6 bg-[#90EE90]'
                        : 'w-2 bg-white/40 hover:bg-white/70'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

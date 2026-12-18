import { ArrowUpRight } from 'lucide-react';
import { EVENT_URL } from '../constants/eventUrl';
import promoSunriseRoad from '../assets/images/promo-sunrise-road.webp';

export default function PromotionalBanner() {
  return (
    <section
      aria-labelledby="promo-banner-heading"
      className="relative w-full overflow-hidden bg-[#202020] text-white py-24 sm:py-32"
    >
      <img
        src={promoSunriseRoad}
        alt="Runner moving along a sunlit open road during early morning light"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div
        className="absolute inset-0 bg-gradient-to-b from-[#202020]/75 via-[#202020]/65 to-[#202020]/85"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 text-center space-y-6 gsap-reveal">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#90EE90]">
          [ RUN FOR NATURE 2027 ]
        </p>

        <h2
          id="promo-banner-heading"
          className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold uppercase leading-[0.95] tracking-tight text-white"
        >
          EVERY STEP COUNTS.
          <span className="block text-[#90EE90] italic mt-1">
            RUN FOR A BETTER TOMORROW.
          </span>
        </h2>

        <p className="mx-auto max-w-2xl text-sm sm:text-base text-white/85 leading-relaxed">
          Join fellow runners in Chhatrapati Sambhajinagar on Sunday, 31 January 2027
          for a morning of endurance, community spirit, and competitive racing.
        </p>

        <div className="pt-2">
          <a
            href={EVENT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 rounded-full bg-[#90EE90] px-8 py-4 text-sm font-bold uppercase tracking-wider text-[#202020] shadow-xl transition-all duration-200 hover:bg-[#7ce47c] hover:scale-[1.03]"
          >
            <span>Register Now</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

import { ArrowUpRight, Calendar, MapPin, Ticket, Trophy } from 'lucide-react';
import { EVENT_URL } from '../constants/eventUrl';
import { EVENT_META } from '../data/eventData';

export default function FinalCTA() {
  const highlights = [
    { icon: Calendar, label: '31 January 2027' },
    { icon: MapPin, label: EVENT_META.city },
    { icon: Trophy, label: '5K and 10K categories' },
    { icon: Ticket, label: `Registration from ${EVENT_META.startingPrice}` },
  ];

  return (
    <section
      aria-labelledby="final-cta-heading"
      className="py-12 sm:py-16 px-4 sm:px-6 bg-[#FAFAF8]"
    >
      <div className="mx-auto max-w-7xl rounded-[2rem] sm:rounded-[2.5rem] bg-[#202020] text-white px-6 py-14 sm:px-12 sm:py-20 text-center shadow-2xl border border-white/10 gsap-reveal">
        <div className="mx-auto max-w-3xl space-y-6">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#90EE90]">
            [ SECURE YOUR BIB TODAY ]
          </p>

          <h2
            id="final-cta-heading"
            className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold uppercase leading-[0.95] text-white"
          >
            THE STARTING LINE IS{' '}
            <span className="italic text-[#90EE90]">WAITING FOR YOU.</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-4 text-left">
            {highlights.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="flex items-center gap-3 rounded-2xl bg-white/[0.06] border border-white/10 px-4 py-3.5"
                >
                  <Icon
                    className="h-4 w-4 text-[#90EE90] shrink-0"
                    aria-hidden="true"
                  />
                  <span className="text-xs sm:text-sm font-medium text-white/95">
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="pt-4">
            <a
              href={EVENT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-full bg-[#90EE90] px-9 py-4.5 text-base font-bold uppercase tracking-wider text-[#202020] shadow-xl transition-all duration-200 hover:bg-[#7ce47c] hover:scale-[1.03]"
            >
              <span>REGISTER NOW</span>
              <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

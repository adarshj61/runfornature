import { ArrowUpRight, Calendar, MapPin, Users } from 'lucide-react';
import { EVENT_URL } from '../constants/eventUrl';
import { EVENT_META } from '../data/eventData';
import officialBanner from '../assets/images/official-event-banner.webp';

export default function AboutEvent() {
  return (
    <section
      aria-labelledby="about-heading"
      className="py-16 sm:py-24 bg-[#FAFAF8] text-[#202020]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Official Event Poster / Visual Column */}
          <div className="lg:col-span-6 gsap-reveal">
            <div className="relative rounded-3xl overflow-hidden bg-white p-2 sm:p-3 shadow-[0_20px_50px_rgba(32,32,32,0.08)] border border-black/5">
              <div className="aspect-[1600/872] w-full overflow-hidden rounded-2xl bg-[#F0F0F0]">
                <img
                  src={officialBanner}
                  alt="Official Run For Nature 2027 Like Pari Season 1 event poster showing 10km and 5km Green Run on Sunday 31st January 2027 in Chhatrapati Sambhajinagar, organised by Young Runners Group and Marathwada Constructions"
                  loading="lazy"
                  className="h-full w-full object-contain"
                />
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-2 pb-1 text-xs text-[#707070]">
                <span className="font-semibold uppercase tracking-wider text-[#202020]">
                  Official Event Poster • Season 1
                </span>
                <span className="inline-flex items-center gap-1.5 font-medium text-[#D94E32]">
                  <span className="h-2 w-2 rounded-full bg-[#90EE90]" aria-hidden="true" />
                  5K &amp; 10K Green Run
                </span>
              </div>
            </div>
          </div>

          {/* Editorial Content Column */}
          <div className="lg:col-span-6 space-y-6 gsap-reveal">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D94E32]">
              [ ABOUT THE EVENT ]
            </p>

            <h2
              id="about-heading"
              className="section-heading font-display font-extrabold uppercase text-[#202020]"
            >
              RUN FOR NATURE.{' '}
              <span className="italic text-[#D94E32]">RUN WITH PURPOSE.</span>
            </h2>

            <p className="text-base text-[#505050] leading-relaxed">
              <strong className="font-semibold text-[#202020]">
                Run For Nature 2027 – Like Pari – Season 1
              </strong>{' '}
              is a nature-focused community marathon bringing runners together under the
              spirit of <em className="not-italic font-semibold text-[#202020]">Run. Live. Inspire!</em>{' '}
              Organised by{' '}
              <strong className="font-semibold text-[#202020]">
                {EVENT_META.organiser}
              </strong>{' '}
              with support from{' '}
              <strong className="font-semibold text-[#202020]">
                {EVENT_META.supporter}
              </strong>
              , the event invites athletes, families, and fitness enthusiasts to gather at
              dawn in Chhatrapati Sambhajinagar.
            </p>

            <p className="text-base text-[#505050] leading-relaxed">
              Featuring two competitive race distances — a fast, all-ages{' '}
              <strong className="font-semibold text-[#202020]">5K Competitive Run</strong>{' '}
              and an electronically chip-timed{' '}
              <strong className="font-semibold text-[#202020]">10K Competitive Run</strong>{' '}
              — the event delivers full race-day support, official BIBs, hydration, medical
              assistance, finisher medals, and post-run breakfast.
            </p>

            {/* Key Facts Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-2">
              <div className="rounded-2xl bg-[#F0F0F0] p-4">
                <Calendar className="h-5 w-5 text-[#D94E32] mb-2" aria-hidden="true" />
                <p className="text-xs font-semibold uppercase tracking-wider text-[#707070]">
                  Event Date
                </p>
                <p className="text-sm font-bold text-[#202020] mt-0.5">
                  31 January 2027
                </p>
              </div>
              <div className="rounded-2xl bg-[#F0F0F0] p-4">
                <MapPin className="h-5 w-5 text-[#D94E32] mb-2" aria-hidden="true" />
                <p className="text-xs font-semibold uppercase tracking-wider text-[#707070]">
                  Location
                </p>
                <p className="text-sm font-bold text-[#202020] mt-0.5">
                  Chhatrapati Sambhajinagar
                </p>
              </div>
              <div className="rounded-2xl bg-[#F0F0F0] p-4">
                <Users className="h-5 w-5 text-[#D94E32] mb-2" aria-hidden="true" />
                <p className="text-xs font-semibold uppercase tracking-wider text-[#707070]">
                  Categories
                </p>
                <p className="text-sm font-bold text-[#202020] mt-0.5">
                  5K &amp; 10K Competitive
                </p>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={EVENT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#90EE90] px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-[#202020] shadow-sm transition-all duration-200 hover:bg-[#7ce47c] hover:scale-[1.02]"
              >
                <span>Register on JoinTheEvent</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

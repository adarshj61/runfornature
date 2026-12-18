import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { EVENT_URL } from '../constants/eventUrl';
import { RACE_CATEGORIES } from '../data/eventData';

import race5kImg from '../assets/images/race-5k-community.webp';
import race10kImg from '../assets/images/race-10k-competitive.webp';

const CATEGORY_IMAGES = {
  '5k': {
    src: race5kImg,
    alt: 'Group of runners jogging outdoors together during a community 5K run',
  },
  '10k': {
    src: race10kImg,
    alt: 'Competitive athletes sprinting forward at the start of a 10K track and road race',
  },
};

export default function RaceCategories() {
  return (
    <section
      aria-labelledby="categories-heading"
      className="py-16 sm:py-24 bg-white text-[#202020]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 gsap-reveal">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D94E32]">
              [ RACE CATEGORIES ]
            </p>
            <h2
              id="categories-heading"
              className="section-heading font-display font-extrabold uppercase text-[#202020]"
            >
              CHOOSE YOUR <span className="italic text-[#D94E32]">DISTANCE</span>
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-[#707070] leading-relaxed">
            Two official competitive race categories on Sunday, 31 January 2027 in
            Chhatrapati Sambhajinagar. Select your category and register on
            JoinTheEvent.
          </p>
        </div>

        {/* Two Large Registration Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 gsap-stagger-group">
          {RACE_CATEGORIES.map((category) => {
            const media = CATEGORY_IMAGES[category.id];
            const isOrange = category.accent === 'orange';

            return (
              <article
                key={category.id}
                className="gsap-stagger-card group flex flex-col justify-between rounded-3xl bg-[#FAFAF8] border border-black/10 overflow-hidden shadow-[0_14px_40px_rgba(32,32,32,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_54px_rgba(32,32,32,0.12)]"
              >
                <div>
                  {/* Image Header */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#202020]">
                    <img
                      src={media.src}
                      alt={media.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#202020]/85 via-[#202020]/25 to-transparent" />

                    {/* Oversized Distance Overlay */}
                    <div className="absolute inset-x-5 bottom-4 flex items-end justify-between gap-4">
                      <div>
                        <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[#90EE90]">
                          COMPETITIVE CATEGORY
                        </span>
                        <div className="flex items-baseline gap-2">
                          <span className="distance-display font-display font-extrabold italic text-white">
                            {category.distance}
                          </span>
                          <span className="text-sm font-semibold uppercase tracking-wider text-white/85">
                            {category.unit}
                          </span>
                        </div>
                      </div>

                      <div className="rounded-2xl bg-[#202020]/90 backdrop-blur-sm border border-white/15 px-4 py-2.5 text-right">
                        <span className="block text-[10px] font-semibold uppercase tracking-wider text-white/70">
                          Registration Fee
                        </span>
                        <span className="font-display text-3xl font-extrabold text-[#90EE90] leading-none">
                          {category.fee}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 sm:p-8 space-y-5">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-display text-3xl font-extrabold uppercase text-[#202020]">
                        {category.title}
                      </h3>
                      <span
                        className={`rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-wider ${
                          isOrange
                            ? 'bg-[#D94E32] text-white'
                            : 'bg-[#202020] text-[#90EE90]'
                        }`}
                      >
                        {category.id === '10k' ? 'Chip Timed' : 'All Ages'}
                      </span>
                    </div>

                    <ul className="space-y-3 border-t border-black/10 pt-5">
                      {category.highlights.map((item) => (
                        <li
                          key={item.label}
                          className="flex items-start justify-between gap-4 text-sm"
                        >
                          <span className="inline-flex items-center gap-2 text-[#707070]">
                            <CheckCircle2
                              className="h-4 w-4 text-[#D94E32] shrink-0"
                              aria-hidden="true"
                            />
                            <span>{item.label}</span>
                          </span>
                          <span className="font-semibold text-[#202020] text-right">
                            {item.value}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <p className="rounded-2xl bg-[#F0F0F0] px-4 py-3 text-xs sm:text-sm text-[#555555] leading-relaxed">
                      {category.note}
                    </p>
                  </div>
                </div>

                {/* Card Footer CTA */}
                <div className="px-6 pb-6 sm:px-8 sm:pb-8 pt-1">
                  <a
                    href={EVENT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex w-full items-center justify-center gap-2.5 rounded-full px-6 py-4 text-sm font-bold uppercase tracking-wider transition-all duration-200 hover:scale-[1.01] ${
                      isOrange
                        ? 'bg-[#90EE90] text-[#202020] hover:bg-[#7ce47c]'
                        : 'bg-[#90EE90] text-[#202020] hover:bg-[#7ce47c]'
                    }`}
                  >
                    <span>{category.ctaLabel}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

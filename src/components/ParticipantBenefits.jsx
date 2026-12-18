import {
  Award,
  Camera,
  Coffee,
  Droplets,
  FileCheck2,
  HeartPulse,
  Shirt,
  Tag,
} from 'lucide-react';
import { PARTICIPANT_BENEFITS } from '../data/eventData';

const ICON_MAP = {
  Tag,
  Shirt,
  Award,
  FileCheck2,
  Coffee,
  Droplets,
  HeartPulse,
  Camera,
};

export default function ParticipantBenefits() {
  return (
    <section
      aria-labelledby="benefits-heading"
      className="py-16 sm:py-24 bg-[#FAFAF8] text-[#202020]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12 sm:mb-14 gsap-reveal">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D94E32]">
            [ PARTICIPANT BENEFITS ]
          </p>
          <h2
            id="benefits-heading"
            className="section-heading font-display font-extrabold uppercase text-[#202020]"
          >
            WHAT EVERY RUNNER <span className="italic text-[#D94E32]">RECEIVES</span>
          </h2>
          <p className="text-sm sm:text-base text-[#707070]">
            Every registered 5K and 10K participant is entitled to all eight official
            race-day inclusions.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 gsap-stagger-group">
          {PARTICIPANT_BENEFITS.map((benefit, index) => {
            const IconComponent = ICON_MAP[benefit.icon] || Award;
            const useOrangeBadge = index % 2 === 1;

            return (
              <div
                key={benefit.id}
                className="gsap-stagger-card rounded-3xl bg-white p-6 border border-black/5 shadow-[0_10px_30px_rgba(32,32,32,0.04)] flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(32,32,32,0.08)]"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span
                      className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${
                        useOrangeBadge
                          ? 'bg-[#D94E32] text-white'
                          : 'bg-[#90EE90] text-[#202020]'
                      }`}
                    >
                      <IconComponent className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-display text-3xl font-extrabold text-[#F0F0F0] select-none">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl font-bold uppercase text-[#202020] mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-sm text-[#707070] leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

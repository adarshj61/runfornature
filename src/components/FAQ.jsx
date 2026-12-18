import { useState } from 'react';
import { ArrowUpRight, Plus } from 'lucide-react';
import { EVENT_URL } from '../constants/eventUrl';
import { FAQ_ITEMS } from '../data/eventData';

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section
      aria-labelledby="faq-heading"
      className="py-16 sm:py-24 bg-[#FAFAF8] text-[#202020]"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 gsap-reveal">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D94E32]">
              [ FREQUENTLY ASKED QUESTIONS ]
            </p>
            <h2
              id="faq-heading"
              className="section-heading font-display font-extrabold uppercase text-[#202020]"
            >
              EVERYTHING YOU NEED <span className="italic text-[#D94E32]">TO KNOW</span>
            </h2>
          </div>

          <a
            href={EVENT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start md:self-auto text-sm font-bold uppercase tracking-wider text-[#202020] hover:text-[#D94E32] transition-colors"
          >
            <span>Official Event Page</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="divide-y divide-black/10 rounded-3xl bg-white border border-black/10 px-5 sm:px-8 shadow-sm gsap-reveal">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIdx === idx;
            const btnId = `faq-btn-${idx}`;
            const panelId = `faq-panel-${idx}`;

            return (
              <div key={item.q}>
                <h3>
                  <button
                    id={btnId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIdx((prev) => (prev === idx ? -1 : idx))}
                    className="flex w-full items-center justify-between gap-4 py-5 sm:py-6 text-left"
                  >
                    <span className="text-base sm:text-lg font-semibold text-[#202020]">
                      {item.q}
                    </span>
                    <span
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-full shrink-0 transition-all duration-200 ${
                        isOpen
                          ? 'bg-[#202020] text-[#90EE90] rotate-45'
                          : 'bg-[#F0F0F0] text-[#202020]'
                      }`}
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  hidden={!isOpen}
                  className="pb-6 pr-8 text-sm sm:text-base text-[#555555] leading-relaxed"
                >
                  {item.a}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { ChevronDown, ShieldAlert } from 'lucide-react';
import { EVENT_RULES } from '../data/eventData';

export default function EventRules() {
  const [openId, setOpenId] = useState(EVENT_RULES[0].id);

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      aria-labelledby="rules-heading"
      className="py-16 sm:py-24 bg-white text-[#202020]"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12 gsap-reveal">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D94E32]">
            [ IMPORTANT RULES &amp; TERMS ]
          </p>
          <h2
            id="rules-heading"
            className="section-heading font-display font-extrabold uppercase text-[#202020]"
          >
            OFFICIAL RACE <span className="italic text-[#D94E32]">GUIDELINES</span>
          </h2>
          <p className="text-sm sm:text-base text-[#707070]">
            Please review all registration, BIB timing, safety, and expo collection
            rules prior to participating.
          </p>
        </div>

        <div className="space-y-4 gsap-reveal">
          {EVENT_RULES.map((rule) => {
            const isOpen = openId === rule.id;
            const buttonId = `rule-btn-${rule.id}`;
            const panelId = `rule-panel-${rule.id}`;

            return (
              <div
                key={rule.id}
                className={`rounded-3xl border transition-colors duration-200 ${
                  isOpen
                    ? 'bg-[#FAFAF8] border-[#202020]/25 shadow-sm'
                    : 'bg-[#FAFAF8] border-black/10 hover:border-black/20'
                }`}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(rule.id)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 sm:px-7 sm:py-6 text-left"
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className={`inline-flex h-9 w-9 items-center justify-center rounded-xl shrink-0 transition-colors ${
                          isOpen
                            ? 'bg-[#202020] text-[#90EE90]'
                            : 'bg-[#F0F0F0] text-[#D94E32]'
                        }`}
                      >
                        <ShieldAlert className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="font-display text-2xl sm:text-3xl font-bold uppercase text-[#202020]">
                        {rule.title}
                      </span>
                    </span>

                    <ChevronDown
                      className={`h-5 w-5 text-[#202020] shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className="px-5 pb-6 sm:px-7 sm:pb-7"
                >
                  <ul className="space-y-3 border-t border-black/10 pt-4 text-sm sm:text-base text-[#505050]">
                    {rule.items.map((item) => (
                      <li key={item} className="flex items-start gap-3 leading-relaxed">
                        <span
                          className="mt-2 h-1.5 w-1.5 rounded-full bg-[#D94E32] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

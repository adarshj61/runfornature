import { ArrowUpRight, Info, Trophy } from 'lucide-react';
import { EVENT_URL } from '../constants/eventUrl';
import { PRIZE_CONDITIONS, PRIZE_TABLES } from '../data/eventData';

function PrizeCategoryBlock({ category }) {
  return (
    <div className="rounded-3xl bg-white/[0.04] border border-white/10 p-5 sm:p-7 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#90EE90] text-[#202020] shrink-0">
            <Trophy className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold uppercase text-white">
              {category.title}
            </h3>
            <p className="text-xs sm:text-sm text-[#90EE90] font-medium">
              {category.subtitle}
            </p>
          </div>
        </div>
      </div>

      {/* Desktop & Tablet Table */}
      <div className="hidden sm:block overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/15 text-xs font-bold uppercase tracking-wider text-white/70">
              <th scope="col" className="py-3 pr-4">
                Age Group
              </th>
              <th scope="col" className="py-3 px-4 text-right">
                First Place
              </th>
              <th scope="col" className="py-3 px-4 text-right">
                Second Place
              </th>
              <th scope="col" className="py-3 pl-4 text-right">
                Third Place
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10 text-sm">
            {category.rows.map((row) => (
              <tr key={row.group} className="hover:bg-white/[0.03] transition-colors">
                <td className="py-3.5 pr-4 font-medium text-white">{row.group}</td>
                <td className="py-3.5 px-4 text-right font-bold text-[#90EE90] tabular-nums">
                  {row.first}
                </td>
                <td className="py-3.5 px-4 text-right font-semibold text-white tabular-nums">
                  {row.second}
                </td>
                <td className="py-3.5 pl-4 text-right font-semibold text-white/85 tabular-nums">
                  {row.third}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Stacked Cards (Zero Overflow) */}
      <div className="sm:hidden space-y-3">
        {category.rows.map((row) => (
          <div
            key={row.group}
            className="rounded-2xl bg-white/[0.05] border border-white/10 p-4 space-y-2.5"
          >
            <p className="text-sm font-semibold text-white">{row.group}</p>
            <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/10 text-center">
              <div>
                <span className="block text-[10px] uppercase tracking-wider text-white/60">
                  1st Place
                </span>
                <span className="text-sm font-bold text-[#90EE90] tabular-nums">
                  {row.first}
                </span>
              </div>
              <div>
                <span className="block text-[10px] uppercase tracking-wider text-white/60">
                  2nd Place
                </span>
                <span className="text-sm font-semibold text-white tabular-nums">
                  {row.second}
                </span>
              </div>
              <div>
                <span className="block text-[10px] uppercase tracking-wider text-white/60">
                  3rd Place
                </span>
                <span className="text-sm font-semibold text-white/85 tabular-nums">
                  {row.third}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function PrizeMoney() {
  return (
    <section
      aria-labelledby="prizes-heading"
      className="py-6 sm:py-10 px-2 sm:px-6 bg-[#FAFAF8]"
    >
      <div className="mx-auto max-w-7xl rounded-[2rem] sm:rounded-[2.5rem] bg-[#202020] text-white px-4 py-14 sm:px-10 sm:py-20 shadow-2xl">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12 gsap-reveal">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D94E32]">
              [ AWARDS &amp; CASH PRIZES ]
            </p>
            <h2
              id="prizes-heading"
              className="section-heading font-display font-extrabold uppercase text-white"
            >
              COMPETE FOR <span className="italic text-[#90EE90]">PODIUM HONOURS</span>
            </h2>
          </div>

          <a
            href={EVENT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start lg:self-auto rounded-full bg-[#90EE90] px-6 py-3 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#202020] hover:bg-[#7ce47c] transition-colors"
          >
            <span>Register for Cash Prizes</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* Tables */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 sm:gap-8 gsap-reveal">
          <PrizeCategoryBlock category={PRIZE_TABLES.tenK} />
          <PrizeCategoryBlock category={PRIZE_TABLES.fiveK} />
        </div>

        {/* Official Conditions */}
        <div className="mt-8 rounded-3xl bg-white/[0.04] border border-white/10 p-6 sm:p-8 gsap-reveal">
          <div className="flex items-center gap-2.5 mb-4">
            <Info className="h-5 w-5 text-[#D94E32] shrink-0" aria-hidden="true" />
            <h3 className="font-display text-2xl font-bold uppercase text-white">
              Cash Prize Conditions
            </h3>
          </div>

          <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3 text-sm text-white/80">
            {PRIZE_CONDITIONS.map((condition) => (
              <li key={condition} className="flex items-start gap-2.5 leading-relaxed">
                <span
                  className="mt-2 h-1.5 w-1.5 rounded-full bg-[#90EE90] shrink-0"
                  aria-hidden="true"
                />
                <span>{condition}</span>
              </li>
            ))}
          </ul>

          <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs text-white/65">
            <span>
              Age-category ranges are published exactly as listed by the organiser.
            </span>
            <a
              href={EVENT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-[#90EE90] hover:underline"
            >
              <span>Check official event listing for clarification</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

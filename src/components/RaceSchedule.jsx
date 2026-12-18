import { ArrowUpRight, CalendarDays, Check, Clock, MapPin } from 'lucide-react';
import { EVENT_URL } from '../constants/eventUrl';
import { SCHEDULE_DAYS } from '../data/eventData';

export default function RaceSchedule() {
  return (
    <section
      aria-labelledby="schedule-heading"
      className="py-16 sm:py-24 bg-[#FAFAF8] text-[#202020]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 gsap-reveal">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D94E32]">
              [ RACE-DAY SCHEDULE ]
            </p>
            <h2
              id="schedule-heading"
              className="section-heading font-display font-extrabold uppercase text-[#202020]"
            >
              TWO DAYS OF <span className="italic text-[#D94E32]">MARATHON ACTION</span>
            </h2>
          </div>

          <a
            href={EVENT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start md:self-auto rounded-full bg-[#202020] px-6 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#90EE90] hover:bg-[#333333] transition-colors"
          >
            <span>Book Your Slot</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* Timeline Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 gsap-stagger-group">
          {SCHEDULE_DAYS.map((day, idx) => {
            const isRaceDay = idx === 1;
            return (
              <article
                key={day.date}
                className={`gsap-stagger-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between border ${
                  isRaceDay
                    ? 'bg-[#202020] text-white border-[#202020] shadow-xl'
                    : 'bg-white text-[#202020] border-black/10 shadow-sm'
                }`}
              >
                <div className="space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span
                      className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-widest ${
                        isRaceDay
                          ? 'bg-[#90EE90] text-[#202020]'
                          : 'bg-[#D94E32] text-white'
                      }`}
                    >
                      <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{day.dayTag}</span>
                    </span>
                    <span
                      className={`text-sm font-semibold ${
                        isRaceDay ? 'text-[#90EE90]' : 'text-[#D94E32]'
                      }`}
                    >
                      {day.date}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-3xl sm:text-4xl font-extrabold uppercase">
                      {day.title}
                    </h3>
                  </div>

                  {/* Metadata Chips */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {day.meta.map((m) => (
                      <div
                        key={m.label}
                        className={`rounded-2xl p-3.5 ${
                          isRaceDay ? 'bg-white/[0.07]' : 'bg-[#F0F0F0]'
                        }`}
                      >
                        <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider opacity-70 mb-1">
                          {m.label.toLowerCase().includes('hour') ? (
                            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                          ) : (
                            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                          <span>{m.label}</span>
                        </div>
                        <p className="text-sm font-semibold">{m.value}</p>
                      </div>
                    ))}
                  </div>

                  {/* Key Instructions */}
                  <ul
                    className={`space-y-3 pt-4 border-t ${
                      isRaceDay ? 'border-white/10' : 'border-black/10'
                    }`}
                  >
                    {day.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm leading-relaxed"
                      >
                        <Check
                          className={`h-4 w-4 shrink-0 mt-1 ${
                            isRaceDay ? 'text-[#90EE90]' : 'text-[#D94E32]'
                          }`}
                          aria-hidden="true"
                        />
                        <span className={isRaceDay ? 'text-white/85' : 'text-[#505050]'}>
                          {point}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-4">
                  <a
                    href={EVENT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors ${
                      isRaceDay
                        ? 'bg-[#90EE90] text-[#202020] hover:bg-[#7ce47c]'
                        : 'bg-[#202020] text-white hover:bg-[#333333]'
                    }`}
                  >
                    <span>Register Now</span>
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

import { useEffect, useState } from 'react';
import { Timer } from 'lucide-react';
import { EVENT_META } from '../data/eventData';

const TARGET_TIMESTAMP = Date.parse(EVENT_META.targetIso);

function computeTimeRemaining() {
  const diff = TARGET_TIMESTAMP - Date.now();
  if (Number.isNaN(diff) || diff <= 0) {
    return {
      isLiveOrPassed: true,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    isLiveOrPassed: false,
    days,
    hours,
    minutes,
    seconds,
  };
}

function padTwo(value) {
  return String(value).padStart(2, '0');
}

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState(() => computeTimeRemaining());

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setTimeLeft(computeTimeRemaining());
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, []);

  const units = [
    { label: 'Days', value: String(timeLeft.days) },
    { label: 'Hours', value: padTwo(timeLeft.hours) },
    { label: 'Minutes', value: padTwo(timeLeft.minutes) },
    { label: 'Seconds', value: padTwo(timeLeft.seconds) },
  ];

  return (
    <section
      aria-label="Event countdown"
      className="bg-[#202020] text-white border-t border-white/10 py-10 sm:py-12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#D94E32]">
              <Timer className="h-4 w-4" aria-hidden="true" />
              <span>COUNTDOWN TO RACE DAY</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-wide">
              31 January 2027 • 5:00 AM IST
            </h2>
            <p className="text-xs sm:text-sm text-[#A8A8A8]">
              Synchronised to Indian Standard Time (+05:30)
            </p>
          </div>

          {timeLeft.isLiveOrPassed ? (
            <div className="rounded-2xl bg-[#90EE90] px-6 py-4 text-[#202020] font-display text-xl sm:text-2xl font-extrabold uppercase tracking-wide">
              Race Day Is Here — See You at the Starting Line!
            </div>
          ) : (
            <div
              className="grid grid-cols-4 gap-2 sm:gap-4 w-full lg:w-auto"
              role="timer"
              aria-live="off"
            >
              {units.map((unit) => (
                <div
                  key={unit.label}
                  className="rounded-2xl bg-white/[0.06] border border-white/10 px-1.5 py-3 sm:px-6 sm:py-4 text-center sm:min-w-[100px]"
                >
                  <span className="font-display block text-2xl sm:text-5xl font-extrabold leading-none text-[#90EE90] tabular-nums">
                    {unit.value}
                  </span>
                  <span className="mt-1.5 block text-[10px] sm:text-xs font-semibold uppercase tracking-wider sm:tracking-widest text-white/75">
                    {unit.label}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

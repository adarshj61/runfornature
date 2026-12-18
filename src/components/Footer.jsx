import { ArrowUpRight } from 'lucide-react';
import { EVENT_URL } from '../constants/eventUrl';
import { EVENT_META } from '../data/eventData';

export default function Footer() {
  return (
    <footer className="bg-[#202020] text-white pt-16 pb-10 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Info Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-14">
          {/* Event Summary */}
          <div className="space-y-3">
            <h3 className="font-display text-lg font-bold uppercase tracking-wider text-white">
              EVENT <span className="text-[#90EE90]">/</span>
            </h3>
            <p className="text-sm font-semibold text-white">
              {EVENT_META.title} – {EVENT_META.subtitle}
            </p>
            <p className="text-sm text-white/70">{EVENT_META.tagline}</p>
            <p className="text-xs text-white/60">
              {EVENT_META.dateLabel} • {EVENT_META.timeRange}
            </p>
            <p className="text-xs text-white/60">{EVENT_META.city}</p>
          </div>

          {/* Organiser & Support */}
          <div className="space-y-3">
            <h3 className="font-display text-lg font-bold uppercase tracking-wider text-white">
              ORGANISERS <span className="text-[#90EE90]">/</span>
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <span className="block text-xs uppercase tracking-wider text-white/50">
                  Event Organiser
                </span>
                <span className="font-medium text-white">{EVENT_META.organiser}</span>
              </li>
              <li>
                <span className="block text-xs uppercase tracking-wider text-white/50">
                  Supporting Organisation
                </span>
                <span className="font-medium text-white">{EVENT_META.supporter}</span>
              </li>
            </ul>
          </div>

          {/* Race Categories */}
          <div className="space-y-3">
            <h3 className="font-display text-lg font-bold uppercase tracking-wider text-white">
              CATEGORIES <span className="text-[#90EE90]">/</span>
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={EVENT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/80 hover:text-[#90EE90] transition-colors inline-flex items-center gap-1.5"
                >
                  <span>5K Competitive Run — ₹499</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={EVENT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/80 hover:text-[#90EE90] transition-colors inline-flex items-center gap-1.5"
                >
                  <span>10K Competitive Run — ₹699</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          {/* Official Links */}
          <div className="space-y-3">
            <h3 className="font-display text-lg font-bold uppercase tracking-wider text-white">
              OFFICIAL LINKS <span className="text-[#90EE90]">/</span>
            </h3>
            <div className="flex flex-col items-start gap-3">
              <a
                href={EVENT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#90EE90] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#202020] hover:bg-[#7ce47c] transition-colors"
              >
                <span>Register Now</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={EVENT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-white/80 hover:text-[#90EE90] transition-colors inline-flex items-center gap-1.5"
              >
                <span>Official Event Website (JoinTheEvent)</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Signature Oversized Typographic Wordmark */}
        <div className="py-4 text-center overflow-hidden select-none" aria-hidden="true">
          <p className="footer-wordmark font-display font-extrabold uppercase tracking-tight">
            RUN FOR NATURE
          </p>
        </div>

        {/* Bottom Bar */}
        <div className="mt-6 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/55 text-center sm:text-left">
          <p>
            Run For Nature 2027 – Like Pari – Season 1 • {EVENT_META.organiser}
          </p>
          <p>
            {EVENT_META.dateLabel} • {EVENT_META.city}
          </p>
        </div>
      </div>
    </footer>
  );
}

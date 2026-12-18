import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { EVENT_URL } from '../constants/eventUrl';
import { NAV_LINKS } from '../data/eventData';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <header className="fixed inset-x-0 top-3 sm:top-5 z-50 px-3 sm:px-6 pointer-events-none">
      <div className="mx-auto max-w-7xl pointer-events-auto">
        <nav
          aria-label="Primary navigation"
          className="flex items-center justify-between gap-4 rounded-full bg-[#202020]/95 backdrop-blur-md px-4 py-2.5 sm:px-6 sm:py-3 text-white shadow-[0_12px_36px_rgba(0,0,0,0.28)] border border-white/10"
        >
          {/* Wordmark */}
          <a
            href={EVENT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 shrink-0 group rounded-full pr-1"
            aria-label="Run For Nature 2027 official event page"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#90EE90] text-[#202020] transition-transform duration-300 group-hover:scale-105">
              <svg
                viewBox="0 0 24 24"
                className="h-4.5 w-4.5"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M5 19C5 11.5 10.5 5.5 19 4C18 12.5 12.5 18 5 19Z"
                  fill="currentColor"
                />
                <path
                  d="M5 19C8.5 14 12.5 10 17.5 6"
                  stroke="#202020"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <span className="font-display text-lg sm:text-xl font-extrabold uppercase tracking-wider leading-none">
              Run For <span className="text-[#90EE90] italic">Nature</span>
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <ul className="hidden lg:flex items-center gap-7 text-sm font-medium">
            {NAV_LINKS.map((item) => (
              <li key={item.label}>
                <a
                  href={EVENT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/90 hover:text-[#90EE90] transition-colors duration-200 py-1 whitespace-nowrap"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Desktop CTA + Mobile Toggle */}
          <div className="flex items-center gap-2.5">
            <a
              href={EVENT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#90EE90] px-5 py-2 text-xs sm:text-sm font-bold uppercase tracking-wide text-[#202020] transition-all duration-200 hover:bg-[#7de67d] hover:scale-[1.02] whitespace-nowrap"
            >
              <span>Register Now</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        <div
          id="mobile-nav-drawer"
          className={`lg:hidden overflow-hidden transition-all duration-300 ease-out ${
            mobileOpen
              ? 'max-h-[420px] opacity-100 mt-2.5'
              : 'max-h-0 opacity-0 mt-0 pointer-events-none'
          }`}
        >
          <div className="rounded-3xl bg-[#202020]/98 backdrop-blur-md p-5 text-white shadow-2xl border border-white/10">
            <ul className="flex flex-col divide-y divide-white/10">
              {NAV_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={EVENT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between py-3.5 text-base font-medium text-white/95 hover:text-[#90EE90] transition-colors"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-4 w-4 text-[#90EE90]" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-4 pt-2">
              <a
                href={EVENT_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#90EE90] px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-[#202020] hover:bg-[#7de67d] transition-colors"
              >
                <span>Register Now</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

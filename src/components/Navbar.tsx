import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, MessageCircle, X } from 'lucide-react';
import { BUSINESS_INFO, WHATSAPP_MESSAGES, buildWhatsAppUrl } from '../data/business';

const NAV_ITEMS = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About', end: false },
  { to: '/real-estate', label: 'Real Estate', end: false },
  { to: '/building-materials', label: 'Materials', end: false },
  { to: '/contact', label: 'Contact', end: false },
] as const;

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8 lg:px-8">
        {/* Zone 1: Brand mark + single-line wordmark */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="flex shrink-0 items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1B34]"
        >
          <img
            src={BUSINESS_INFO.logoPath}
            alt="Property Vendor Nigeria logo"
            className="h-9 w-9 shrink-0 rounded border border-slate-200 bg-[#0B1B34] object-cover"
          />
          <span className="font-display text-base font-bold tracking-tight whitespace-nowrap text-[#0B1B34] sm:text-lg">
            {BUSINESS_INFO.name}
          </span>
        </Link>

        {/* Zone 2: 5 concise single-line text navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-6 md:flex lg:gap-8"
        >
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B1B34] ${
                  isActive
                    ? 'text-[#0B1B34] after:absolute after:inset-x-0 after:-bottom-[1px] after:h-0.5 after:bg-[#C69738]'
                    : 'text-slate-600 hover:text-[#0B1B34]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Primary action + mobile toggle */}
        <div className="flex shrink-0 items-center gap-2">
          <a
            href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-[40px] items-center gap-2 rounded bg-[#0B1B34] px-4 py-2 text-xs font-semibold tracking-wide whitespace-nowrap text-white transition-colors duration-150 hover:bg-[#13294B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C69738] sm:inline-flex"
          >
            <MessageCircle className="h-3.5 w-3.5 text-[#DFB457]" aria-hidden="true" />
            <span>WhatsApp Enquiry</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded border border-slate-200 text-[#0B1B34] transition-colors hover:bg-[#F4F6F9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1B34] md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-slate-200 bg-white px-4 py-4 md:hidden"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex min-h-[44px] items-center rounded px-3 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#F4F6F9] font-semibold text-[#0B1B34]'
                      : 'text-slate-700 hover:bg-[#F4F6F9] hover:text-[#0B1B34]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="mt-3 border-t border-slate-200 pt-3">
            <a
              href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded bg-[#0B1B34] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#13294B]"
            >
              <MessageCircle className="h-4 w-4 text-[#DFB457]" aria-hidden="true" />
              <span>WhatsApp Enquiry</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

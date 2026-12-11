import { Link } from 'react-router-dom';
import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO, WHATSAPP_MESSAGES, buildWhatsAppUrl } from '../data/business';

export function Footer() {
  return (
    <footer className="border-t border-[#1D3A66] bg-[#0B1B34] text-slate-200">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link to="/" className="inline-flex items-center gap-3">
              <img
                src={BUSINESS_INFO.logoPath}
                alt="Property Vendor Nigeria logo"
                loading="lazy"
                className="h-11 w-11 rounded border border-[#1D3A66] bg-[#071224] object-cover"
              />
              <div>
                <p className="font-display text-base font-bold tracking-tight text-white">
                  {BUSINESS_INFO.name}
                </p>
                <p className="text-xs text-[#DFB457]">{BUSINESS_INFO.shortDomain}</p>
              </div>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              Real estate advisory, property and building inspections, project management, and
              quality building materials in Benin City, Edo State.
            </p>
          </div>

          {/* Navigation Column */}
          <div>
            <h2 className="font-display text-sm font-semibold tracking-wide text-white">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-slate-300 transition-colors hover:text-[#DFB457]">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-slate-300 transition-colors hover:text-[#DFB457]">
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/real-estate"
                  className="text-slate-300 transition-colors hover:text-[#DFB457]"
                >
                  Real Estate Services
                </Link>
              </li>
              <li>
                <Link
                  to="/building-materials"
                  className="text-slate-300 transition-colors hover:text-[#DFB457]"
                >
                  Building Materials
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-slate-300 transition-colors hover:text-[#DFB457]"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Divisions Column */}
          <div>
            <h2 className="font-display text-sm font-semibold tracking-wide text-white">
              Business Divisions
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              <li>
                <Link to="/real-estate" className="transition-colors hover:text-[#DFB457]">
                  Property Sales &amp; Appraisal
                </Link>
              </li>
              <li>
                <Link to="/real-estate" className="transition-colors hover:text-[#DFB457]">
                  Project Management &amp; Inspections
                </Link>
              </li>
              <li>
                <Link to="/building-materials" className="transition-colors hover:text-[#DFB457]">
                  Cement, POP &amp; Ceiling Boards
                </Link>
              </li>
              <li>
                <Link to="/building-materials" className="transition-colors hover:text-[#DFB457]">
                  Iron Rods &amp; Swimming Pools
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h2 className="font-display text-sm font-semibold tracking-wide text-white">
              Office &amp; Direct Contact
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#DFB457]" aria-hidden="true" />
                <span>{BUSINESS_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#DFB457]" aria-hidden="true" />
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="tabular-nums transition-colors hover:text-[#DFB457]"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </li>
              <li className="pt-1">
                <a
                  href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded border border-[#C69738]/60 bg-[#13294B] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:border-[#DFB457] hover:bg-[#1D3A66]"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-[#DFB457]" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#1D3A66] pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights reserved.
          </p>
          <p>
            Benin City, Edo State, Nigeria · Google Rating{' '}
            <span className="tabular-nums text-slate-200">
              {BUSINESS_INFO.ratingValue}/5 ({BUSINESS_INFO.reviewCount} reviews)
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}

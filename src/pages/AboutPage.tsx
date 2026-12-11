import { Link } from 'react-router-dom';
import { ArrowRight, Building2, MapPin, MessageCircle, Package, Phone } from 'lucide-react';
import {
  BUILDING_MATERIALS,
  BUSINESS_INFO,
  COMPANY_VALUES,
  IMAGES,
  REAL_ESTATE_SERVICES,
  WHATSAPP_MESSAGES,
  buildWhatsAppUrl,
} from '../data/business';
import { usePageMeta } from '../hooks/usePageMeta';
import { ResilientImage } from '../components/ResilientImage';

export function AboutPage() {
  usePageMeta(
    'About Us | Property Vendor Nigeria',
    'Learn about Property Vendor Nigeria in Benin City, Edo State—our real estate services division, building materials division, and commitment to professionalism, transparency, and customer service.'
  );

  return (
    <>
      {/* Page Header */}
      <section className="border-b border-slate-200 bg-[#0B1B34] py-14 text-white lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-wider text-[#DFB457]">About Us</p>
          <h1 className="font-display mt-2 max-w-2xl text-[clamp(2rem,3.5vw,3rem)] leading-[1.15] font-bold tracking-tight text-balance">
            Serving Property Buyers, Builders, and Contractors in Benin City
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
            Located at Nipost, opposite UNIBEN, Benin City 300005, Edo State, Property Vendor Nigeria
            connects practical real estate services with dependable building materials supply.
          </p>
        </div>
      </section>

      {/* Company Overview & Uploaded Brand Identity */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-stretch gap-10 lg:grid-cols-12">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-xs font-semibold tracking-wider text-[#9D721C]">
                Company Overview
              </p>
              <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-balance text-[#0B1B34] sm:text-3xl">
                Built Around Two Clear Operational Pillars
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Real estate decisions and construction projects frequently overlap. Buyers need
                careful property and building inspections before committing funds, while project
                owners need reliable access to core structural and finishing materials.
              </p>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Property Vendor Nigeria bridges these two needs from a single accessible Benin City
                office—giving clients clear communication, on-the-ground service, and direct
                enquiry channels via phone and WhatsApp.
              </p>

              <div className="mt-6 rounded-md border border-slate-200 bg-[#F4F6F9] p-5">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#9D721C]" aria-hidden="true" />
                  <div>
                    <p className="font-display text-sm font-bold text-[#0B1B34]">Office Location</p>
                    <p className="mt-1 text-sm text-slate-600">{BUSINESS_INFO.address}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
              <div className="overflow-hidden rounded-md border border-slate-200 bg-[#0B1B34]">
                <img
                  src={IMAGES.logo}
                  alt="Property Vendor Nigeria office signage and logo"
                  loading="lazy"
                  className="h-full min-h-[240px] w-full object-cover"
                />
              </div>
              <div className="overflow-hidden rounded-md border border-slate-200">
                <ResilientImage
                  src={IMAGES.realEstateDuplex}
                  alt="Contemporary residential architecture in Benin City"
                  className="h-full min-h-[240px] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Two Divisions Overview */}
      <section className="border-y border-slate-200 bg-[#F4F6F9] py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#9D721C]">Our Divisions</p>
            <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-balance text-[#0B1B34] sm:text-3xl">
              Dedicated Real Estate &amp; Building Materials Operations
            </h2>
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-2">
            <div className="rounded-md border border-slate-200 bg-white p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <Building2 className="h-6 w-6 text-[#0B1B34]" aria-hidden="true" />
                <h3 className="font-display text-xl font-bold tracking-tight text-[#0B1B34]">
                  Real Estate Division
                </h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Supporting property acquisitions, valuations, site inspections, and construction
                supervision with practical local coordination across Benin City and Edo State.
              </p>
              <ul className="mt-5 space-y-2 border-t border-slate-200 pt-4 text-sm text-[#0B1B34]">
                {REAL_ESTATE_SERVICES.map((s) => (
                  <li key={s.id} className="flex items-center gap-2">
                    <span className="tabular-nums text-xs font-semibold text-[#9D721C]">
                      {s.index}.
                    </span>
                    <span>{s.title}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/real-estate"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1B34] underline decoration-[#C69738] decoration-2 underline-offset-4 hover:text-[#1D3A66]"
              >
                <span>Explore Real Estate Services</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="rounded-md border border-slate-200 bg-white p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <Package className="h-6 w-6 text-[#0B1B34]" aria-hidden="true" />
                <h3 className="font-display text-xl font-bold tracking-tight text-[#0B1B34]">
                  Building Materials Division
                </h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Supplying essential structural, ceiling, and swimming pool materials with direct
                WhatsApp and phone verification for current pricing and availability.
              </p>
              <ul className="mt-5 space-y-2 border-t border-slate-200 pt-4 text-sm text-[#0B1B34]">
                {BUILDING_MATERIALS.map((m) => (
                  <li key={m.id} className="flex items-center gap-2">
                    <span className="tabular-nums text-xs font-semibold text-[#9D721C]">
                      {m.index}.
                    </span>
                    <span>{m.name}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/building-materials"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1B34] underline decoration-[#C69738] decoration-2 underline-offset-4 hover:text-[#1D3A66]"
              >
                <span>Explore Building Materials</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#9D721C]">Our Values</p>
            <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-balance text-[#0B1B34] sm:text-3xl">
              How We Work With Clients
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {COMPANY_VALUES.map((val) => (
              <div key={val.index} className="rounded-md border border-slate-200 bg-white p-6">
                <p className="font-display text-xs font-semibold tabular-nums text-[#9D721C]">
                  {val.index}
                </p>
                <h3 className="font-display mt-2 text-lg font-bold tracking-tight text-[#0B1B34]">
                  {val.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{val.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Enquiry Strip */}
      <section className="border-t border-slate-200 bg-[#F4F6F9] py-14">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div>
            <h2 className="font-display text-xl font-bold tracking-tight text-[#0B1B34] sm:text-2xl">
              Have a Question for Our Team?
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Contact us directly by phone, WhatsApp, or visit our office opposite UNIBEN.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded bg-[#0B1B34] px-5 py-2.5 text-sm font-semibold whitespace-nowrap text-white transition-colors hover:bg-[#13294B]"
            >
              <MessageCircle className="h-4 w-4 text-[#DFB457]" aria-hidden="true" />
              <span>Message on WhatsApp</span>
            </a>
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex min-h-[44px] items-center gap-2 rounded border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold whitespace-nowrap text-[#0B1B34] transition-colors hover:border-[#0B1B34]"
            >
              <Phone className="h-4 w-4 text-[#9D721C]" aria-hidden="true" />
              <span className="tabular-nums">{BUSINESS_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

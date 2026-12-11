import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  MapPin,
  MessageCircle,
  Package,
  Phone,
  Star,
} from 'lucide-react';
import {
  BUILDING_MATERIALS,
  BUSINESS_INFO,
  IMAGES,
  REAL_ESTATE_SERVICES,
  WHATSAPP_MESSAGES,
  buildWhatsAppUrl,
} from '../data/business';
import { usePageMeta } from '../hooks/usePageMeta';
import { ResilientImage } from '../components/ResilientImage';

const WHY_CHOOSE_US = [
  {
    index: '01',
    title: 'Two Integrated Divisions in One Location',
    description:
      'Access both real estate advisory services and essential structural or finishing building materials through one point of contact in Benin City.',
  },
  {
    index: '02',
    title: 'Clear Inspection & Appraisal Focus',
    description:
      'From pre-purchase property inspections to building condition reviews and appraisals, we emphasize practical on-site observation before you commit.',
  },
  {
    index: '03',
    title: 'Direct, Verified Communication',
    description:
      'Speak directly with our team by phone or WhatsApp for current material prices, availability confirmation, or inspection scheduling without runaround.',
  },
  {
    index: '04',
    title: 'Accessible Benin City Office',
    description:
      'Conveniently situated at Nipost, opposite UNIBEN, Benin City, making in-person consultations and enquiries straightforward for clients across Edo State.',
  },
] as const;

export function HomePage() {
  usePageMeta(
    'Property Vendor Nigeria | Real Estate & Building Materials in Benin City',
    'Property Vendor Nigeria provides real estate sales, appraisal, project management, building & property inspections, and quality building materials in Benin City, Edo State.'
  );

  return (
    <>
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-[#0B1B34] text-white">
        <div className="absolute inset-0">
          <ResilientImage
            src={IMAGES.heroArchitecture}
            alt="Contemporary residential architecture in Benin City style"
            loading="eager"
            className="h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0B1B34]/95 via-[#0B1B34]/82 to-[#0B1B34]/45"
          />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-32">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#DFB457]">
              Benin City, Edo State · Real Estate &amp; Building Materials
            </p>
            <h1 className="font-display mt-3 text-[clamp(2.25rem,4vw,3.65rem)] leading-[1.1] font-bold tracking-tight text-balance text-white">
              Trusted Real Estate Advisory &amp; Building Materials Supply.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
              Property Vendor Nigeria serves homeowners, developers, and investors from our office
              at Nipost, opposite UNIBEN—combining professional property services with dependable
              construction materials.
            </p>

            {/* Two Prominent Division Buttons */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <Link
                to="/real-estate"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded bg-[#C69738] px-6 py-3 text-sm font-semibold whitespace-nowrap text-[#0B1B34] transition-colors duration-150 hover:bg-[#DFB457] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Building2 className="h-4 w-4" aria-hidden="true" />
                <span>Explore Real Estate</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/building-materials"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded border border-white/40 bg-[#0B1B34]/75 px-6 py-3 text-sm font-semibold whitespace-nowrap text-white backdrop-blur-xs transition-colors duration-150 hover:border-white hover:bg-[#13294B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DFB457]"
              >
                <Package className="h-4 w-4 text-[#DFB457]" aria-hidden="true" />
                <span>Explore Building Materials</span>
              </Link>
            </div>

            {/* Quiet Factual Strip */}
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/15 pt-6 text-xs text-slate-300 sm:text-sm">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#DFB457]" aria-hidden="true" />
                <span>Opposite UNIBEN, Benin City 300005</span>
              </span>
              <span aria-hidden="true" className="hidden text-white/30 sm:inline">
                /
              </span>
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center gap-1.5 tabular-nums transition-colors hover:text-[#DFB457]"
              >
                <Phone className="h-3.5 w-3.5 text-[#DFB457]" aria-hidden="true" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>
              <span aria-hidden="true" className="hidden text-white/30 sm:inline">
                /
              </span>
              <span className="inline-flex items-center gap-1.5 tabular-nums">
                <Star className="h-3.5 w-3.5 fill-[#DFB457] text-[#DFB457]" aria-hidden="true" />
                <span>
                  {BUSINESS_INFO.ratingValue}/5 ({BUSINESS_INFO.reviewCount} Google reviews)
                </span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Company Introduction & Two Separated Divisions */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-wider text-[#9D721C]">
                About Property Vendor Nigeria
              </p>
              <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-balance text-[#0B1B34] sm:text-3xl">
                Practical Support Across Property Transactions and Construction Supply
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
                Whether you are acquiring land or a home, commissioning an independent building
                inspection, coordinating site works, or sourcing cement, iron rods, and ceiling
                materials, Property Vendor Nigeria operates two dedicated divisions built around
                clear communication and dependable follow-through.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1B34] underline decoration-[#C69738] decoration-2 underline-offset-4 transition-colors hover:text-[#1D3A66]"
                >
                  <span>Read more about our company</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-md border border-slate-200 bg-[#0B1B34]">
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={IMAGES.logo}
                    alt="Property Vendor Nigeria corporate signage"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex items-center justify-between gap-4 border-t border-[#1D3A66] px-5 py-3.5 text-xs text-slate-300">
                  <span>{BUSINESS_INFO.name}</span>
                  <span className="text-[#DFB457]">{BUSINESS_INFO.shortDomain}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Featured Services — Two Clearly Separated Divisions */}
      <section className="border-y border-slate-200 bg-[#F4F6F9] py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#9D721C]">
              Core Business Divisions
            </p>
            <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-balance text-[#0B1B34] sm:text-3xl">
              Featured Services &amp; Material Lines
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Our operations are organized into two distinct divisions so property clients and
              builders receive focused attention.
            </p>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            {/* Division A: Real Estate Services */}
            <div className="flex flex-col justify-between rounded-md border border-slate-200 bg-white p-6 sm:p-8">
              <div>
                <div className="flex items-center justify-between gap-4 border-b border-slate-200 pb-4">
                  <div>
                    <p className="text-xs font-medium text-[#9D721C]">Division 01</p>
                    <h3 className="font-display mt-1 text-xl font-bold tracking-tight text-[#0B1B34]">
                      Real Estate Services
                    </h3>
                  </div>
                  <Building2 className="h-6 w-6 shrink-0 text-[#0B1B34]" aria-hidden="true" />
                </div>

                <div className="mt-5 aspect-[16/9] overflow-hidden rounded border border-slate-200">
                  <ResilientImage
                    src={IMAGES.realEstateDuplex}
                    alt="Contemporary residential property exterior"
                  />
                </div>

                <ul className="mt-6 divide-y divide-slate-100">
                  {REAL_ESTATE_SERVICES.map((service) => (
                    <li
                      key={service.id}
                      className="flex items-baseline justify-between gap-4 py-3 text-sm"
                    >
                      <span className="font-medium text-[#0B1B34]">
                        <span className="mr-2 tabular-nums text-[#9D721C]">{service.index}.</span>
                        {service.title}
                      </span>
                      <span className="shrink-0 text-xs text-slate-500">{service.category}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-200 pt-5">
                <Link
                  to="/real-estate"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded bg-[#0B1B34] px-4 py-2 text-sm font-semibold whitespace-nowrap text-white transition-colors hover:bg-[#13294B]"
                >
                  <span>View Real Estate Services</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={buildWhatsAppUrl(WHATSAPP_MESSAGES.propertyInspection)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded border border-slate-300 bg-white px-4 py-2 text-sm font-medium whitespace-nowrap text-[#0B1B34] transition-colors hover:border-[#0B1B34] hover:bg-[#F4F6F9]"
                >
                  <MessageCircle className="h-4 w-4 text-[#9D721C]" aria-hidden="true" />
                  <span>Book Inspection</span>
                </a>
              </div>
            </div>

            {/* Division B: Building Materials */}
            <div className="flex flex-col justify-between rounded-md border border-slate-200 bg-white p-6 sm:p-8">
              <div>
                <div className="flex items-center justify-between gap-4 border-b border-slate-200 pb-4">
                  <div>
                    <p className="text-xs font-medium text-[#9D721C]">Division 02</p>
                    <h3 className="font-display mt-1 text-xl font-bold tracking-tight text-[#0B1B34]">
                      Building Materials
                    </h3>
                  </div>
                  <Package className="h-6 w-6 shrink-0 text-[#0B1B34]" aria-hidden="true" />
                </div>

                <div className="mt-5 aspect-[16/9] overflow-hidden rounded border border-slate-200">
                  <ResilientImage
                    src={IMAGES.cementSupply}
                    alt="Illustrative view of neatly stacked cement bags in warehouse"
                  />
                </div>

                <ul className="mt-6 divide-y divide-slate-100">
                  {BUILDING_MATERIALS.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-baseline justify-between gap-4 py-3 text-sm"
                    >
                      <span className="font-medium text-[#0B1B34]">
                        <span className="mr-2 tabular-nums text-[#9D721C]">{item.index}.</span>
                        {item.name}
                      </span>
                      <span className="shrink-0 text-xs text-slate-500">{item.category}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-200 pt-5">
                <Link
                  to="/building-materials"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded bg-[#0B1B34] px-4 py-2 text-sm font-semibold whitespace-nowrap text-white transition-colors hover:bg-[#13294B]"
                >
                  <span>Browse Material Catalogue</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={buildWhatsAppUrl(WHATSAPP_MESSAGES.buildingMaterialsGeneral)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded border border-slate-300 bg-white px-4 py-2 text-sm font-medium whitespace-nowrap text-[#0B1B34] transition-colors hover:border-[#0B1B34] hover:bg-[#F4F6F9]"
                >
                  <MessageCircle className="h-4 w-4 text-[#9D721C]" aria-hidden="true" />
                  <span>Check Price &amp; Stock</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Why Choose Us */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#9D721C]">Why Choose Us</p>
            <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-balance text-[#0B1B34] sm:text-3xl">
              Grounded in Local Presence and Straightforward Service
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {WHY_CHOOSE_US.map((item) => (
              <div
                key={item.index}
                className="rounded-md border border-slate-200 bg-[#F4F6F9]/60 p-6 transition-colors duration-150 hover:border-slate-300"
              >
                <p className="font-display text-xs font-semibold tabular-nums text-[#9D721C]">
                  {item.index}
                </p>
                <h3 className="font-display mt-2 text-lg font-bold tracking-tight text-[#0B1B34]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Verified Google Rating Section */}
      <section className="border-t border-slate-200 bg-[#F4F6F9] py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 rounded-md border border-slate-200 bg-white p-6 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-wider text-[#9D721C]">
                Client Feedback Summary
              </p>
              <div className="mt-3 flex items-baseline gap-3">
                <span className="font-display text-4xl font-bold tabular-nums tracking-tight text-[#0B1B34] sm:text-5xl">
                  {BUSINESS_INFO.ratingValue}
                </span>
                <span className="text-lg font-medium text-slate-500 tabular-nums">/ 5.0</span>
              </div>
              <div className="mt-3 flex items-center gap-1" aria-label="4.3 out of 5 stars">
                {[1, 2, 3, 4].map((star) => (
                  <Star
                    key={star}
                    className="h-5 w-5 fill-[#C69738] text-[#C69738]"
                    aria-hidden="true"
                  />
                ))}
                <Star className="h-5 w-5 fill-[#C69738]/40 text-[#C69738]" aria-hidden="true" />
              </div>
              <p className="mt-3 text-sm font-medium text-slate-700 tabular-nums">
                Based on {BUSINESS_INFO.reviewCount} Google reviews for Property Vendor Nigeria
              </p>
            </div>

            <div className="border-t border-slate-200 pt-6 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
              <h3 className="font-display text-xl font-bold tracking-tight text-[#0B1B34]">
                Verified Reputation in Benin City
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                Clients engage Property Vendor Nigeria for transparent property inspections,
                appraisals, project coordination, and timely building material enquiries opposite
                UNIBEN. You can locate our office listing directly on Google Maps or reach us on
                WhatsApp to discuss your project requirements.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={BUSINESS_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded border border-slate-300 bg-white px-4 py-2 text-sm font-semibold whitespace-nowrap text-[#0B1B34] transition-colors hover:border-[#0B1B34] hover:bg-[#F4F6F9]"
                >
                  <MapPin className="h-4 w-4 text-[#9D721C]" aria-hidden="true" />
                  <span>View Google Location</span>
                </a>
                <a
                  href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded bg-[#0B1B34] px-4 py-2 text-sm font-semibold whitespace-nowrap text-white transition-colors hover:bg-[#13294B]"
                >
                  <MessageCircle className="h-4 w-4 text-[#DFB457]" aria-hidden="true" />
                  <span>Start WhatsApp Enquiry</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Strong Contact & WhatsApp Enquiry CTA Band */}
      <section className="bg-[#0F2342] py-16 text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold tracking-tight text-balance text-white sm:text-3xl">
              Need an Inspection, Appraisal, or Material Price Quote?
            </h2>
            <p className="mt-3 text-base text-slate-300">
              Reach Property Vendor Nigeria directly on{' '}
              <span className="font-semibold tabular-nums text-white">
                {BUSINESS_INFO.phoneDisplay}
              </span>{' '}
              or visit us at {BUSINESS_INFO.address}.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center gap-2 rounded bg-[#C69738] px-5 py-2.5 text-sm font-semibold whitespace-nowrap text-[#0B1B34] transition-colors hover:bg-[#DFB457]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Enquire on WhatsApp</span>
            </a>
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex min-h-[46px] items-center gap-2 rounded border border-white/30 px-5 py-2.5 text-sm font-semibold whitespace-nowrap text-white transition-colors hover:border-white hover:bg-[#1D3A66]"
            >
              <Phone className="h-4 w-4 text-[#DFB457]" aria-hidden="true" />
              <span className="tabular-nums">Call {BUSINESS_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

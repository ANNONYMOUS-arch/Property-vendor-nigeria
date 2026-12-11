import { Link } from 'react-router-dom';
import { Check, Info, MessageCircle, Phone } from 'lucide-react';
import {
  BUSINESS_INFO,
  IMAGES,
  REAL_ESTATE_SERVICES,
  WHATSAPP_MESSAGES,
  buildWhatsAppUrl,
} from '../data/business';
import { usePageMeta } from '../hooks/usePageMeta';
import { ResilientImage } from '../components/ResilientImage';

export function RealEstatePage() {
  usePageMeta(
    'Real Estate Services | Property Vendor Nigeria',
    'Explore Property Vendor Nigeria real estate services in Benin City: property sales, property appraisal, project management, building inspection, and property inspection.'
  );

  return (
    <>
      {/* Page Header */}
      <section className="relative overflow-hidden bg-[#0B1B34] py-16 text-white lg:py-22">
        <div className="absolute inset-0">
          <ResilientImage
            src={IMAGES.realEstateDuplex}
            alt="Contemporary residential property in Benin City"
            loading="eager"
            className="h-full w-full object-cover opacity-25"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0B1B34] via-[#0B1B34]/90 to-[#0B1B34]/75"
          />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-wider text-[#DFB457]">
            Division 01 · Real Estate Services
          </p>
          <h1 className="font-display mt-2 max-w-2xl text-[clamp(2rem,3.5vw,3rem)] leading-[1.15] font-bold tracking-tight text-balance">
            Property Sales, Appraisals, Inspections &amp; Project Management
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200">
            Dedicated real estate advisory and on-site technical support in Benin City and Edo
            State. Every enquiry is handled directly through consultation and physical site
            verification.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href={buildWhatsAppUrl(WHATSAPP_MESSAGES.realEstateGeneral)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded bg-[#C69738] px-5 py-2.5 text-sm font-semibold whitespace-nowrap text-[#0B1B34] transition-colors hover:bg-[#DFB457]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Real Estate WhatsApp Enquiry</span>
            </a>
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex min-h-[44px] items-center gap-2 rounded border border-white/30 px-5 py-2.5 text-sm font-semibold whitespace-nowrap text-white transition-colors hover:border-white hover:bg-[#13294B]"
            >
              <Phone className="h-4 w-4 text-[#DFB457]" aria-hidden="true" />
              <span className="tabular-nums">{BUSINESS_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>

      {/* Advisory Notice */}
      <section className="border-b border-slate-200 bg-[#F4F6F9] py-5">
        <div className="mx-auto flex max-w-6xl items-start gap-3 px-4 text-sm text-slate-700 sm:items-center sm:px-6 lg:px-8">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#9D721C] sm:mt-0" aria-hidden="true" />
          <p>
            To maintain accuracy, we do not publish unverified property listings or pricing online.
            Reach out directly to discuss current property needs, inspection bookings, or appraisal
            requests.
          </p>
        </div>
      </section>

      {/* Real Estate Services List */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#9D721C]">
              Service Portfolio
            </p>
            <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-balance text-[#0B1B34] sm:text-3xl">
              Five Core Real Estate Services
            </h2>
          </div>

          <div className="mt-10 space-y-8">
            {REAL_ESTATE_SERVICES.map((service) => (
              <article
                key={service.id}
                className="grid overflow-hidden rounded-md border border-slate-200 bg-white lg:grid-cols-12 lg:items-stretch"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100 lg:col-span-5 lg:aspect-auto">
                  <ResilientImage
                    src={service.image}
                    alt={service.imageAlt}
                    fallbackTitle={service.title}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-semibold tabular-nums text-[#9D721C]">
                        {service.index}
                      </span>
                      <span aria-hidden="true">/</span>
                      <span>{service.category}</span>
                    </div>
                    <h3 className="font-display mt-2 text-xl font-bold tracking-tight text-[#0B1B34] sm:text-2xl">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                      {service.summary}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4">
                      {service.scopePoints.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-sm text-slate-700"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#9D721C]"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-200 pt-5">
                    <a
                      href={buildWhatsAppUrl(service.whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center gap-2 rounded bg-[#0B1B34] px-4 py-2 text-sm font-semibold whitespace-nowrap text-white transition-colors hover:bg-[#13294B]"
                    >
                      <MessageCircle className="h-4 w-4 text-[#DFB457]" aria-hidden="true" />
                      <span>{service.ctaLabel}</span>
                    </a>
                    <Link
                      to="/contact"
                      className="inline-flex min-h-[42px] items-center rounded border border-slate-300 bg-white px-4 py-2 text-sm font-medium whitespace-nowrap text-[#0B1B34] transition-colors hover:border-[#0B1B34] hover:bg-[#F4F6F9]"
                    >
                      Prepare Detailed Enquiry
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

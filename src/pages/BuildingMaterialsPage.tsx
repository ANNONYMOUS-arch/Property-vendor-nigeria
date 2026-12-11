import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Info, MessageCircle, Phone } from 'lucide-react';
import {
  BUILDING_MATERIALS,
  BUSINESS_INFO,
  type MaterialCategory,
  WHATSAPP_MESSAGES,
  buildWhatsAppUrl,
} from '../data/business';
import { usePageMeta } from '../hooks/usePageMeta';
import { ResilientImage } from '../components/ResilientImage';

const FILTER_OPTIONS: MaterialCategory[] = [
  'All',
  'Structural',
  'Ceiling & Finishing',
  'Pool & Outdoor',
];

export function BuildingMaterialsPage() {
  usePageMeta(
    'Building Materials Catalogue | Property Vendor Nigeria',
    'Browse building materials supplied by Property Vendor Nigeria in Benin City: cement, fibre cement ceiling boards, POP cement, iron rods, and swimming pools. Enquire on WhatsApp for current prices and availability.'
  );

  const [selectedCategory, setSelectedCategory] = useState<MaterialCategory>('All');

  const filteredMaterials =
    selectedCategory === 'All'
      ? BUILDING_MATERIALS
      : BUILDING_MATERIALS.filter((item) => item.category === selectedCategory);

  return (
    <>
      {/* Page Header */}
      <section className="bg-[#0B1B34] py-16 text-white lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-wider text-[#DFB457]">
            Division 02 · Building Materials
          </p>
          <h1 className="font-display mt-2 max-w-2xl text-[clamp(2rem,3.5vw,3rem)] leading-[1.15] font-bold tracking-tight text-balance">
            Building Materials Catalogue
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200">
            Core structural, ceiling, and swimming pool materials supplied for residential and
            commercial construction in Benin City and Edo State. Select any product below to request
            current pricing and availability directly on WhatsApp.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href={buildWhatsAppUrl(WHATSAPP_MESSAGES.buildingMaterialsGeneral)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded bg-[#C69738] px-5 py-2.5 text-sm font-semibold whitespace-nowrap text-[#0B1B34] transition-colors hover:bg-[#DFB457]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Request Current Price List</span>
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

      {/* Pricing & Availability Notice */}
      <section className="border-b border-slate-200 bg-[#F4F6F9] py-5">
        <div className="mx-auto flex max-w-6xl items-start gap-3 px-4 text-sm text-slate-700 sm:items-center sm:px-6 lg:px-8">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#9D721C] sm:mt-0" aria-hidden="true" />
          <p>
            Material prices and stock levels fluctuate with market supply. Imagery below is
            illustrative—please click any product&apos;s WhatsApp button to confirm current price
            and availability.
          </p>
        </div>
      </section>

      {/* Product Catalogue */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* Interactive Category Filter */}
          <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-display text-xl font-bold tracking-tight text-[#0B1B34] sm:text-2xl">
                Product Lines
              </h2>
              <p className="mt-1 text-sm text-slate-600 tabular-nums">
                Showing {filteredMaterials.length} of {BUILDING_MATERIALS.length} material lines
              </p>
            </div>

            <div
              role="group"
              aria-label="Filter building materials by category"
              className="flex flex-wrap items-center gap-1.5 rounded-md bg-[#F4F6F9] p-1"
            >
              {FILTER_OPTIONS.map((category) => {
                const isSelected = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`min-h-[38px] rounded px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors duration-150 ${
                      isSelected
                        ? 'bg-[#0B1B34] text-white'
                        : 'text-slate-600 hover:bg-white hover:text-[#0B1B34]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Product Grid */}
          <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredMaterials.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between overflow-hidden rounded-md border border-slate-200 bg-white"
              >
                <div>
                  <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                    <ResilientImage
                      src={item.image}
                      alt={item.imageAlt}
                      fallbackTitle={item.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="border-b border-slate-100 bg-[#F4F6F9] px-5 py-2 text-[11px] text-slate-500">
                    {item.imageLabel}
                  </div>

                  <div className="p-6">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span className="font-semibold tabular-nums text-[#9D721C]">
                        {item.index}
                      </span>
                      <span aria-hidden="true">/</span>
                      <span>{item.category}</span>
                    </div>

                    <h3 className="font-display mt-2 text-lg font-bold tracking-tight text-[#0B1B34]">
                      {item.name}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-slate-500">{item.application}</p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="border-t border-slate-200 bg-white p-6 pt-4">
                  <a
                    href={buildWhatsAppUrl(item.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded bg-[#0B1B34] px-4 py-2.5 text-sm font-semibold whitespace-nowrap text-white transition-colors hover:bg-[#13294B]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#DFB457]" aria-hidden="true" />
                    <span>Enquire Price &amp; Availability</span>
                  </a>
                </div>
              </article>
            ))}
          </div>

          {/* Bulk / Project Supply Banner */}
          <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-md border border-slate-200 bg-[#F4F6F9] p-6 sm:p-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <h3 className="font-display text-lg font-bold tracking-tight text-[#0B1B34] sm:text-xl">
                Coordinating a Full Building Project?
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Combine material procurement with our Real Estate Project Management division to
                align deliveries and site milestones in Benin City.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/real-estate"
                className="inline-flex min-h-[42px] items-center rounded border border-slate-300 bg-white px-4 py-2 text-sm font-semibold whitespace-nowrap text-[#0B1B34] transition-colors hover:border-[#0B1B34]"
              >
                View Project Management
              </Link>
              <Link
                to="/contact"
                className="inline-flex min-h-[42px] items-center rounded bg-[#0B1B34] px-4 py-2 text-sm font-semibold whitespace-nowrap text-white transition-colors hover:bg-[#13294B]"
              >
                Contact Our Office
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

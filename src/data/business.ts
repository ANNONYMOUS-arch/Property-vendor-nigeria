export const BUSINESS_INFO = {
  name: 'Property Vendor Nigeria',
  shortDomain: 'propertyvendor.com.ng',
  logoPath: '/assets/aistudio/Screenshot_2026-12-11_105422_5e2c7aaa.png',
  address: 'Nipost, opposite UNIBEN, Benin City 300005, Edo State, Nigeria',
  cityRegion: 'Benin City, Edo State, Nigeria',
  phoneDisplay: '0706 481 6581',
  phoneHref: 'tel:+2347064816581',
  whatsappNumber: '2347064816581',
  whatsappFormatted: '+2347064816581',
  ratingValue: 4.3,
  reviewCount: 6,
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Property+Vendor+Nigeria+Nipost+opposite+UNIBEN+Benin+City+300005+Edo+State+Nigeria',
  openingHoursNote:
    'Office hours are subject to confirmation. Please call 0706 481 6581 or message us on WhatsApp before visiting to confirm availability.',
} as const;

export const IMAGES = {
  logo: BUSINESS_INFO.logoPath,
  heroArchitecture: '/src/assets/images/hero_property_vendor_1796982964669.jpg',
  realEstateDuplex: '/src/assets/images/real_estate_appraisal_1796982965671.jpg',
  cementSupply: '/src/assets/images/materials_cement_supply_1796982965965.jpg',
  ceilingAndPop: '/src/assets/images/materials_ceiling_pop_1796982966042.jpg',
  ironRods: '/src/assets/images/materials_iron_rods_1796982964336.jpg',
  swimmingPool: '/src/assets/images/materials_swimming_pool_1796982965680.jpg',
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_MESSAGES = {
  general:
    'Hello Property Vendor Nigeria, I would like to make a general enquiry regarding your services in Benin City.',
  realEstateGeneral:
    'Hello Property Vendor Nigeria, I would like to enquire about your real estate services.',
  propertySales:
    'Hello Property Vendor Nigeria, I would like to enquire about property sales and related services.',
  propertyAppraisal:
    'Hello Property Vendor Nigeria, I would like to request a property appraisal enquiry.',
  projectManagement:
    'Hello Property Vendor Nigeria, I would like to enquire about your construction and real estate project management services.',
  buildingInspection:
    'Hello Property Vendor Nigeria, I would like to enquire about scheduling a building inspection.',
  propertyInspection:
    'Hello Property Vendor Nigeria, I would like to enquire about scheduling a property inspection.',
  buildingMaterialsGeneral:
    'Hello Property Vendor Nigeria, I would like to enquire about current prices and availability for building materials.',
} as const;

export interface RealEstateService {
  id: string;
  index: string;
  title: string;
  category: string;
  summary: string;
  scopePoints: string[];
  image: string;
  imageAlt: string;
  whatsappMessage: string;
  ctaLabel: string;
}

export const REAL_ESTATE_SERVICES: RealEstateService[] = [
  {
    id: 'property-sales',
    index: '01',
    title: 'Property Sales & Related Services',
    category: 'Transaction Advisory',
    summary:
      'Guidance for buyers and sellers navigating residential and commercial property transactions across Benin City and Edo State.',
    scopePoints: [
      'Structured buyer and seller coordination',
      'Due diligence and verification guidance',
      'Direct site viewing arrangements',
    ],
    image: IMAGES.realEstateDuplex,
    imageAlt: 'Contemporary residential duplex property exterior in daylight',
    whatsappMessage: WHATSAPP_MESSAGES.propertySales,
    ctaLabel: 'Enquire on Property Sales',
  },
  {
    id: 'property-appraisal',
    index: '02',
    title: 'Property Appraisal',
    category: 'Valuation & Assessment',
    summary:
      'Objective property condition and market assessment to support informed buying, selling, or asset review decisions.',
    scopePoints: [
      'Physical structure and site condition review',
      'Local Benin City market context alignment',
      'Clear consultation on findings',
    ],
    image: IMAGES.heroArchitecture,
    imageAlt: 'Modern architectural residential structure evaluated for property appraisal',
    whatsappMessage: WHATSAPP_MESSAGES.propertyAppraisal,
    ctaLabel: 'Request Property Appraisal',
  },
  {
    id: 'project-management',
    index: '03',
    title: 'Project Management',
    category: 'Construction Oversight',
    summary:
      'End-to-end coordination of building projects, helping clients align contractors, timelines, and material procurement.',
    scopePoints: [
      'Site progress monitoring and milestone tracking',
      'Building material supply coordination',
      'Practical quality and workmanship oversight',
    ],
    image: IMAGES.swimmingPool,
    imageAlt: 'Completed architectural courtyard and swimming pool project',
    whatsappMessage: WHATSAPP_MESSAGES.projectManagement,
    ctaLabel: 'Discuss Project Management',
  },
  {
    id: 'building-inspection',
    index: '04',
    title: 'Building Inspection',
    category: 'Structural Review',
    summary:
      'Thorough on-site building inspections focused on structural integrity, finishing quality, and visible maintenance needs.',
    scopePoints: [
      'Structural walls, roofing, and ceiling assessment',
      'Plumbing, drainage, and surface checks',
      'Clear observation summary prior to commitment',
    ],
    image: IMAGES.ceilingAndPop,
    imageAlt: 'Interior ceiling and structural finishing inspected during building review',
    whatsappMessage: WHATSAPP_MESSAGES.buildingInspection,
    ctaLabel: 'Book Building Inspection',
  },
  {
    id: 'property-inspection',
    index: '05',
    title: 'Property Inspection',
    category: 'Pre-Acquisition Check',
    summary:
      'Scheduled physical property inspections for prospective buyers, investors, and diaspora clients seeking eyes on the ground in Benin City.',
    scopePoints: [
      'Guided physical site and boundary walkthroughs',
      'Access, neighbourhood, and utility observation',
      'Transparent feedback directly with the client',
    ],
    image: IMAGES.realEstateDuplex,
    imageAlt: 'Modern gated residential compound prepared for property inspection',
    whatsappMessage: WHATSAPP_MESSAGES.propertyInspection,
    ctaLabel: 'Schedule Property Inspection',
  },
];

export type MaterialCategory = 'All' | 'Structural' | 'Ceiling & Finishing' | 'Pool & Outdoor';

export interface BuildingMaterialItem {
  id: string;
  index: string;
  name: string;
  category: Exclude<MaterialCategory, 'All'>;
  application: string;
  description: string;
  image: string;
  imageAlt: string;
  imageLabel: string;
  whatsappMessage: string;
}

export const BUILDING_MATERIALS: BuildingMaterialItem[] = [
  {
    id: 'cement',
    index: '01',
    name: 'Cement',
    category: 'Structural',
    application: 'Foundations · Blockwork · Concrete',
    description:
      'General-purpose and structural construction cement suited for foundations, slabs, block moulding, plastering, and general masonry work.',
    image: IMAGES.cementSupply,
    imageAlt: 'Illustrative view of stacked Portland cement bags on timber pallets',
    imageLabel: 'Illustrative product image',
    whatsappMessage:
      'Hello Property Vendor Nigeria, I would like to enquire about the current price and availability of Cement.',
  },
  {
    id: 'fibre-cement-ceiling-boards',
    index: '02',
    name: 'Fibre Cement Ceiling Boards',
    category: 'Ceiling & Finishing',
    application: 'Interior Ceilings · Soffits · Eaves',
    description:
      'Durable ceiling boards designed for residential and commercial interior ceilings, eaves, and covered corridors requiring clean, flat finishes.',
    image: IMAGES.ceilingAndPop,
    imageAlt: 'Illustrative interior showing finished fibre cement ceiling installation',
    imageLabel: 'Illustrative application image',
    whatsappMessage:
      'Hello Property Vendor Nigeria, I would like to enquire about the current price and availability of Fibre Cement Ceiling Boards.',
  },
  {
    id: 'pop-cement',
    index: '03',
    name: 'POP Cement',
    category: 'Ceiling & Finishing',
    application: 'Decorative Ceilings · Cornices · Mouldings',
    description:
      'Plaster of Paris (POP) cement formulated for smooth suspended ceilings, cornices, wall screeding, and architectural interior detailing.',
    image: IMAGES.ceilingAndPop,
    imageAlt: 'Illustrative sculpted POP ceiling with clean recessed architectural lines',
    imageLabel: 'Illustrative application image',
    whatsappMessage:
      'Hello Property Vendor Nigeria, I would like to enquire about the current price and availability of POP Cement.',
  },
  {
    id: 'iron-rods',
    index: '04',
    name: 'Iron Rods',
    category: 'Structural',
    application: 'Reinforced Concrete · Columns · Beams',
    description:
      'Steel reinforcement bars for reinforced concrete foundations, pillars, decking slabs, and load-bearing structural frames.',
    image: IMAGES.ironRods,
    imageAlt: 'Illustrative view of bundled steel reinforcement iron rods on racks',
    imageLabel: 'Illustrative product image',
    whatsappMessage:
      'Hello Property Vendor Nigeria, I would like to enquire about the current price and availability of Iron Rods.',
  },
  {
    id: 'swimming-pools',
    index: '05',
    name: 'Swimming Pools & Related Services',
    category: 'Pool & Outdoor',
    application: 'Construction · Finishing · Pool Supplies',
    description:
      'Supply and related services for residential and hospitality swimming pools, covering structural works, pool finishes, and associated materials.',
    image: IMAGES.swimmingPool,
    imageAlt: 'Illustrative modern residential swimming pool courtyard finish',
    imageLabel: 'Illustrative project image',
    whatsappMessage:
      'Hello Property Vendor Nigeria, I would like to enquire about Swimming Pools and related services, including current pricing and availability.',
  },
];

export const COMPANY_VALUES = [
  {
    index: '01',
    title: 'Professionalism',
    description:
      'Every inspection, appraisal, project coordination, and material supply order is handled with structured communication and respect for client timelines.',
  },
  {
    index: '02',
    title: 'Transparency',
    description:
      'Clients receive straightforward answers on current material pricing, stock status, property observations, and scope of work—without hidden surprises.',
  },
  {
    index: '03',
    title: 'Customer Service',
    description:
      'Accessible in person opposite UNIBEN in Benin City and responsive via phone and WhatsApp so clients can verify details quickly before committing.',
  },
] as const;

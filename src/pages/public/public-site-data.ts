// Static public-site content. Keep this generic; company-specific details should come from company config.

export const PRODUCT_CATEGORIES: string[] = [
  'Laboratory Equipment',
  'Imaging Equipment',
  'Reagents & Consumables',
  'Diagnostic Instruments',
  'Hospital Equipment',
  'Research Instruments',
];

export interface Brand {
  name: string;
  logo?: string;
}

// Manufacturer / agency partners (images live in /partner-logos).
export const MANUFACTURERS: Brand[] = [];

export interface Client {
  name: string;
  logo?: string;
}

export const CLIENT_LOGOS: Client[] = [];

export interface ValueItem {
  icon: string;
  label: string;
  desc: string;
}

export const VALUES: ValueItem[] = [
  {
    icon: 'shield',
    label: 'Safety & Quality',
    desc: 'We prioritize safe, reliable products that meet high quality standards for healthcare environments.',
  },
  {
    icon: 'sparkles',
    label: 'Innovation',
    desc: 'We continuously improve our solutions to meet evolving clinical and laboratory needs.',
  },
  {
    icon: 'heart',
    label: 'Customer Focus',
    desc: 'We listen to our customers and provide practical solutions with responsive support.',
  },
  {
    icon: 'users',
    label: 'Professional Team',
    desc: 'Our team brings technical knowledge and a service mindset to every engagement.',
  },
  {
    icon: 'megaphone',
    label: 'Clear Communication',
    desc: 'We communicate honestly and clearly with customers, partners, and stakeholders.',
  },
  {
    icon: 'leaf',
    label: 'Responsibility',
    desc: 'We operate responsibly, with care for people, communities, and the environments we serve.',
  },
];

export interface TeamMember {
  name: string;
  title: string;
  desc: string;
}

// No hardcoded team members by default; populate when real team data is available.
export const TEAM: TeamMember[] = [];

export const ABOUT_TEXT: string[] = [];

export const VISION: string[] = [
  'To be a trusted provider of laboratory and imaging solutions across East Africa.',
  'To help healthcare providers deliver better outcomes through reliable diagnostic equipment and support.',
];

export const MISSION: string =
  'To enhance healthcare delivery by providing quality laboratory and diagnostic products, backed by dependable service and technical support.';

export const EXPERTISE: string =
  'We combine product knowledge, technical support, and responsive service to help customers choose and maintain the right solutions.';

export interface ServiceList {
  heading: string;
  intro: string;
  items: string[];
}

export const SERVICES_TO_PARTNERS: ServiceList = {
  heading: 'Services to partners',
  intro:
    'We work with manufacturers and partners to deliver reliable products and dependable local support.',
  items: [
    'Responsive local sales and product support.',
    'Reliable supply coordination and order fulfillment.',
    'Clear communication and accountable service.',
    'Long-term relationship focus with customers and partners.',
  ],
};

export const CUSTOMER_BENEFITS: ServiceList = {
  heading: 'Customer benefits',
  intro:
    'We help healthcare and laboratory teams get the right equipment and supplies with practical support.',
  items: [
    'Access to laboratory and imaging product ranges.',
    'Guidance on product selection for your use case.',
    'Responsive after-sales support.',
    'A dependable local partner across East Africa.',
  ],
};

export function formatCurrency(amount: number) {
  if (amount == null || Number.isNaN(Number(amount))) return '-';
  return new Intl.NumberFormat('en-KE', {
    style: 'currency',
    currency: 'KES',
    maximumFractionDigits: 0,
  }).format(Number(amount));
}

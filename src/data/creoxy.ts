import serviceWebsiteVisual from '../assets/visuals/service-website.webp'
import serviceWebappVisual from '../assets/visuals/service-webapp.webp'
import serviceMobileVisual from '../assets/visuals/service-mobile.webp'
import serviceAiVisual from '../assets/visuals/service-ai.webp'
import serviceCustomVisual from '../assets/visuals/service-custom.webp'
import launchPackageVisual from '../assets/visuals/launch-package.webp'

export const LAUNCH_PACKAGE_VISUAL = launchPackageVisual

export const BRAND = {
  name: 'Creoxy',
  tagline: 'Web development and digital solutions agency',
  phoneDisplay: '+91 9356965876',
  phoneHref: 'tel:+919356965876',
  whatsappDigits: '919356965876',
  defaultWhatsappMessage:
    'Hello Creoxy, I would like to discuss a project for my business.',
} as const

export function buildWhatsAppUrl(message: string = BRAND.defaultWhatsappMessage): string {
  return `https://wa.me/${BRAND.whatsappDigits}?text=${encodeURIComponent(message)}`
}

export interface NavItem {
  label: string
  to: string
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Launch Package', to: '/launch-package' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

export interface ServiceItem {
  id: string
  code: string
  title: string
  summary: string
  outcome: string
  deliverables: string[]
  bestFor: string
  whatsappPrompt: string
  visual: string
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'website-development',
    code: '01',
    title: 'Website Development',
    summary: 'Fast business websites built to convert.',
    outcome: 'Mobile-first speed, clean SEO, and WhatsApp lead capture.',
    deliverables: [
      'Responsive mobile UI',
      'Core business pages',
      'WhatsApp & Maps',
      'SEO & SSL ready',
    ],
    bestFor: 'Local brands & clinics',
    whatsappPrompt: 'Hello Creoxy, I want to enquire about Website Development.',
    visual: serviceWebsiteVisual,
  },
  {
    id: 'web-applications',
    code: '02',
    title: 'Web Applications',
    summary: 'Custom portals, dashboards & booking tools.',
    outcome: 'Replace spreadsheets with one fast browser workspace.',
    deliverables: [
      'Booking & portals',
      'Admin dashboards',
      'Auth & database APIs',
      'Automated alerts',
    ],
    bestFor: 'Booking & ops teams',
    whatsappPrompt: 'Hello Creoxy, I want to discuss a custom Web Application.',
    visual: serviceWebappVisual,
  },
  {
    id: 'mobile-applications',
    code: '03',
    title: 'Mobile Applications',
    summary: 'Android & iOS apps built for daily speed.',
    outcome: 'Smooth mobile apps shipped to Play Store & App Store.',
    deliverables: [
      'Android & iOS builds',
      'Accounts & push alerts',
      'Offline caching',
      'Store release ready',
    ],
    bestFor: 'Consumer & field apps',
    whatsappPrompt: 'Hello Creoxy, I want to enquire about building a Mobile Application.',
    visual: serviceMobileVisual,
  },
  {
    id: 'ai-automation',
    code: '04',
    title: 'AI Automation',
    summary: '24/7 AI chat, voice & lead routing.',
    outcome: 'Instant WhatsApp & web replies with clean human handoff.',
    deliverables: [
      'Catalog AI chat',
      'WhatsApp triage',
      'Voice & chat flows',
      'Lead brief routing',
    ],
    bestFor: 'High-volume lead teams',
    whatsappPrompt: 'Hello Creoxy, I want to automate workflows with AI Automation.',
    visual: serviceAiVisual,
  },
  {
    id: 'custom-digital-solutions',
    code: '05',
    title: 'Custom Digital Solutions',
    summary: 'Payments, CRM sync & tailored upgrades.',
    outcome: 'One connected stack across your site, tools & checkout.',
    deliverables: [
      'Payments & CRM sync',
      'Speed rebuilds',
      'Custom calculators',
      'API integrations',
    ],
    bestFor: 'Custom tech stacks',
    whatsappPrompt: 'Hello Creoxy, I need a Custom Digital Solution for my business.',
    visual: serviceCustomVisual,
  },
]

export interface LaunchPackageGroup {
  category: string
  items: string[]
}

export const LAUNCH_PACKAGE = {
  title: 'Business Website Launch Package',
  price: '₹1,999',
  billingSummary: 'Year-one launch',
  description: 'Complete business website, 1-year domain, hosting, SSL, and maintenance.',
  disclaimer:
    'Custom features priced separately. Year-two renewals apply at standard rates.',
  whatsappPrompt:
    'Hello Creoxy, I want to book the ₹1,999 Business Website Launch Package.',
  allItems: [
    'Responsive website',
    '1-year domain',
    '1-year hosting',
    '1-year maintenance',
    'Basic support',
    'Home, About, Services & Contact',
    'Product / service listings',
    'Enquiry form',
    'WhatsApp integration',
    'Google Maps',
    'Social links',
    'Basic SEO setup',
    'SSL & deployment',
  ],
  groups: [
    {
      category: 'Pages & Content',
      items: [
        'Responsive business site',
        'Home, About, Services, Contact',
        'Product & service listings',
      ],
    },
    {
      category: 'Leads & Local',
      items: [
        'Contact & enquiry form',
        'WhatsApp integration',
        'Google Maps embed',
        'Social media links',
      ],
    },
    {
      category: '1-Year Included',
      items: [
        '1-year domain & hosting',
        '1-year site maintenance',
        'SSL & deployment',
        'Basic SEO & support',
      ],
    },
  ] as LaunchPackageGroup[],
  optionalAddons: [
    {
      id: 'extra-pages',
      label: 'Extra custom pages',
      note: 'Scoped by content size',
    },
    {
      id: 'payments-cart',
      label: 'Checkout, payments or login',
      note: 'Web Application add-on',
    },
    {
      id: 'ai-chat',
      label: 'AI enquiry assistant',
      note: 'AI Automation add-on',
    },
    {
      id: 'booking-engine',
      label: 'Booking or inventory portal',
      note: 'Custom Solution add-on',
    },
  ],
}

export interface ProcessStep {
  step: string
  title: string
  detail: string
}

export const WORK_PROCESS: ProcessStep[] = [
  {
    step: '01',
    title: 'Clear Scope',
    detail: 'Fixed deliverables and pricing upfront.',
  },
  {
    step: '02',
    title: 'Fast Build',
    detail: 'Tested across mobile and desktop screens.',
  },
  {
    step: '03',
    title: 'Lead Ready',
    detail: 'WhatsApp, forms, and Maps wired in.',
  },
  {
    step: '04',
    title: 'Live & Care',
    detail: 'Domain, SSL, deploy, and year-one care.',
  },
]

export interface FaqItem {
  question: string
  answer: string
}

export const LAUNCH_FAQS: FaqItem[] = [
  {
    question: 'What is included in ₹1,999?',
    answer:
      'A responsive 4-page site, listings, enquiry form, WhatsApp, Google Maps, SEO, SSL, plus 1-year domain, hosting, and maintenance.',
  },
  {
    question: 'What if I need payments, login, or extra pages?',
    answer:
      'Custom features beyond the starter scope are quoted and confirmed separately before work begins.',
  },
  {
    question: 'How do year-two renewals work?',
    answer:
      'Year one is covered inside ₹1,999. Renewals from year two onward apply at standard domain and hosting rates.',
  },
  {
    question: 'What do I share to get started?',
    answer:
      'Just your business name, services list, phone/WhatsApp number, and Google Maps link.',
  },
]

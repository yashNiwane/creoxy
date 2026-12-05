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
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'website-development',
    code: '01',
    title: 'Website Development',
    summary:
      'Fast, structured business websites designed so visitors understand what you offer and message or call you directly.',
    outcome: 'Clear pages, mobile-first speed, clean SEO metadata, and direct WhatsApp lead capture.',
    deliverables: [
      'Custom responsive layouts for mobile, tablet, and desktop',
      'Core company pages, product or service listings, and enquiry forms',
      'Technical SEO setup, Open Graph tags, and SSL deployment',
      'Google Maps embed and WhatsApp enquiry routing',
    ],
    bestFor: 'Local businesses, clinics, service firms, and growing brands launching online.',
    whatsappPrompt: 'Hello Creoxy, I want to enquire about Website Development.',
  },
  {
    id: 'web-applications',
    code: '02',
    title: 'Web Applications',
    summary:
      'Browser-based software tailored to your workflows, including booking portals, client dashboards, inventory views, and admin panels.',
    outcome: 'Replace scattered spreadsheets and manual updates with one reliable workspace.',
    deliverables: [
      'Role-based dashboards, tables, search, and account flows',
      'Backend API integration, authentication, and structured databases',
      'Automated notifications, PDF receipts, or operational reporting',
      'Clean TypeScript architecture built for long-term updates',
    ],
    bestFor: 'Businesses with booking operations, recurring clients, or internal operations.',
    whatsappPrompt: 'Hello Creoxy, I want to discuss a custom Web Application.',
  },
  {
    id: 'mobile-applications',
    code: '03',
    title: 'Mobile Applications',
    summary:
      'Android and iOS applications engineered for field teams, customer ordering, appointments, and repeat service usage.',
    outcome: 'Pocket-ready access for customers and staff with reliable state handling and clear navigation.',
    deliverables: [
      'Cross-platform Android and iOS interface architecture',
      'Push alerts, user accounts, booking flows, and media uploads',
      'Offline-aware caching for unstable mobile networks',
      'Store build preparation, icons, and release support',
    ],
    bestFor: 'Service networks, delivery teams, customer loyalty apps, and field operations.',
    whatsappPrompt: 'Hello Creoxy, I want to enquire about building a Mobile Application.',
  },
  {
    id: 'ai-automation',
    code: '04',
    title: 'AI Automation',
    summary:
      'Practical AI assistants and workflow automation that answer common customer questions, qualify enquiries, and route structured briefs.',
    outcome: 'Faster response times on WhatsApp and web forms while keeping human handoff clean.',
    deliverables: [
      'Document-grounded chat assistants trained on your real catalog and FAQs',
      'Automated WhatsApp and web lead qualification flows',
      'Structured intake summaries routed straight to your inbox or sheet',
      'Guardrails so responses stay factual and escalate when needed',
    ],
    bestFor: 'Teams handling repetitive WhatsApp questions, quotes, or document intake.',
    whatsappPrompt: 'Hello Creoxy, I want to automate workflows with AI Automation.',
  },
  {
    id: 'custom-digital-solutions',
    code: '05',
    title: 'Custom Digital Solutions',
    summary:
      'Targeted engineering when off-the-shelf templates fall short, from payment and CRM wiring to rebuilding slow legacy sites.',
    outcome: 'One connected stack where your site, forms, payments, and customer tools stay in sync.',
    deliverables: [
      'Payment gateway, CRM, webhook, and third-party API integrations',
      'Legacy site performance cleanup and accessibility fixes',
      'Custom quote calculators, catalog filters, and multi-step forms',
      'Ongoing feature iterations scoped transparently per milestone',
    ],
    bestFor: 'Teams needing specific integrations or upgrades on existing systems.',
    whatsappPrompt: 'Hello Creoxy, I need a Custom Digital Solution for my business.',
  },
]

export interface LaunchPackageGroup {
  category: string
  items: string[]
}

export const LAUNCH_PACKAGE = {
  title: 'Business Website Launch Package',
  price: '₹1,999',
  billingSummary: 'First-year starter launch',
  description:
    'Everything a business needs to go live with a credible website, custom domain, hosting, SSL, and a full year of maintenance.',
  disclaimer:
    'Custom functionality and additional features are charged separately. Renewal charges apply at the then-current applicable charges.',
  whatsappPrompt:
    'Hello Creoxy, I want to book the ₹1,999 Business Website Launch Package.',
  allItems: [
    'Responsive business website',
    'One-year domain',
    'One-year hosting',
    'One-year website maintenance',
    'Basic support',
    'Home, About, Services, and Contact pages',
    'Product/service listings',
    'Contact and enquiry form',
    'WhatsApp integration',
    'Google Maps integration',
    'Social media links',
    'Basic SEO setup',
    'SSL and deployment',
  ],
  groups: [
    {
      category: 'Pages & Content',
      items: [
        'Responsive business website',
        'Home, About, Services, and Contact pages',
        'Product/service listings',
      ],
    },
    {
      category: 'Lead & Local Integrations',
      items: [
        'Contact and enquiry form',
        'WhatsApp integration',
        'Google Maps integration',
        'Social media links',
      ],
    },
    {
      category: 'Hosting, Domain & Care (1 Year)',
      items: [
        'One-year domain',
        'One-year hosting',
        'One-year website maintenance',
        'Basic support',
        'Basic SEO setup',
        'SSL and deployment',
      ],
    },
  ] as LaunchPackageGroup[],
  optionalAddons: [
    {
      id: 'extra-pages',
      label: 'Additional custom pages or detailed case pages',
      note: 'Scoped separately based on content volume',
    },
    {
      id: 'payments-cart',
      label: 'Online checkout, payment gateway, or user login',
      note: 'Scoped under Web Applications',
    },
    {
      id: 'ai-chat',
      label: 'Automated AI enquiry assistant trained on your catalog',
      note: 'Scoped under AI Automation',
    },
    {
      id: 'booking-engine',
      label: 'Custom calendar booking or inventory portal',
      note: 'Scoped under Custom Digital Solutions',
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
    title: 'Clear scope before code',
    detail:
      'You speak directly with the people building your product. We map pages, features, and pricing upfront so nothing surprises you mid-project.',
  },
  {
    step: '02',
    title: 'Built for real screens',
    detail:
      'Every interface is tested at 320px mobile, tablet, and desktop widths with readable type, accessible contrast, and fast loading assets.',
  },
  {
    step: '03',
    title: 'Lead-ready by default',
    detail:
      'Forms validate cleanly, phone numbers open directly, and WhatsApp links pass structured enquiry context so you spend less time chasing details.',
  },
  {
    step: '04',
    title: 'Clean launch and care',
    detail:
      'We handle domain setup, SSL certificates, deployment, and post-launch support without forcing unnecessary complexity onto your team.',
  },
]

export interface FaqItem {
  question: string
  answer: string
}

export const LAUNCH_FAQS: FaqItem[] = [
  {
    question: 'What exactly is covered in the ₹1,999 Business Website Launch Package?',
    answer:
      'It includes a responsive business website with Home, About, Services, and Contact pages, product/service listings, an enquiry form, WhatsApp integration, Google Maps integration, social media links, basic SEO setup, SSL and deployment, plus one-year domain, one-year hosting, one-year website maintenance, and basic support.',
  },
  {
    question: 'What happens if I need extra pages, custom logins, or online payments?',
    answer:
      'Custom functionality and additional features beyond the standard launch scope are charged separately. We confirm any extra scope and price with you before starting work.',
  },
  {
    question: 'How do renewals work after the first year?',
    answer:
      'Your domain, hosting, and website maintenance are covered for the first year inside the launch offer. Renewal charges after year one apply at the then-current applicable charges.',
  },
  {
    question: 'What do I need to share to start?',
    answer:
      'Send your business name, logo (if you have one), a list of your products or services, your contact phone or WhatsApp number, and your Google Maps location link. If you are missing copy, we help structure it clearly.',
  },
]

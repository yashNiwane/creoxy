import serviceWebsiteVisual from '../assets/photos/service-website.webp'
import serviceWebappVisual from '../assets/photos/service-webapp.webp'
import serviceMobileVisual from '../assets/photos/service-mobile.webp'
import serviceAiVisual from '../assets/photos/service-ai.webp'
import serviceCustomVisual from '../assets/photos/service-custom.webp'
import launchPackageVisual from '../assets/photos/launch-package.webp'
import heroStudioVisual from '../assets/photos/hero-studio.webp'
import tap2xeroxCounterVisual from '../assets/photos/tap2xerox-counter.webp'
import aboutStudioVisual from '../assets/photos/about-studio.webp'

export const LAUNCH_PACKAGE_VISUAL = launchPackageVisual
export const HERO_STUDIO_VISUAL = heroStudioVisual
export const TAP2XEROX_COUNTER_VISUAL = tap2xeroxCounterVisual
export const ABOUT_STUDIO_VISUAL = aboutStudioVisual

export const POLICY_LAST_UPDATED = 'December 24, 2026'

export const BRAND = {
  name: 'Creoxy',
  tagline: 'Web development and digital solutions studio',
  siteUrl: 'https://www.creoxy.io',
  tap2xeroxUrl: 'https://tap2xerox.creoxy.io',
  email: 'contact@creoxy.io',
  emailHref: 'mailto:contact@creoxy.io',
  phoneDisplay: '+91 9356965876',
  phoneHref: 'tel:+919356965876',
  whatsappDigits: '919356965876',
  location: 'India',
  languages: 'English, Hindi & Marathi',
  defaultWhatsappMessage:
    'Hello Creoxy, I would like to discuss a project for my business.',
  tap2xeroxWhatsappMessage:
    'Hello Creoxy, I would like to enquire about Tap2Xerox for my print shop.',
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
  detail: string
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
    detail:
      'We design and engineer responsive marketing websites tailored to local businesses, clinics, consultants, and service brands. Every page is optimized for mobile screens, search visibility, quick loading, and direct WhatsApp or form enquiries.',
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
    detail:
      'When off-the-shelf tools or spreadsheets slow your team down, we build secure browser-based applications with authentication, structured databases, role permissions, and clean workflows that run reliably on desktop and mobile.',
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
    detail:
      'We ship cross-platform mobile apps for Android and iOS using modern frameworks like Flutter so your customers and field teams stay connected with smooth navigation, push notifications, and reliable backend syncing.',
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
    detail:
      'We connect practical AI models to your customer channels—answering repetitive product questions, qualifying incoming leads, handling voice or WhatsApp enquiries, and passing structured summaries to your team when a human should step in.',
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
    detail:
      'Already running a site or internal tool that needs an upgrade? We integrate payment gateways, CRM pipelines, third-party APIs, QR-based utilities, and performance fixes so your digital stack works as a single reliable system.',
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
    detail:
      'We define exact pages, features, timeline, and pricing upfront before writing code so there are zero surprise costs.',
  },
  {
    step: '02',
    title: 'Fast Build',
    detail:
      'Your interface is engineered cleanly with modern web standards and tested across phones, tablets, and desktop browsers.',
  },
  {
    step: '03',
    title: 'Lead Ready',
    detail:
      'Enquiry forms, click-to-WhatsApp actions, Google Maps links, metadata, and basic SEO structure are wired in before launch.',
  },
  {
    step: '04',
    title: 'Live & Care',
    detail:
      'We handle domain connection, HTTPS SSL certificates, deployment, and year-one maintenance support for starter packages.',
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

export interface Tap2XeroxStep {
  step: string
  title: string
  detail: string
}

export const TAP2XEROX_STEPS: Tap2XeroxStep[] = [
  {
    step: '01',
    title: 'QR Scan',
    detail:
      'Scan the Tap2Xerox QR code displayed at a participating print shop counter. Your mobile browser opens that shop’s dedicated page (tap2xerox.creoxy.io/<shop_id>/) with no app download or signup.',
  },
  {
    step: '02',
    title: 'Upload',
    detail:
      'Pick PDFs or image documents directly from your phone or laptop. Files go straight into the shop’s print queue instead of sitting inside personal WhatsApp chats or messy email threads.',
  },
  {
    step: '03',
    title: 'Preview',
    detail:
      'Check your document pages right in the browser before printing and select print options such as copies, color or black-and-white, and page preferences supported by the shop.',
  },
  {
    step: '04',
    title: 'Print',
    detail:
      'Confirm your print request at the counter, pay the print shop directly for your copies, and pick up your documents quickly without having to share your personal phone number.',
  },
]

export const TAP2XEROX_FAQS: FaqItem[] = [
  {
    question: 'Is Tap2Xerox free for customers and print shops?',
    answer:
      'Yes. Tap2Xerox is a free browser-based utility built by Creoxy. Customers pay only the participating print shop for the physical prints they order. To help cover hosting, storage, and ongoing development, Tap2Xerox may display lightweight web advertisements (such as Google AdSense).',
  },
  {
    question: 'Do I need to install an app or create an account?',
    answer:
      'No. Scanning the shop QR code opens tap2xerox.creoxy.io/<shop_id>/ directly in Chrome, Safari, or any modern mobile browser. You can upload and preview your documents immediately without installing an app or registering a password.',
  },
  {
    question: 'What happens to the files I upload for printing?',
    answer:
      'Uploaded files are used only to render previews and deliver your print job to the selected shop. We never sell your documents or use their contents to target ads. For sensitive or confidential documents, we recommend confirming removal with the shop operator after printing and reading our Privacy Policy.',
  },
  {
    question: 'Does Creoxy control print quality or pricing?',
    answer:
      'No. Each participating xerox or print shop sets its own per-page pricing, paper stock, turnaround time, and payment methods (cash, UPI, or card). Creoxy provides the software tool connecting your upload to the shop.',
  },
  {
    question: 'How can a print shop get a Tap2Xerox QR link?',
    answer:
      'Print shop owners can reach out via WhatsApp (+91 9356965876), email (contact@creoxy.io), or the Creoxy contact page to ask about onboarding a shop page at tap2xerox.creoxy.io/<shop_id>/.',
  },
]

export const HOME_FAQS: FaqItem[] = [
  {
    question: 'What does Creoxy build?',
    answer:
      'Creoxy is a web and digital engineering studio that builds fast business websites, custom web applications, Android and iOS mobile apps, AI chat/voice automation workflows, and in-house free web utilities like Tap2Xerox.',
  },
  {
    question: 'What is included in the ₹1,999 Business Website Launch Package?',
    answer:
      'The starter package covers a responsive 4-page website (Home, About, Services, Contact), service or product listings, enquiry form, WhatsApp button, Google Maps embed, social links, basic SEO setup, SSL certificate, deployment, plus 1-year domain, hosting, and basic maintenance.',
  },
  {
    question: 'What is Tap2Xerox and how does it work?',
    answer:
      'Tap2Xerox (tap2xerox.creoxy.io) is a free QR-to-print web utility built by Creoxy for local photocopy and print shops. Walk-in customers scan a shop’s counter QR code, upload documents, preview pages with print preferences, and collect copies from the shop without needing WhatsApp forwarding or an app install.',
  },
  {
    question: 'How does Creoxy handle pricing for custom apps and AI projects?',
    answer:
      'Custom web applications, mobile apps, payment integrations, and AI automation systems are scoped based on required screens, workflows, and third-party APIs. You receive a clear written scope and quote before any development begins.',
  },
  {
    question: 'Does Creoxy use cookies or advertising on its sites?',
    answer:
      'creoxy.io uses Google Tag Manager to understand site traffic and improve user experience. Creoxy is also preparing support for Google AdSense on eligible properties such as Tap2Xerox to keep free utilities sustainable. You can read full cookie disclosures and Google Ad Settings opt-out instructions on our Privacy Policy page.',
  },
  {
    question: 'How can I contact Creoxy for project work or Tap2Xerox support?',
    answer:
      'You can reach Creoxy directly on WhatsApp or phone at +91 9356965876, email us at contact@creoxy.io, or submit a brief through the Contact page. We support English, Hindi, and Marathi.',
  },
]

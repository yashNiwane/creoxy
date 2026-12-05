export type BlueprintCategory = 'All' | 'Websites' | 'Web Apps' | 'Mobile' | 'AI Automation'

export interface BlueprintProject {
  id: string
  category: Exclude<BlueprintCategory, 'All'>
  badge: string
  title: string
  tagline: string
  description: string
  stack: string[]
  highlights: string[]
  whatsappPrompt: string
  preview: {
    brandLabel: string
    urlSlug: string
    headline: string
    subline: string
    primaryAction: string
    secondaryAction: string
    items: {
      title: string
      meta: string
      tag: string
    }[]
    statusLine: string
  }
}

export const BLUEPRINT_CATEGORIES: BlueprintCategory[] = [
  'All',
  'Websites',
  'Web Apps',
  'Mobile',
  'AI Automation',
]

export const BLUEPRINTS: BlueprintProject[] = [
  {
    id: 'launch-storefront',
    category: 'Websites',
    badge: 'Launch Package Blueprint',
    title: 'Local Service & Product Storefront',
    tagline: 'Architecture matching the ₹1,999 Business Website Launch Package.',
    description:
      'A clean four-page business site built to turn local search and WhatsApp clicks into direct enquiries. Includes structured service cards, embedded location map block, and mobile-first contact routing.',
    stack: ['Responsive Web', 'WhatsApp Routing', 'Google Maps', 'SSL & Basic SEO'],
    highlights: [
      'Home, About, Services, and Contact page flow',
      'Scannable product and service listings with quick enquiry triggers',
      'Fast page load with accessible contrast and clear phone tap targets',
    ],
    whatsappPrompt:
      'Hello Creoxy, I saw the Local Service Storefront blueprint and want the ₹1,999 Launch Package.',
    preview: {
      brandLabel: 'Vertex Electrical & Supply',
      urlSlug: 'vertexsupply.in/services',
      headline: 'Industrial & home electrical supply, delivered on schedule.',
      subline: 'Browse verified inventory lines or message the counter directly on WhatsApp.',
      primaryAction: 'Enquire on WhatsApp',
      secondaryAction: 'View Store Map',
      items: [
        { title: 'Switchgear & Panels', meta: 'Commercial & residential units', tag: 'In catalog' },
        { title: 'LED Site Lighting', meta: 'Bulk contractor pricing', tag: 'Fast dispatch' },
        { title: 'Copper Cabling Rolls', meta: 'ISI certified grades', tag: 'Quote ready' },
      ],
      statusLine: 'HTTPS active · Mobile & Desktop verified · Direct WhatsApp link',
    },
  },
  {
    id: 'operations-portal',
    category: 'Web Apps',
    badge: 'Web App Prototype',
    title: 'Clinic & Appointment Operations Portal',
    tagline: 'Custom browser dashboard for bookings, patient intake, and staff queues.',
    description:
      'Built for service businesses that outgrow manual spreadsheets. Staff track incoming bookings, filter appointment slots, and trigger instant WhatsApp reminders from one workspace.',
    stack: ['React + TypeScript', 'REST APIs', 'Role Access', 'Status Tracking'],
    highlights: [
      'Keyboard-accessible schedule board and intake filters',
      'Tabular numeric time slots and instant status changes',
      'Structured booking records ready for billing or exports',
    ],
    whatsappPrompt:
      'Hello Creoxy, I would like to build a custom Web Application similar to the Operations Portal blueprint.',
    preview: {
      brandLabel: 'CareLine Desk',
      urlSlug: 'app.careline.local/queue',
      headline: 'Today’s schedule and patient intake queue.',
      subline: 'Filter slots by specialist, confirm arrivals, and send automated visit reminders.',
      primaryAction: 'New Booking',
      secondaryAction: 'Export Day Sheet',
      items: [
        { title: '10:30 AM · Dental Consultation', meta: 'Dr. Nair · Room 02', tag: 'Confirmed' },
        { title: '11:15 AM · Follow-up Review', meta: 'Dr. Kulkarni · Room 01', tag: 'Checked in' },
        { title: '12:00 PM · New Intake', meta: 'Online form · Verified', tag: 'Pending' },
      ],
      statusLine: 'Role-gated portal · Real-time queue state · Audit trail',
    },
  },
  {
    id: 'field-companion',
    category: 'Mobile',
    badge: 'Mobile App Prototype',
    title: 'Field Technician & Service Companion',
    tagline: 'Pocket-first mobile workflow for service visits, checklists, and handoffs.',
    description:
      'Designed for technicians and delivery staff working on variable mobile networks. Large tap targets, clear job checklists, and one-tap customer call or WhatsApp updates.',
    stack: ['Cross-Platform Mobile', 'Offline Cache', 'Push Alerts', 'Photo Proof'],
    highlights: [
      'Thumb-friendly 44px+ action controls for outdoor and one-handed use',
      'Structured step completion with photo attachment support',
      'Automatic sync when mobile signal returns',
    ],
    whatsappPrompt:
      'Hello Creoxy, I want to explore a Mobile Application like the Field Companion blueprint.',
    preview: {
      brandLabel: 'RouteOps Mobile',
      urlSlug: 'mobile://routeops/active-jobs',
      headline: '3 assigned service stops remaining today.',
      subline: 'Tap a job card to open site navigation, checklist steps, and customer handoff.',
      primaryAction: 'Start Route',
      secondaryAction: 'Call Dispatch',
      items: [
        { title: 'Stop #14 · AC Unit Servicing', meta: 'Baner Road · Window 11:00 to 12:00', tag: 'Active' },
        { title: 'Stop #15 · Filter Replacement', meta: 'Kothrud · Parts packed', tag: 'Queued' },
        { title: 'Stop #16 · Annual Inspection', meta: 'Shivajinagar · Signed brief', tag: 'Queued' },
      ],
      statusLine: 'iOS & Android ready · Offline queue · 1-tap customer update',
    },
  },
  {
    id: 'ai-intake-triage',
    category: 'AI Automation',
    badge: 'AI Workflow Prototype',
    title: 'AI Lead Triage & Document Assistant',
    tagline: 'Automated customer replies grounded strictly in your service rules and pricing.',
    description:
      'Instead of leaving evening or weekend enquiries waiting, a structured assistant answers verified FAQ items, collects budget and timeline details, and passes a clean summary to your WhatsApp.',
    stack: ['Grounded AI', 'Structured Intake', 'WhatsApp Handoff', 'Guardrails'],
    highlights: [
      'Answers strictly from approved service docs and pricing sheets',
      'Collects name, project type, and phone number in plain language',
      'Escalates complex custom requests straight to a human builder',
    ],
    whatsappPrompt:
      'Hello Creoxy, I want to set up an AI Automation intake workflow for my business.',
    preview: {
      brandLabel: 'Creoxy Intake Assistant',
      urlSlug: 'workflow://ai-intake/whatsapp-sync',
      headline: 'Qualify incoming questions before they reach your team.',
      subline: 'Verified policy answers plus structured lead cards pushed straight to WhatsApp.',
      primaryAction: 'Test Intake Flow',
      secondaryAction: 'View Summary Schema',
      items: [
        { title: 'Question: Launch offer domain renewal?', meta: 'Matched from Pricing Doc §3', tag: 'Verified reply' },
        { title: 'Captured Lead: Custom Booking App', meta: 'Phone verified · Target: 4 weeks', tag: 'Routed' },
        { title: 'Escalation: Custom ERP Sync', meta: 'Flagged for engineering call', tag: 'Human handoff' },
      ],
      statusLine: 'Zero hallucinated pricing · Structured JSON brief · Instant handoff',
    },
  },
]

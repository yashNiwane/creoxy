import agentVDashboard from '../assets/projects/agent-v-dashboard.webp'
import agentVFlow from '../assets/projects/agent-v-flow.webp'
import agentVTools from '../assets/projects/agent-v-tools.webp'
import oneMoreDealAppStore from '../assets/projects/onemoredeal-appstore.webp'
import oneMoreDealPlayStore from '../assets/projects/onemoredeal-playstore.webp'
import type { TechIconName } from '../components/TechIcon'

export type BlueprintCategory = 'All' | 'AI Automation' | 'Mobile'

export interface ProjectScreenshot {
  id: string
  label: string
  src: string
  alt: string
  caption: string
}

export interface BlueprintProject {
  id: string
  category: Exclude<BlueprintCategory, 'All'>
  badge: string
  isShipped: boolean
  title: string
  tagline: string
  description: string
  stack: { label: string; icon?: TechIconName }[]
  highlights: string[]
  whatsappPrompt: string
  projectUrl?: string
  screenshots?: ProjectScreenshot[]
  preview?: {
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
  'AI Automation',
  'Mobile',
]

export const BLUEPRINTS: BlueprintProject[] = [
  {
    id: 'agent-v',
    category: 'AI Automation',
    badge: 'Shipped Platform',
    isShipped: true,
    title: 'Agent V: Voice Intelligence Platform',
    tagline: 'Autonomous AI tele-calling and conversational workflow studio (~480ms latency).',
    description:
      'Engineered to deploy real-time voice agents over low-latency WebRTC and custom SIP trunking with a 95% call connect rate. Orchestrates Whisper speech recognition, Sarvam neural voices for regional dialects, visual flow graphs, and HTTP CRM booking actions.',
    stack: [
      { label: 'Python', icon: 'python' },
      { label: 'React', icon: 'react' },
      { label: 'Whisper AI' },
      { label: 'Sarvam AI' },
      { label: 'SIP & WebRTC' },
      { label: 'RAG / LLMs' },
    ],
    highlights: [
      'Sub-500ms (~480ms) live telephony response latency',
      'Visual state-machine studio with in-browser voice and chat testing',
      'Extensible tool registry for real-time CRM booking and CSV lead export',
    ],
    whatsappPrompt:
      'Hello Creoxy, I saw Agent V and want to discuss an AI voice or chat automation system.',
    projectUrl: 'https://niwane.vercel.app/project/agent-v',
    screenshots: [
      {
        id: 'dashboard',
        label: 'Overview & Telemetry',
        src: agentVDashboard,
        alt: 'Agent V dashboard showing active voice agent workflow, Gemini 3.1 Live voice model, and ~480ms average latency',
        caption: 'Agent V Dashboard & Telephony Telemetry (~480ms average latency)',
      },
      {
        id: 'flow',
        label: 'Flow Studio',
        src: agentVFlow,
        alt: 'Agent V visual flow builder showing global prompt node, sales booking node, end call node, and browser audio tester',
        caption: 'Visual Flow Studio: State Machine Graph & In-Browser Voice Testing',
      },
      {
        id: 'tools',
        label: 'Tool Registry',
        src: agentVTools,
        alt: 'Agent V Tools page listing Book Real Estate Meeting HTTP API, Calculator, End Call, and Save Lead to CSV actions',
        caption: 'Extensible Tool Registry for Real-Time CRM Booking & HTTP Actions',
      },
    ],
  },
  {
    id: 'onemoredeal',
    category: 'Mobile',
    badge: 'Live on Play & App Store',
    isShipped: true,
    title: 'One More Deal: Real Estate App',
    tagline: 'Production property marketplace live on Google Play and Apple App Store.',
    description:
      'Mobile marketplace built for real estate builders, brokers, and buyers across residential and commercial listings. Engineered in Flutter and Dart with reactive state management, AWS backend, PostgreSQL geo-spatial discovery, and Redis query caching.',
    stack: [
      { label: 'Flutter', icon: 'flutter' },
      { label: 'PostgreSQL', icon: 'postgresql' },
      { label: 'Redis', icon: 'redis' },
      { label: 'Google Play', icon: 'googleplay' },
      { label: 'App Store', icon: 'apple' },
      { label: 'AWS Bedrock' },
    ],
    highlights: [
      'Published on both Apple App Store (iOS) and Google Play Store (100+ downloads)',
      'Verified broker and builder discovery feeds with locality search',
      'Direct call and WhatsApp connect triggers on every property listing',
    ],
    whatsappPrompt:
      'Hello Creoxy, I saw One More Deal and want to discuss building a mobile app.',
    projectUrl: 'https://niwane.vercel.app/project/onemoredeal',
    screenshots: [
      {
        id: 'appstore',
        label: 'Apple App Store',
        src: oneMoreDealAppStore,
        alt: 'One More Deal listing on Apple App Store displaying four mobile screens of verified Pune property listings and broker tools',
        caption: 'Apple App Store release: Verified broker network and property discovery feeds',
      },
      {
        id: 'playstore',
        label: 'Google Play Store',
        src: oneMoreDealPlayStore,
        alt: 'One More Deal listing on Google Play Store showing 100+ downloads and Android screenshots',
        caption: 'Google Play Store release: 100+ active downloads and ongoing updates',
      },
    ],
  },
]

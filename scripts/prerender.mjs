import { readFileSync, writeFileSync, rmSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const rootDir = resolve(__dirname, '..')
const distDir = resolve(rootDir, 'dist')
const ssrDir = resolve(rootDir, 'dist-ssr')

const SITE_URL = 'https://www.creoxy.io'

const ROUTES = [
  {
    path: '/',
    file: 'index.html',
    title: 'Creoxy | Websites, Web Apps, Mobile Apps & AI Automation',
    description:
      'Creoxy builds fast business websites, web applications, mobile apps, AI workflows, and free web utilities like Tap2Xerox. Start with the ₹1,999 Business Website Launch Package or request a custom build.',
  },
  {
    path: '/services',
    file: 'services.html',
    title: 'Services | Creoxy Web, Mobile & AI Agency',
    description:
      'Website development, web applications, mobile apps, AI automation, and custom digital engineering by Creoxy with clear scope and direct support.',
  },
  {
    path: '/launch-package',
    file: 'launch-package.html',
    title: 'Business Website Launch Package (₹1,999) | Creoxy',
    description:
      'Complete ₹1,999 Business Website Launch Package with responsive pages, 1-year domain, hosting, SSL, maintenance, WhatsApp integration, Google Maps, and basic SEO.',
  },
  {
    path: '/portfolio',
    file: 'portfolio.html',
    title: 'Portfolio & Shipped Products | Creoxy',
    description:
      'Explore shipped Voice AI, web, and mobile products built by Creoxy, including Agent V and One More Deal.',
  },
  {
    path: '/tap2xerox',
    file: 'tap2xerox.html',
    title: 'Tap2Xerox — Free QR-to-Print Web App Guide | Creoxy',
    description:
      'Learn how Tap2Xerox (tap2xerox.creoxy.io) works: scan a print shop QR code, upload documents, preview print options, and collect copies without WhatsApp clutter or app installs.',
  },
  {
    path: '/about',
    file: 'about.html',
    title: 'About Creoxy | Web, Mobile, AI & Tap2Xerox',
    description:
      'Learn about Creoxy, our engineering services, and our free in-house products including Tap2Xerox for local print shops.',
  },
  {
    path: '/contact',
    file: 'contact.html',
    title: 'Contact Creoxy | Email, WhatsApp & Business Info',
    description:
      'Contact Creoxy via email (contact@creoxy.io), WhatsApp (+91 9356965876), or project brief for websites, apps, AI automation, or Tap2Xerox support.',
  },
  {
    path: '/privacy',
    file: 'privacy.html',
    title: 'Privacy Policy | Creoxy & Tap2Xerox',
    description:
      'Privacy Policy for Creoxy (creoxy.io) and Tap2Xerox (tap2xerox.creoxy.io), covering Google AdSense, third-party cookies, personalized ad opt-outs, Google Tag Manager, and print file handling.',
  },
  {
    path: '/terms',
    file: 'terms.html',
    title: 'Terms of Service | Creoxy & Tap2Xerox',
    description:
      'Terms of Service governing Creoxy web and software services, the ₹1,999 Launch Package, and the free ad-supported Tap2Xerox print-shop utility.',
  },
  {
    path: '/404',
    file: '404.html',
    title: 'Page Not Found | Creoxy',
    description: 'The requested page could not be found on Creoxy.',
    noindex: true,
  },
]

function escapeHtml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

function injectMeta(template, route) {
  const escapedTitle = escapeHtml(route.title)
  const escapedDesc = escapeHtml(route.description)
  const canonicalUrl = route.noindex
    ? `${SITE_URL}/`
    : `${SITE_URL}${route.path === '/' ? '/' : route.path}`

  let html = template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapedTitle}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
      `<meta name="description" content="${escapedDesc}" />`,
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:title" content="${escapedTitle}" />`,
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:description" content="${escapedDesc}" />`,
    )
    .replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`,
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
      `<meta name="twitter:title" content="${escapedTitle}" />`,
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
      `<meta name="twitter:description" content="${escapedDesc}" />`,
    )
    .replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
      `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`,
    )

  if (route.noindex) {
    html = html.replace(
      '</head>',
      '    <meta name="robots" content="noindex" />\n  </head>',
    )
  }

  return html
}

async function run() {
  const templatePath = resolve(distDir, 'index.html')
  const template = readFileSync(templatePath, 'utf-8')
  const ssrEntryUrl = pathToFileURL(resolve(ssrDir, 'entry-server.js')).href
  const { render } = await import(ssrEntryUrl)

  if (!template.includes('<div id="root"></div>')) {
    throw new Error('Could not find <div id="root"></div> mount point in dist/index.html')
  }

  for (const route of ROUTES) {
    const appHtml = render(route.path)
    const withMeta = injectMeta(template, route)
    const output = withMeta.replace(
      '<div id="root"></div>',
      `<div id="root">${appHtml}</div>`,
    )
    const outPath = resolve(distDir, route.file)
    writeFileSync(outPath, output, 'utf-8')
    const sizeKb = (Buffer.byteLength(output, 'utf-8') / 1024).toFixed(1)
    console.log(`Prerendered ${route.path.padEnd(16)} -> dist/${route.file} (${sizeKb} KB)`)
  }

  rmSync(ssrDir, { recursive: true, force: true })
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})

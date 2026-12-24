import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { BRAND } from '../data/creoxy'

interface PageMetaProps {
  title: string
  description: string
  canonicalPath?: string
}

function setMetaContent(selector: string, content: string) {
  const el = document.querySelector(selector)
  if (el) {
    el.setAttribute('content', content)
  }
}

export function PageMeta({ title, description, canonicalPath }: PageMetaProps) {
  const { pathname, hash } = useLocation()
  const isFirstRender = useRef(true)

  useEffect(() => {
    document.title = title
    setMetaContent('meta[name="description"]', description)
    setMetaContent('meta[property="og:title"]', title)
    setMetaContent('meta[property="og:description"]', description)
    setMetaContent('meta[name="twitter:title"]', title)
    setMetaContent('meta[name="twitter:description"]', description)

    const resolvedPath = canonicalPath ?? (pathname === '/' ? '/' : pathname.replace(/\/+$/, ''))
    const canonicalUrl = `${BRAND.siteUrl}${resolvedPath}`
    setMetaContent('meta[property="og:url"]', canonicalUrl)
    const canonicalLink = document.querySelector('link[rel="canonical"]')
    if (canonicalLink) {
      canonicalLink.setAttribute('href', canonicalUrl)
    }
  }, [title, description, canonicalPath, pathname])

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1))
      if (target) {
        target.scrollIntoView()
        return
      }
    }

    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }

    window.scrollTo({ top: 0, behavior: 'auto' })
    const main = document.getElementById('main-content')
    if (main) {
      main.focus({ preventScroll: true })
    }
  }, [pathname, hash])

  return null
}

import { useState } from 'react'
import { Monitor, Smartphone, CheckCircle2, ArrowUpRight } from 'lucide-react'
import {
  BLUEPRINTS,
  BLUEPRINT_CATEGORIES,
  type BlueprintCategory,
  type BlueprintProject,
} from '../data/blueprints'
import { WhatsAppButton } from './WhatsAppButton'

interface BlueprintShowcaseProps {
  limit?: number
  showFilters?: boolean
}

function BlueprintPreviewFrame({
  project,
  viewport,
}: {
  project: BlueprintProject
  viewport: 'desktop' | 'mobile'
}) {
  const { preview } = project
  const isMobile = viewport === 'mobile'

  return (
    <div className="flex min-w-0 flex-col items-center justify-center rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-3.5 sm:p-6">
      <div
        className={`w-full min-w-0 overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-[var(--shadow-card)] motion-safe:transition-[max-width] motion-safe:duration-200 ${
          isMobile ? 'max-w-[300px]' : 'max-w-full'
        }`}
      >
        {/* Browser or device bar */}
        <div className="flex min-w-0 items-center justify-between gap-3 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2.5">
          <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--stone-300)]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--stone-300)]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--stone-300)]" />
          </div>
          <div className="min-w-0 truncate rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--text-muted)]">
            {preview.urlSlug}
          </div>
          <span className="shrink-0 font-mono text-[10px] font-semibold tracking-wider text-[var(--accent-text)] uppercase">
            {viewport}
          </span>
        </div>

        {/* Rendered interactive UI sample */}
        <div className="flex flex-col gap-4 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
            <span className="font-display text-sm font-bold text-[var(--text-primary)]">
              {preview.brandLabel}
            </span>
            <span className="rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--accent-text)]">
              {project.badge}
            </span>
          </div>

          <div>
            <p className="font-display text-base leading-snug font-bold text-[var(--text-primary)] sm:text-lg">
              {preview.headline}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
              {preview.subline}
            </p>
          </div>

          <div className={`grid gap-2.5 ${isMobile ? 'grid-cols-1' : 'sm:grid-cols-3'}`}>
            {preview.items.map((item) => (
              <div
                key={item.title}
                className="flex flex-col justify-between gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3"
              >
                <span className="text-xs font-semibold text-[var(--text-primary)]">
                  {item.title}
                </span>
                <span className="text-[11px] text-[var(--text-secondary)]">{item.meta}</span>
                <span className="mt-1 w-fit rounded-md bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[10px] font-medium text-[var(--text-primary)]">
                  {item.tag}
                </span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-lg bg-[var(--stone-900)] px-2.5 py-1 text-xs font-semibold text-white">
                <span>{preview.primaryAction}</span>
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </span>
              <span className="inline-flex items-center rounded-lg border border-[var(--border-subtle)] px-2.5 py-1 text-xs font-medium text-[var(--text-secondary)]">
                {preview.secondaryAction}
              </span>
            </div>
            <span className="font-mono text-[11px] text-[var(--text-muted)]">
              {preview.statusLine}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

export function BlueprintShowcase({
  limit,
  showFilters = true,
}: BlueprintShowcaseProps) {
  const [activeCategory, setActiveCategory] = useState<BlueprintCategory>('All')
  const [viewports, setViewports] = useState<Record<string, 'desktop' | 'mobile'>>({})

  const filtered =
    activeCategory === 'All'
      ? BLUEPRINTS
      : BLUEPRINTS.filter((item) => item.category === activeCategory)

  const items = limit ? filtered.slice(0, limit) : filtered

  const getViewport = (id: string) => viewports[id] ?? 'desktop'

  return (
    <div className="flex flex-col gap-8">
      {showFilters ? (
        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Filter blueprints by category"
        >
          {BLUEPRINT_CATEGORIES.map((category) => {
            const active = activeCategory === category
            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveCategory(category)}
                className={`btn-press min-h-10 rounded-xl border px-4 py-2 text-sm font-medium ${
                  active
                    ? 'border-[var(--stone-900)] bg-[var(--stone-900)] text-white'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                }`}
              >
                {category}
              </button>
            )
          })}
        </div>
      ) : null}

      <div className="flex flex-col gap-8">
        {items.map((project, index) => {
          const viewport = getViewport(project.id)
          return (
            <article
              key={project.id}
              className="grid min-w-0 gap-6 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-card)] sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-8"
            >
              <div className="flex min-w-0 flex-col gap-5 lg:col-span-5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-mono-num text-xs font-semibold text-[var(--accent-text)]">
                    0{index + 1}
                  </span>
                  <span className="rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 py-1 font-mono text-xs font-semibold text-[var(--accent-text)]">
                    {project.badge}
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-[var(--text-primary)]">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-[var(--text-primary)]">
                    {project.tagline}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {project.description}
                  </p>
                </div>

                <ul className="flex flex-col gap-2">
                  {project.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2 text-sm text-[var(--text-secondary)]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-text)]"
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-1 font-mono text-xs text-[var(--text-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="pt-1">
                  <WhatsAppButton
                    size="sm"
                    variant="solid"
                    message={project.whatsappPrompt}
                  >
                    Build something like this
                  </WhatsAppButton>
                </div>
              </div>

              <div className="flex min-w-0 flex-col gap-3 lg:col-span-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs text-[var(--text-muted)]">
                    Interactive UI Preview
                  </span>
                  <div
                    className="inline-flex rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-1"
                    role="group"
                    aria-label={`Preview screen width for ${project.title}`}
                  >
                    <button
                      type="button"
                      aria-pressed={viewport === 'desktop'}
                      onClick={() =>
                        setViewports((prev) => ({ ...prev, [project.id]: 'desktop' }))
                      }
                      className={`inline-flex min-h-8 items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium transition-colors ${
                        viewport === 'desktop'
                          ? 'bg-[var(--stone-900)] text-white'
                          : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Desktop</span>
                    </button>
                    <button
                      type="button"
                      aria-pressed={viewport === 'mobile'}
                      onClick={() =>
                        setViewports((prev) => ({ ...prev, [project.id]: 'mobile' }))
                      }
                      className={`inline-flex min-h-8 items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium transition-colors ${
                        viewport === 'mobile'
                          ? 'bg-[var(--stone-900)] text-white'
                          : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Mobile</span>
                    </button>
                  </div>
                </div>

                <BlueprintPreviewFrame project={project} viewport={viewport} />
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}

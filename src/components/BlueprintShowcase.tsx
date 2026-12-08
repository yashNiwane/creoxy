import { useState, type KeyboardEvent } from 'react'
import { Monitor, Smartphone, CheckCircle2, ArrowUpRight, ExternalLink } from 'lucide-react'
import {
  BLUEPRINTS,
  BLUEPRINT_CATEGORIES,
  type BlueprintCategory,
  type BlueprintProject,
} from '../data/blueprints'
import { WhatsAppButton } from './WhatsAppButton'
import { TechIcon } from './TechIcon'

interface BlueprintShowcaseProps {
  limit?: number
  showFilters?: boolean
}

function ShippedScreenshotGallery({ project }: { project: BlueprintProject }) {
  const screenshots = project.screenshots ?? []
  const [activeIndex, setActiveIndex] = useState(0)
  const current = screenshots[activeIndex] ?? screenshots[0]

  if (!current) return null

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      setActiveIndex((index + 1) % screenshots.length)
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      setActiveIndex((index - 1 + screenshots.length) % screenshots.length)
    }
  }

  return (
    <div className="flex min-w-0 flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-2 font-mono text-xs font-medium text-[var(--text-muted)]">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--cord-accent)]" aria-hidden="true" />
          <span>Production Screenshots</span>
        </span>
        {screenshots.length > 1 ? (
          <div
            className="surface-dark flex max-w-full flex-wrap gap-1 rounded-2xl border border-white/15 bg-[var(--bg-dark)] p-1 shadow-[var(--shadow-card)] sm:rounded-full"
            role="tablist"
            aria-label={`Screenshots for ${project.title}`}
          >
            {screenshots.map((shot, idx) => {
              const selected = idx === activeIndex
              return (
                <button
                  key={shot.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActiveIndex(idx)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className={`min-h-8 rounded-full px-3 text-xs font-medium transition-colors ${
                    selected
                      ? 'bg-[var(--stone-50)] font-semibold text-[var(--stone-900)]'
                      : 'text-[#e8e8e8] hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {shot.label}
                </button>
              )
            })}
          </div>
        ) : null}
      </div>

      <figure className="studio-dark surface-dark flex min-w-0 flex-col gap-3 rounded-3xl border border-[var(--border-dark)] bg-[var(--bg-dark)] p-3 shadow-[var(--shadow-elevated)] sm:p-4">
        <div className="flex items-center justify-between gap-3 px-1">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="h-2 w-2 rounded-full bg-[var(--cord-accent)]" />
          </div>
          <span className="truncate font-mono text-[11px] text-[var(--text-on-dark-muted)]">
            {current.label}
          </span>
        </div>
        <div className="overflow-hidden rounded-xl bg-[var(--bg-dark-elevated)] outline-1 -outline-offset-1 outline-white/10">
          <img
            src={current.src}
            alt={current.alt}
            className="aspect-[16/9] w-full object-cover object-top"
          />
        </div>
        <figcaption className="px-1 font-mono text-xs text-[var(--text-on-dark-muted)]">
          {current.caption}
        </figcaption>
      </figure>
    </div>
  )
}

function BlueprintPreviewFrame({
  project,
  viewport,
}: {
  project: BlueprintProject
  viewport: 'desktop' | 'mobile'
}) {
  const { preview } = project
  if (!preview) return null
  const isMobile = viewport === 'mobile'

  return (
    <div className="studio-dark surface-dark flex min-w-0 flex-col items-center justify-center rounded-3xl border border-[var(--border-dark)] bg-[var(--bg-dark)] p-3.5 shadow-[var(--shadow-elevated)] sm:p-6">
      <div
        className={`w-full min-w-0 overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-[var(--shadow-card)] motion-safe:transition-[max-width] motion-safe:duration-200 ${
          isMobile ? 'max-w-[300px]' : 'max-w-full'
        }`}
      >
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
          className="surface-dark inline-flex w-fit max-w-full flex-wrap items-center gap-1 rounded-2xl border border-white/15 bg-[var(--bg-dark)] p-1 shadow-[var(--shadow-card)] sm:rounded-full"
          role="group"
          aria-label="Filter projects by category"
        >
          {BLUEPRINT_CATEGORIES.map((category) => {
            const active = activeCategory === category
            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveCategory(category)}
                className={`btn-press min-h-9 rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                  active
                    ? 'bg-[var(--stone-50)] font-semibold text-[var(--stone-900)]'
                    : 'text-[#e8e8e8] hover:bg-white/10 hover:text-white'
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
              className="grid min-w-0 gap-6 rounded-3xl border border-[var(--border-ink)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-card)] sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-8"
            >
              <div className="flex min-w-0 flex-col gap-5 lg:col-span-5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="charm-badge inline-flex h-8 w-8 items-center justify-center font-mono-num text-xs font-bold text-[var(--cord-accent)]">
                    0{index + 1}
                  </span>
                  <span
                    className={`rounded-full px-3 py-1 font-mono text-xs font-semibold ${
                      project.isShipped
                        ? 'bg-[var(--stone-900)] text-white'
                        : 'border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-text)]'
                    }`}
                  >
                    {project.badge}
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-2xl font-extrabold tracking-[-0.025em] text-[var(--text-primary)]">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-[var(--text-secondary)]">
                    {project.tagline}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.highlights.map((highlight) => (
                    <span
                      key={highlight}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold text-[var(--accent-text)]"
                    >
                      <CheckCircle2
                        className="h-3.5 w-3.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech.label}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-ink)] bg-[var(--bg-canvas)] px-3 py-1 font-mono text-xs text-[var(--text-primary)]"
                    >
                      {tech.icon ? (
                        <TechIcon name={tech.icon} className="h-3.5 w-3.5 text-[var(--accent-text)]" />
                      ) : null}
                      <span>{tech.label}</span>
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <WhatsAppButton
                    size="sm"
                    variant="solid"
                    message={project.whatsappPrompt}
                  >
                    Build something like this
                  </WhatsAppButton>

                  {project.projectUrl ? (
                    <a
                      href={project.projectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-press inline-flex min-h-10 items-center gap-1.5 rounded-full border border-[var(--border-ink-strong)] bg-[var(--bg-canvas)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
                    >
                      <span>Project write-up</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              </div>

              <div className="flex min-w-0 flex-col gap-3 lg:col-span-7">
                {project.screenshots && project.screenshots.length > 0 ? (
                  <ShippedScreenshotGallery project={project} />
                ) : (
                  <>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs text-[var(--text-muted)]">
                        Interactive UI Preview
                      </span>
                      <div
                        className="surface-dark inline-flex rounded-full border border-white/15 bg-[var(--bg-dark)] p-1"
                        role="group"
                        aria-label={`Preview screen width for ${project.title}`}
                      >
                        <button
                          type="button"
                          aria-pressed={viewport === 'desktop'}
                          onClick={() =>
                            setViewports((prev) => ({ ...prev, [project.id]: 'desktop' }))
                          }
                          className={`inline-flex min-h-8 items-center gap-1.5 rounded-full px-3 text-xs font-medium transition-colors ${
                            viewport === 'desktop'
                              ? 'bg-[var(--stone-50)] font-semibold text-[var(--stone-900)]'
                              : 'text-[#e8e8e8] hover:text-white'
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
                          className={`inline-flex min-h-8 items-center gap-1.5 rounded-full px-3 text-xs font-medium transition-colors ${
                            viewport === 'mobile'
                              ? 'bg-[var(--stone-50)] font-semibold text-[var(--stone-900)]'
                              : 'text-[#e8e8e8] hover:text-white'
                          }`}
                        >
                          <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Mobile</span>
                        </button>
                      </div>
                    </div>

                    <BlueprintPreviewFrame project={project} viewport={viewport} />
                  </>
                )}
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}

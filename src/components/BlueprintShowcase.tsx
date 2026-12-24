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
import { Safari } from './ui/safari'
import { BorderBeam } from './ui/border-beam'
import { BlurFade } from './ui/blur-fade'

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
        <span className="inline-flex items-center gap-2 font-mono text-xs font-medium text-zinc-500">
          <span className="h-1.5 w-1.5 rounded-full bg-orange-500" aria-hidden="true" />
          <span>Production Screenshots</span>
        </span>
        {screenshots.length > 1 ? (
          <div
            className="flex max-w-full flex-wrap gap-1 rounded-full border border-zinc-200 bg-zinc-50 p-1"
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
                  className={`min-h-8 rounded-full px-3 text-xs font-semibold transition-all ${
                    selected
                      ? 'bg-white text-zinc-950 shadow-[0_1px_3px_rgba(9,9,11,0.08),0_0_0_1px_rgba(9,9,11,0.06)]'
                      : 'text-zinc-600 hover:text-zinc-950'
                  }`}
                >
                  {shot.label}
                </button>
              )
            })}
          </div>
        ) : null}
      </div>

      <figure className="flex min-w-0 flex-col gap-2.5">
        <div className="relative overflow-hidden rounded-[20px] border border-zinc-200/90 bg-zinc-50 p-2 shadow-[0_16px_48px_-18px_rgba(9,9,11,0.14)]">
          <Safari
            url={
              project.id === 'agent-v'
                ? `agentv.creoxy.io/${current.id}`
                : current.id === 'appstore'
                  ? 'apps.apple.com/in/app/one-more-deal'
                  : 'play.google.com/store/apps/one-more-deal'
            }
            imageSrc={current.src}
            imageAlt={current.alt}
          />
          <BorderBeam
            size={150}
            duration={11}
            borderWidth={1.5}
            colorFrom="#FE6902"
            colorTo="#F59E0B"
          />
        </div>
        <figcaption className="px-1 font-mono text-xs text-zinc-500">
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
    <div className="flex min-w-0 flex-col items-center justify-center rounded-3xl border border-zinc-200 bg-zinc-50 p-4 sm:p-6">
      <div
        className={`w-full min-w-0 overflow-hidden rounded-xl border border-zinc-200 bg-white text-zinc-950 shadow-[var(--shadow-card)] motion-safe:transition-[max-width] motion-safe:duration-200 ${
          isMobile ? 'max-w-[300px]' : 'max-w-full'
        }`}
      >
        <div className="flex min-w-0 items-center justify-between gap-3 border-b border-zinc-200 bg-zinc-50 px-3.5 py-2.5">
          <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-300" />
          </div>
          <div className="min-w-0 truncate rounded-md border border-zinc-200 bg-white px-2.5 py-0.5 font-mono text-[11px] text-zinc-500">
            {preview.urlSlug}
          </div>
          <span className="shrink-0 font-mono text-[10px] font-semibold tracking-wider text-orange-700 uppercase">
            {viewport}
          </span>
        </div>

        <div className="flex flex-col gap-4 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-100 pb-3">
            <span className="font-display text-sm font-bold text-zinc-950">
              {preview.brandLabel}
            </span>
            <span className="rounded-full bg-orange-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-orange-800">
              {project.badge}
            </span>
          </div>

          <div>
            <p className="font-display text-base leading-snug font-bold text-zinc-950 sm:text-lg">
              {preview.headline}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-zinc-600 sm:text-sm">
              {preview.subline}
            </p>
          </div>

          <div className={`grid gap-2.5 ${isMobile ? 'grid-cols-1' : 'sm:grid-cols-3'}`}>
            {preview.items.map((item) => (
              <div
                key={item.title}
                className="flex flex-col justify-between gap-1.5 rounded-xl border border-zinc-200 bg-zinc-50 p-3"
              >
                <span className="text-xs font-semibold text-zinc-950">{item.title}</span>
                <span className="text-[11px] text-zinc-600">{item.meta}</span>
                <span className="mt-1 w-fit rounded-md bg-white px-2 py-0.5 font-mono text-[10px] font-medium text-zinc-800 ring-1 ring-zinc-200">
                  {item.tag}
                </span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-zinc-100 pt-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-lg bg-zinc-950 px-2.5 py-1 text-xs font-semibold text-white">
                <span>{preview.primaryAction}</span>
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </span>
              <span className="inline-flex items-center rounded-lg border border-zinc-200 px-2.5 py-1 text-xs font-medium text-zinc-600">
                {preview.secondaryAction}
              </span>
            </div>
            <span className="font-mono text-[11px] text-zinc-500">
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
          className="inline-flex w-fit max-w-full flex-wrap items-center gap-1 rounded-full border border-zinc-200 bg-zinc-50 p-1 shadow-2xs"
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
                className={`btn-press min-h-9 rounded-full px-4 py-1.5 text-sm font-semibold transition-all ${
                  active
                    ? 'bg-zinc-950 text-white shadow-xs'
                    : 'text-zinc-600 hover:bg-white hover:text-zinc-950'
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
            <BlurFade key={project.id} delay={0.08 * index} inView>
              <article className="grid min-w-0 gap-7 rounded-3xl border border-zinc-200/90 bg-white p-5 shadow-[var(--shadow-card)] sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-10">
                <div className="flex min-w-0 flex-col gap-5 lg:col-span-5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-orange-200 bg-orange-50 font-mono-num text-xs font-bold text-orange-700">
                      0{index + 1}
                    </span>
                    <span
                      className={`rounded-full px-3 py-1 font-mono text-[11px] font-semibold ${
                        project.isShipped
                          ? 'bg-zinc-950 text-white'
                          : 'border border-orange-200 bg-orange-50 text-orange-800'
                      }`}
                    >
                      {project.badge}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-2xl font-extrabold tracking-[-0.03em] text-zinc-950 sm:text-3xl">
                      {project.title}
                    </h3>
                    <p className="mt-1.5 text-sm font-medium text-zinc-700 sm:text-base">
                      {project.tagline}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                      {project.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {project.highlights.map((highlight) => (
                      <span
                        key={highlight}
                        className="inline-flex items-center gap-1.5 rounded-full border border-orange-200/80 bg-orange-50/80 px-3 py-1 text-xs font-semibold text-orange-800"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{highlight}</span>
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech.label}
                        className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 font-mono text-[11px] font-medium text-zinc-700"
                      >
                        {tech.icon ? (
                          <TechIcon name={tech.icon} className="h-3.5 w-3.5 text-orange-600" />
                        ) : null}
                        <span>{tech.label}</span>
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <WhatsAppButton size="sm" variant="solid" message={project.whatsappPrompt}>
                      Build something like this
                    </WhatsAppButton>

                    {project.projectUrl ? (
                      <a
                        href={project.projectUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-press inline-flex min-h-10 items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-4 py-2 text-xs font-semibold text-zinc-900 shadow-2xs hover:border-zinc-300 hover:bg-zinc-50"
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
                        <span className="font-mono text-xs text-zinc-500">
                          Interactive UI Preview
                        </span>
                        <div
                          className="inline-flex rounded-full border border-zinc-200 bg-zinc-50 p-1"
                          role="group"
                          aria-label={`Preview screen width for ${project.title}`}
                        >
                          <button
                            type="button"
                            aria-pressed={viewport === 'desktop'}
                            onClick={() =>
                              setViewports((prev) => ({ ...prev, [project.id]: 'desktop' }))
                            }
                            className={`inline-flex min-h-8 items-center gap-1.5 rounded-full px-3 text-xs font-semibold transition-all ${
                              viewport === 'desktop'
                                ? 'bg-white text-zinc-950 shadow-2xs'
                                : 'text-zinc-600 hover:text-zinc-950'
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
                            className={`inline-flex min-h-8 items-center gap-1.5 rounded-full px-3 text-xs font-semibold transition-all ${
                              viewport === 'mobile'
                                ? 'bg-white text-zinc-950 shadow-2xs'
                                : 'text-zinc-600 hover:text-zinc-950'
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
            </BlurFade>
          )
        })}
      </div>
    </div>
  )
}

import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Check, ArrowRight, Plus, Info } from 'lucide-react'
import { LAUNCH_PACKAGE } from '../data/creoxy'
import { WhatsAppButton } from './WhatsAppButton'

interface LaunchSpecCardProps {
  mode?: 'compact' | 'full'
  tone?: 'light' | 'dark'
}

export function LaunchSpecCard({ mode = 'compact', tone = 'dark' }: LaunchSpecCardProps) {
  const [selectedAddons, setSelectedAddons] = useState<string[]>([])
  const isDark = tone === 'dark'

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    )
  }

  const selectedAddonLabels = LAUNCH_PACKAGE.optionalAddons
    .filter((addon) => selectedAddons.includes(addon.id))
    .map((addon) => addon.label)

  const customWhatsappMessage =
    selectedAddonLabels.length > 0
      ? `${LAUNCH_PACKAGE.whatsappPrompt} I also want a quote for: ${selectedAddonLabels.join('; ')}.`
      : LAUNCH_PACKAGE.whatsappPrompt

  const contactSearch =
    selectedAddonLabels.length > 0
      ? `?plan=launch-package&notes=${encodeURIComponent(
          `Interested in the ₹1,999 Business Website Launch Package plus separate quote for: ${selectedAddonLabels.join(', ')}.`,
        )}`
      : '?plan=launch-package'

  return (
    <div
      className={`rounded-3xl border p-6 sm:p-8 ${
        isDark
          ? 'studio-dark surface-dark border-[var(--border-dark)] bg-[var(--bg-dark-elevated)] text-[var(--text-on-dark)] shadow-[var(--shadow-elevated)]'
          : 'border-[var(--border-ink)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-[var(--shadow-elevated)]'
      }`}
    >
      <div
        className={`flex flex-col gap-6 border-b pb-6 md:flex-row md:items-end md:justify-between ${
          isDark ? 'border-[var(--border-dark)]' : 'border-[var(--border-ink)]'
        }`}
      >
        <div>
          <p
            className={`inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.1em] uppercase ${
              isDark ? 'text-[var(--accent-text-on-dark)]' : 'text-[var(--accent-text)]'
            }`}
          >
            <span
              className="inline-block h-2 w-2 rounded-full bg-[var(--cord-accent)]"
              aria-hidden="true"
            />
            <span>{LAUNCH_PACKAGE.billingSummary}</span>
          </p>
          <h3 className="mt-2 font-display text-2xl font-extrabold tracking-[-0.025em] sm:text-3xl">
            {LAUNCH_PACKAGE.title}
          </h3>
          <p
            className={`mt-2 max-w-xl text-sm leading-relaxed sm:text-base ${
              isDark ? 'text-[var(--text-on-dark-muted)]' : 'text-[var(--text-secondary)]'
            }`}
          >
            {LAUNCH_PACKAGE.description}
          </p>
        </div>

        <div
          className={`flex flex-col items-start rounded-2xl border px-5 py-3.5 md:items-end ${
            isDark
              ? 'border-[var(--border-dark)] bg-[var(--bg-dark)]/80'
              : 'studio-dark surface-dark border-[var(--border-dark)] text-[var(--text-on-dark)]'
          }`}
        >
          <span className="font-mono text-xs tracking-[0.08em] text-[var(--text-on-dark-muted)] uppercase">
            Launch Price
          </span>
          <span className="font-mono-num mt-0.5 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            {LAUNCH_PACKAGE.price}
          </span>
        </div>
      </div>

      <div className="mt-7 grid gap-5 md:grid-cols-3">
        {LAUNCH_PACKAGE.groups.map((group) => (
          <div
            key={group.category}
            className={`rounded-2xl border p-5 ${
              isDark
                ? 'border-[var(--border-dark)] bg-[var(--bg-dark)]/70'
                : 'border-[var(--border-ink)] bg-[var(--bg-canvas)]'
            }`}
          >
            <h4
              className={`font-mono text-xs font-semibold tracking-[0.08em] uppercase ${
                isDark ? 'text-[var(--accent-text-on-dark)]' : 'text-[var(--accent-text)]'
              }`}
            >
              {group.category}
            </h4>
            <ul className="mt-4 flex flex-col gap-3">
              {group.items.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm leading-snug">
                  <Check
                    className={`mt-0.5 h-4 w-4 shrink-0 ${
                      isDark ? 'text-[var(--accent-text-on-dark)]' : 'text-[var(--accent-text)]'
                    }`}
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {mode === 'full' ? (
        <div
          className={`mt-6 rounded-2xl border p-5 sm:p-6 ${
            isDark
              ? 'border-[var(--border-dark)] bg-[var(--bg-dark)]/40'
              : 'border-[var(--border-ink)] bg-[var(--bg-subtle)]/65'
          }`}
        >
          <div className="flex flex-col gap-1">
            <h4 className="font-display text-base font-bold">
              Optional add-ons (scoped separately)
            </h4>
          </div>
          <div className="mt-3.5 grid gap-3 sm:grid-cols-2">
            {LAUNCH_PACKAGE.optionalAddons.map((addon) => {
              const checked = selectedAddons.includes(addon.id)
              return (
                <label
                  key={addon.id}
                  className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-3.5 transition-colors ${
                    checked
                      ? isDark
                        ? 'border-[var(--cord-accent)] bg-[var(--bg-dark-elevated)]'
                        : 'border-[var(--stone-900)] bg-[var(--accent-soft)]'
                      : isDark
                        ? 'border-[var(--border-dark)] bg-[var(--bg-dark-elevated)]/50 hover:border-[var(--border-dark-strong)]'
                        : 'border-[var(--border-ink)] bg-[var(--bg-surface)] hover:border-[var(--border-ink-strong)]'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleAddon(addon.id)}
                    className="mt-1 h-4 w-4 shrink-0 accent-[var(--accent-solid)]"
                  />
                  <span className="flex flex-col gap-0.5">
                    <span className="text-sm font-semibold">{addon.label}</span>
                    <span
                      className={`text-xs ${
                        isDark
                          ? 'text-[var(--text-on-dark-muted)]'
                          : 'text-[var(--text-muted)]'
                      }`}
                    >
                      {addon.note}
                    </span>
                  </span>
                </label>
              )
            })}
          </div>
        </div>
      ) : null}

      <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-current/10 pt-6">
        <div className="flex flex-wrap items-center gap-3">
          <WhatsAppButton
            size="lg"
            variant={isDark ? 'dark' : 'solid'}
            message={customWhatsappMessage}
          >
            {selectedAddonLabels.length > 0
              ? `Book Launch + ${selectedAddonLabels.length} Add-on${selectedAddonLabels.length > 1 ? 's' : ''}`
              : 'Book ₹1,999 on WhatsApp'}
          </WhatsAppButton>

          <Link
            to={`/contact${contactSearch}`}
            className={`btn-press inline-flex min-h-12 items-center gap-2 rounded-full border px-6 py-3 text-sm font-bold ${
              isDark
                ? 'border-white/15 bg-[var(--stone-50)] text-[var(--stone-900)] hover:bg-[var(--stone-100)]'
                : 'border-[var(--stone-900)] bg-[var(--stone-900)] text-white hover:bg-[var(--stone-800)]'
            }`}
          >
            <span>Send Brief</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          {mode === 'compact' ? (
            <Link
              to="/launch-package"
              className={`inline-flex min-h-11 items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold ${
                isDark
                  ? 'text-[var(--accent-text-on-dark)] hover:bg-white/5 hover:underline'
                  : 'text-[var(--accent-text)] hover:bg-[var(--accent-soft)] hover:underline'
              }`}
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Add-ons &amp; FAQs</span>
            </Link>
          ) : null}
        </div>

        <p
          className={`inline-flex items-center gap-2 text-xs ${
            isDark ? 'text-[var(--text-on-dark-muted)]' : 'text-[var(--text-muted)]'
          }`}
        >
          <Info className="h-3.5 w-3.5 shrink-0 text-[var(--cord-accent)]" aria-hidden="true" />
          <span>{LAUNCH_PACKAGE.disclaimer}</span>
        </p>
      </div>
    </div>
  )
}

import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Check, ArrowRight, Plus, Info } from 'lucide-react'
import { LAUNCH_PACKAGE } from '../data/creoxy'
import { WhatsAppButton } from './WhatsAppButton'
import { BorderBeam } from './ui/border-beam'

interface LaunchSpecCardProps {
  mode?: 'compact' | 'full'
  tone?: 'light' | 'dark'
}

export function LaunchSpecCard({ mode = 'compact' }: LaunchSpecCardProps) {
  const [selectedAddons, setSelectedAddons] = useState<string[]>([])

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
    <div className="relative overflow-hidden rounded-3xl border border-zinc-200/90 bg-white p-6 text-zinc-950 shadow-[var(--shadow-elevated)] sm:p-8 lg:p-10">
      <BorderBeam
        size={220}
        duration={12}
        borderWidth={1.75}
        colorFrom="#FE6902"
        colorTo="#F59E0B"
      />

      <div className="relative flex flex-col gap-6 border-b border-zinc-200/80 pb-7 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-3 py-1 font-mono text-[11px] font-semibold tracking-[0.08em] text-orange-800 uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-orange-500" aria-hidden="true" />
            <span>{LAUNCH_PACKAGE.billingSummary}</span>
          </p>
          <h3 className="mt-3 font-display text-2xl font-extrabold tracking-[-0.03em] text-zinc-950 sm:text-3xl">
            {LAUNCH_PACKAGE.title}
          </h3>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-zinc-600 sm:text-base">
            {LAUNCH_PACKAGE.description}
          </p>
        </div>

        <div className="flex flex-col items-start rounded-2xl border border-orange-200/90 bg-gradient-to-br from-orange-50 to-amber-50/70 px-6 py-4 shadow-2xs md:items-end">
          <span className="font-mono text-[11px] font-semibold tracking-[0.08em] text-orange-800 uppercase">
            Launch Price
          </span>
          <span className="font-mono-num mt-0.5 text-4xl font-extrabold tracking-tight text-zinc-950 sm:text-5xl">
            {LAUNCH_PACKAGE.price}
          </span>
        </div>
      </div>

      <div className="relative mt-7 grid gap-5 md:grid-cols-3">
        {LAUNCH_PACKAGE.groups.map((group) => (
          <div
            key={group.category}
            className="rounded-2xl border border-zinc-200/80 bg-zinc-50/80 p-5"
          >
            <h4 className="font-mono text-[11px] font-semibold tracking-[0.08em] text-orange-800 uppercase">
              {group.category}
            </h4>
            <ul className="mt-4 flex flex-col gap-3">
              {group.items.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm leading-snug text-zinc-800">
                  <span className="mt-0.5 inline-flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-orange-100 text-orange-700">
                    <Check className="h-3 w-3" aria-hidden="true" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {mode === 'full' ? (
        <div className="relative mt-6 rounded-2xl border border-zinc-200/80 bg-zinc-50/70 p-5 sm:p-6">
          <h4 className="font-display text-base font-bold text-zinc-950">
            Optional add-ons (scoped separately)
          </h4>
          <div className="mt-3.5 grid gap-3 sm:grid-cols-2">
            {LAUNCH_PACKAGE.optionalAddons.map((addon) => {
              const checked = selectedAddons.includes(addon.id)
              return (
                <label
                  key={addon.id}
                  className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 transition-all ${
                    checked
                      ? 'border-orange-400 bg-orange-50/80 shadow-2xs'
                      : 'border-zinc-200 bg-white hover:border-zinc-300'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleAddon(addon.id)}
                    className="mt-1 h-4 w-4 shrink-0 accent-orange-600"
                  />
                  <span className="flex flex-col gap-0.5">
                    <span className="text-sm font-semibold text-zinc-950">{addon.label}</span>
                    <span className="text-xs text-zinc-500">{addon.note}</span>
                  </span>
                </label>
              )
            })}
          </div>
        </div>
      ) : null}

      <div className="relative mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-200/80 pt-6">
        <div className="flex flex-wrap items-center gap-3">
          <WhatsAppButton size="lg" variant="solid" message={customWhatsappMessage}>
            {selectedAddonLabels.length > 0
              ? `Book Launch + ${selectedAddonLabels.length} Add-on${selectedAddonLabels.length > 1 ? 's' : ''}`
              : 'Book ₹1,999 on WhatsApp'}
          </WhatsAppButton>

          <Link
            to={`/contact${contactSearch}`}
            className="btn-press inline-flex min-h-12 items-center gap-2 rounded-full bg-zinc-950 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-zinc-800"
          >
            <span>Send Brief</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          {mode === 'compact' ? (
            <Link
              to="/launch-package"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold text-orange-700 hover:bg-orange-50 hover:underline"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Add-ons &amp; FAQs</span>
            </Link>
          ) : null}
        </div>

        <p className="inline-flex items-center gap-2 text-xs text-zinc-500">
          <Info className="h-3.5 w-3.5 shrink-0 text-orange-600" aria-hidden="true" />
          <span>{LAUNCH_PACKAGE.disclaimer}</span>
        </p>
      </div>
    </div>
  )
}

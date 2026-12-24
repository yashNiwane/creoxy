import { useEffect, useRef, useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Check, Copy, Send, RotateCcw } from 'lucide-react'
import { WhatsAppButton } from './WhatsAppButton'
import { BorderBeam } from './ui/border-beam'
import { useLanguage } from '../i18n/LanguageContext'

interface FormValues {
  name: string
  business: string
  phone: string
  email: string
  service: string
  notes: string
}

interface FormErrors {
  name?: string
  phone?: string
  email?: string
  notes?: string
}

const SERVICE_OPTIONS = [
  'Business Website Launch Package (₹1,999)',
  'Website Development (Custom)',
  'Web Application',
  'Mobile Application',
  'AI Automation',
  'Custom Digital Solution',
]

function resolvePlanParam(plan: string | null): string {
  switch (plan) {
    case 'launch-package':
      return 'Business Website Launch Package (₹1,999)'
    case 'web-apps':
      return 'Web Application'
    case 'mobile-apps':
      return 'Mobile Application'
    case 'ai-automation':
      return 'AI Automation'
    case 'custom':
      return 'Custom Digital Solution'
    case 'website':
      return 'Website Development (Custom)'
    default:
      return SERVICE_OPTIONS[0]
  }
}

export function EnquiryForm() {
  const { t } = useLanguage()
  const [searchParams] = useSearchParams()
  const [values, setValues] = useState<FormValues>({
    name: '',
    business: '',
    phone: '',
    email: '',
    service: resolvePlanParam(searchParams.get('plan')),
    notes: searchParams.get('notes') ?? '',
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [submittedBrief, setSubmittedBrief] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)

  const nameRef = useRef<HTMLInputElement>(null)
  const phoneRef = useRef<HTMLInputElement>(null)
  const emailRef = useRef<HTMLInputElement>(null)
  const notesRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    const plan = searchParams.get('plan')
    const notes = searchParams.get('notes')
    if (plan || notes) {
      setValues((prev) => ({
        ...prev,
        service: plan ? resolvePlanParam(plan) : prev.service,
        notes: notes ?? prev.notes,
      }))
    }
  }, [searchParams])

  const validate = (): FormErrors => {
    const next: FormErrors = {}
    if (values.name.trim().length < 2) {
      next.name = 'Enter your name (at least 2 characters).'
    }
    const digits = values.phone.replace(/\D/g, '')
    if (digits.length < 10) {
      next.phone = 'Enter a valid 10-digit phone or WhatsApp number.'
    }
    if (values.email.trim().length > 0 && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = 'Enter a valid email address or leave this field blank.'
    }
    if (values.notes.trim().length < 10) {
      next.notes = 'Describe what you want to build in a few words (at least 10 characters).'
    }
    return next
  }

  const formatBrief = () => {
    const lines = [
      'New Enquiry for Creoxy',
      `Name: ${values.name.trim()}`,
      values.business.trim() ? `Business: ${values.business.trim()}` : null,
      `Phone/WhatsApp: ${values.phone.trim()}`,
      values.email.trim() ? `Email: ${values.email.trim()}` : null,
      `Service: ${values.service}`,
      `Project Details: ${values.notes.trim()}`,
    ].filter(Boolean)
    return lines.join('\n')
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors = validate()
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      if (nextErrors.name) nameRef.current?.focus()
      else if (nextErrors.phone) phoneRef.current?.focus()
      else if (nextErrors.email) emailRef.current?.focus()
      else if (nextErrors.notes) notesRef.current?.focus()
      return
    }

    setSubmittedBrief(formatBrief())
  }

  const handleCopy = async () => {
    if (!submittedBrief) return
    try {
      await navigator.clipboard.writeText(submittedBrief)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  const inputBaseClass =
    'w-full min-w-0 max-w-full rounded-xl border bg-zinc-50/70 px-4 py-3 text-base text-zinc-950 placeholder:text-zinc-400 transition-colors focus:bg-white focus:border-orange-500'

  return (
    <div className="relative min-w-0 overflow-hidden rounded-3xl border border-zinc-200/90 bg-white shadow-[var(--shadow-elevated)]">
      <BorderBeam
        size={190}
        duration={12}
        borderWidth={1.5}
        colorFrom="#FE6902"
        colorTo="#F59E0B"
      />

      <div className="sr-only" role="status" aria-live="polite">
        {submittedBrief ? 'Project brief prepared and ready to send via WhatsApp.' : ''}
      </div>

      {submittedBrief ? (
        <div className="relative flex flex-col gap-6 p-5 sm:p-8">
          <div className="flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-900">
            <Check className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" aria-hidden="true" />
            <div>
              <h3 className="font-display text-lg font-bold">{t.form.readyTitle}</h3>
              <p className="mt-1 text-sm leading-relaxed text-emerald-800">{t.form.readyDesc}</p>
            </div>
          </div>

          <pre className="overflow-x-auto rounded-2xl border border-zinc-200 bg-zinc-50 p-4 font-mono text-xs leading-relaxed whitespace-pre-wrap text-zinc-900 sm:text-sm">
            {submittedBrief}
          </pre>

          <div className="flex flex-wrap items-center gap-3">
            <WhatsAppButton size="lg" variant="solid" message={submittedBrief}>
              {t.form.sendWhatsappBtn}
            </WhatsAppButton>

            <button
              type="button"
              onClick={handleCopy}
              className="btn-press inline-flex min-h-12 items-center gap-2 rounded-full border border-zinc-200 bg-white px-5 py-3 text-sm font-semibold text-zinc-900 shadow-2xs hover:bg-zinc-50"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                  <span>{t.form.copiedBtn}</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>{t.form.copyBtn}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setSubmittedBrief(null)}
              className="btn-press inline-flex min-h-12 items-center gap-2 rounded-full px-4 py-3 text-sm font-medium text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>{t.form.editBtn}</span>
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="relative flex min-w-0 flex-col">
          <div className="border-b border-zinc-200/80 bg-gradient-to-br from-orange-50/70 via-white to-amber-50/40 px-5 py-5 sm:px-8 sm:py-6">
            <p className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.08em] text-orange-800 uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-orange-500" aria-hidden="true" />
              <span>Project Brief</span>
            </p>
            <h3 className="mt-1.5 font-display text-2xl font-extrabold tracking-[-0.025em] text-zinc-950">
              {t.form.title}
            </h3>
            <p className="mt-1 text-sm text-zinc-600">{t.form.subtitle}</p>
          </div>

          <div className="flex min-w-0 flex-col gap-5 p-5 sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="enquiry-name" className="text-sm font-semibold text-zinc-900">
                  {t.form.nameLabel} <span className="text-orange-700">*</span>
                </label>
                <input
                  ref={nameRef}
                  id="enquiry-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Aarav Deshmukh"
                  value={values.name}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'enquiry-name-error' : undefined}
                  onChange={(e) => {
                    setValues((prev) => ({ ...prev, name: e.target.value }))
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }))
                  }}
                  className={`${inputBaseClass} ${
                    errors.name ? 'border-red-600' : 'border-zinc-200'
                  }`}
                />
                {errors.name ? (
                  <p id="enquiry-name-error" className="text-xs font-medium text-red-700">
                    {errors.name}
                  </p>
                ) : null}
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="enquiry-business" className="text-sm font-semibold text-zinc-900">
                  {t.form.businessLabel}
                </label>
                <input
                  id="enquiry-business"
                  name="organization"
                  type="text"
                  autoComplete="organization"
                  placeholder="Kiran Dental Clinic"
                  value={values.business}
                  onChange={(e) => setValues((prev) => ({ ...prev, business: e.target.value }))}
                  className={`${inputBaseClass} border-zinc-200`}
                />
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="enquiry-phone" className="text-sm font-semibold text-zinc-900">
                  {t.form.phoneLabel} <span className="text-orange-700">*</span>
                </label>
                <input
                  ref={phoneRef}
                  id="enquiry-phone"
                  name="tel"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="+91 98765 43210"
                  value={values.phone}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'enquiry-phone-error' : undefined}
                  onChange={(e) => {
                    setValues((prev) => ({ ...prev, phone: e.target.value }))
                    if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }))
                  }}
                  className={`${inputBaseClass} ${
                    errors.phone ? 'border-red-600' : 'border-zinc-200'
                  }`}
                />
                {errors.phone ? (
                  <p id="enquiry-phone-error" className="text-xs font-medium text-red-700">
                    {errors.phone}
                  </p>
                ) : null}
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="enquiry-email" className="text-sm font-semibold text-zinc-900">
                  {t.form.emailLabel}
                </label>
                <input
                  ref={emailRef}
                  id="enquiry-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@company.com"
                  value={values.email}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'enquiry-email-error' : undefined}
                  onChange={(e) => {
                    setValues((prev) => ({ ...prev, email: e.target.value }))
                    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }))
                  }}
                  className={`${inputBaseClass} ${
                    errors.email ? 'border-red-600' : 'border-zinc-200'
                  }`}
                />
                {errors.email ? (
                  <p id="enquiry-email-error" className="text-xs font-medium text-red-700">
                    {errors.email}
                  </p>
                ) : null}
              </div>
            </div>

            <div className="flex min-w-0 flex-col gap-1.5">
              <label htmlFor="enquiry-service" className="text-sm font-semibold text-zinc-900">
                {t.form.serviceLabel}
              </label>
              <select
                id="enquiry-service"
                name="service"
                value={values.service}
                onChange={(e) => setValues((prev) => ({ ...prev, service: e.target.value }))}
                className={`${inputBaseClass} truncate border-zinc-200`}
              >
                {SERVICE_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="enquiry-notes" className="text-sm font-semibold text-zinc-900">
                {t.form.notesLabel} <span className="text-orange-700">*</span>
              </label>
              <textarea
                ref={notesRef}
                id="enquiry-notes"
                name="notes"
                rows={4}
                placeholder={t.form.notesPlaceholder}
                value={values.notes}
                aria-invalid={Boolean(errors.notes)}
                aria-describedby={errors.notes ? 'enquiry-notes-error' : undefined}
                onChange={(e) => {
                  setValues((prev) => ({ ...prev, notes: e.target.value }))
                  if (errors.notes) setErrors((prev) => ({ ...prev, notes: undefined }))
                }}
                className={`${inputBaseClass} min-h-28 resize-y ${
                  errors.notes ? 'border-red-600' : 'border-zinc-200'
                }`}
              />
              {errors.notes ? (
                <p id="enquiry-notes-error" className="text-xs font-medium text-red-700">
                  {errors.notes}
                </p>
              ) : null}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <button
                type="submit"
                className="btn-press inline-flex min-h-12 items-center gap-2 rounded-full bg-zinc-950 px-6 py-3 text-base font-semibold text-white shadow-sm hover:bg-zinc-800"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>{t.form.submitBtn}</span>
              </button>

              <span className="text-xs text-zinc-500">{t.form.orWhatsapp}</span>
            </div>
          </div>
        </form>
      )}
    </div>
  )
}

import { useEffect, useRef, useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Check, Copy, Send, RotateCcw } from 'lucide-react'
import { WhatsAppButton } from './WhatsAppButton'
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
    'w-full min-w-0 max-w-full rounded-xl border bg-[var(--bg-canvas)] px-4 py-3 text-base text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:bg-[var(--bg-surface)]'

  return (
    <div className="min-w-0 overflow-hidden rounded-3xl border border-[var(--border-ink)] bg-[var(--bg-surface)] shadow-[var(--shadow-card)]">
      <div className="sr-only" role="status" aria-live="polite">
        {submittedBrief ? 'Project brief prepared and ready to send via WhatsApp.' : ''}
      </div>

      {submittedBrief ? (
        <div className="flex flex-col gap-6 p-5 sm:p-8">
          <div className="flex items-start gap-3 rounded-2xl border border-[var(--wa-solid)]/30 bg-[var(--wa-soft)] p-4 text-[var(--wa-text)]">
            <Check className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
            <div>
              <h3 className="font-display text-lg font-bold">
                {t.form.readyTitle}
              </h3>
              <p className="mt-1 text-sm leading-relaxed">
                {t.form.readyDesc}
              </p>
            </div>
          </div>

          <pre className="overflow-x-auto rounded-2xl border border-[var(--border-ink)] bg-[var(--bg-canvas)] p-4 font-mono text-xs leading-relaxed whitespace-pre-wrap text-[var(--text-primary)] sm:text-sm">
            {submittedBrief}
          </pre>

          <div className="flex flex-wrap items-center gap-3">
            <WhatsAppButton size="lg" variant="solid" message={submittedBrief}>
              {t.form.sendWhatsappBtn}
            </WhatsAppButton>

            <button
              type="button"
              onClick={handleCopy}
              className="btn-press inline-flex min-h-12 items-center gap-2 rounded-full border border-[var(--border-ink-strong)] bg-[var(--bg-surface)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-[var(--wa-text)]" aria-hidden="true" />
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
              className="btn-press inline-flex min-h-12 items-center gap-2 rounded-full px-4 py-3 text-sm font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>{t.form.editBtn}</span>
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="flex min-w-0 flex-col">
          <div className="studio-dark surface-dark border-b-2 border-[var(--cord-accent)] px-5 py-5 sm:px-8 sm:py-6">
            <h3 className="font-display text-2xl font-extrabold tracking-[-0.025em] text-white">
              {t.form.title}
            </h3>
            <p className="mt-1.5 text-sm text-[var(--text-on-dark-muted)]">
              {t.form.subtitle}
            </p>
          </div>

          <div className="flex min-w-0 flex-col gap-5 p-5 sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="enquiry-name" className="text-sm font-semibold text-[var(--text-primary)]">
                  {t.form.nameLabel} <span className="text-[var(--accent-text)]">*</span>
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
                    errors.name ? 'border-[var(--error-text)]' : 'border-[var(--border-control)]'
                  }`}
                />
                {errors.name ? (
                  <p id="enquiry-name-error" className="text-xs font-medium text-[var(--error-text)]">
                    {errors.name}
                  </p>
                ) : null}
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="enquiry-business"
                  className="text-sm font-semibold text-[var(--text-primary)]"
                >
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
                  className={`${inputBaseClass} border-[var(--border-control)]`}
                />
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="enquiry-phone" className="text-sm font-semibold text-[var(--text-primary)]">
                  {t.form.phoneLabel} <span className="text-[var(--accent-text)]">*</span>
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
                    errors.phone ? 'border-[var(--error-text)]' : 'border-[var(--border-control)]'
                  }`}
                />
                {errors.phone ? (
                  <p id="enquiry-phone-error" className="text-xs font-medium text-[var(--error-text)]">
                    {errors.phone}
                  </p>
                ) : null}
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="enquiry-email" className="text-sm font-semibold text-[var(--text-primary)]">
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
                    errors.email ? 'border-[var(--error-text)]' : 'border-[var(--border-control)]'
                  }`}
                />
                {errors.email ? (
                  <p id="enquiry-email-error" className="text-xs font-medium text-[var(--error-text)]">
                    {errors.email}
                  </p>
                ) : null}
              </div>
            </div>

            <div className="flex min-w-0 flex-col gap-1.5">
              <label htmlFor="enquiry-service" className="text-sm font-semibold text-[var(--text-primary)]">
                {t.form.serviceLabel}
              </label>
              <select
                id="enquiry-service"
                name="service"
                value={values.service}
                onChange={(e) => setValues((prev) => ({ ...prev, service: e.target.value }))}
                className={`${inputBaseClass} truncate border-[var(--border-control)]`}
              >
                {SERVICE_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="enquiry-notes" className="text-sm font-semibold text-[var(--text-primary)]">
                {t.form.notesLabel} <span className="text-[var(--accent-text)]">*</span>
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
                  errors.notes ? 'border-[var(--error-text)]' : 'border-[var(--border-control)]'
                }`}
              />
              {errors.notes ? (
                <p id="enquiry-notes-error" className="text-xs font-medium text-[var(--error-text)]">
                  {errors.notes}
                </p>
              ) : null}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <button
                type="submit"
                className="btn-press inline-flex min-h-12 items-center gap-2 rounded-full bg-[var(--stone-900)] px-6 py-3 text-base font-semibold text-white hover:bg-[var(--stone-800)]"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>{t.form.submitBtn}</span>
              </button>

              <span className="text-xs text-[var(--text-muted)]">
                {t.form.orWhatsapp}
              </span>
            </div>
          </div>
        </form>
      )}
    </div>
  )
}

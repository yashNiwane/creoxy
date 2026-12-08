import { WORK_PROCESS } from '../data/creoxy'

export function ProcessStepsGrid() {
  return (
    <div className="relative mt-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-11 right-16 left-16 hidden h-px bg-[var(--cord-accent)]/35 lg:block"
      />
      <div className="relative grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {WORK_PROCESS.map((item) => (
          <div
            key={item.step}
            className="flex flex-col gap-3.5 rounded-3xl border border-[var(--border-ink)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-card)]"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="charm-badge inline-flex h-11 w-11 items-center justify-center font-mono-num text-sm font-bold text-[var(--cord-accent)]">
                {item.step}
              </span>
              <span
                className="h-1.5 w-1.5 rounded-full bg-[var(--cord-accent)]"
                aria-hidden="true"
              />
            </div>
            <h3 className="font-display text-lg font-extrabold tracking-[-0.015em] text-[var(--text-primary)]">
              {item.title}
            </h3>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              {item.detail}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

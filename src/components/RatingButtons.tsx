import type { Rating, RatingValue } from '../types'

interface RatingButtonsProps {
  rating: Rating | null
  saving: boolean
  onRate: (value: RatingValue) => void
  onToggleCalendar: () => void
  calendarSaving?: boolean
}

const RATINGS: { value: RatingValue; label: string; short: string }[] = [
  { value: 'like',       label: 'Like',       short: 'Like' },
  { value: 'dislike',    label: 'Not for me', short: 'Nope' },
  { value: 'interested', label: 'Interested', short: 'Save' },
  { value: 'attended',   label: 'Attended',   short: 'Went' },
]

const activeClasses: Record<RatingValue, string> = {
  like:       'bg-like text-like-fg border-like',
  dislike:    'bg-dislike text-dislike-fg border-dislike',
  interested: 'bg-interested text-interested-fg border-interested',
  attended:   'bg-attended text-attended-fg border-attended',
}

const hoverClasses: Record<RatingValue, string> = {
  like:       'hover:bg-like-subtle hover:border-like hover:text-like-fg',
  dislike:    'hover:bg-dislike-subtle hover:border-dislike hover:text-dislike-fg',
  interested: 'hover:bg-interested-subtle hover:border-interested hover:text-interested-fg',
  attended:   'hover:bg-attended-subtle hover:border-attended hover:text-attended-fg',
}

export function RatingButtons({
  rating,
  saving,
  onRate,
  onToggleCalendar,
  calendarSaving,
}: RatingButtonsProps) {
  const current = rating?.rating ?? null
  const inCalendar = rating?.added_to_calendar ?? false

  return (
    <div className="flex items-center gap-1.5 flex-wrap">
      {RATINGS.map(({ value, label, short }) => {
        const isActive = current === value

        return (
          <button
            key={value}
            onClick={() => onRate(value)}
            disabled={saving}
            aria-label={label}
            aria-pressed={isActive}
            className={[
              'px-3 py-1 text-xs font-medium rounded-sm border transition-all',
              'disabled:opacity-50 disabled:cursor-not-allowed',
              isActive
                ? activeClasses[value]
                : `border-rule text-ink-secondary bg-transparent ${hoverClasses[value]}`,
            ].join(' ')}
          >
            {short}
          </button>
        )
      })}

      {/* Calendar toggle */}
      <button
        onClick={onToggleCalendar}
        disabled={calendarSaving}
        aria-label={inCalendar ? 'Remove from saved' : 'Save to calendar'}
        aria-pressed={inCalendar}
        title={inCalendar ? 'Remove from saved events' : 'Add to saved events'}
        className={[
          'ml-auto px-2.5 py-1 text-xs font-medium rounded-sm border transition-all',
          'disabled:opacity-50 disabled:cursor-not-allowed',
          inCalendar
            ? 'bg-accent-subtle border-accent text-accent-fg'
            : 'border-rule text-ink-muted hover:border-accent hover:text-accent hover:bg-accent-subtle',
        ].join(' ')}
      >
        {inCalendar ? (
          <span className="flex items-center gap-1">
            <CalendarCheckIcon />
            Saved
          </span>
        ) : (
          <span className="flex items-center gap-1">
            <CalendarIcon />
            Calendar
          </span>
        )}
      </button>
    </div>
  )
}

function CalendarIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <rect x="1" y="2.5" width="10" height="8.5" rx="1" stroke="currentColor" strokeWidth="1.2" />
      <path d="M1 5h10" stroke="currentColor" strokeWidth="1.2" />
      <path d="M4 1.5v2M8 1.5v2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  )
}

function CalendarCheckIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <rect x="1" y="2.5" width="10" height="8.5" rx="1" stroke="currentColor" strokeWidth="1.2" />
      <path d="M1 5h10" stroke="currentColor" strokeWidth="1.2" />
      <path d="M4 1.5v2M8 1.5v2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M3.5 8l1.5 1.5 3.5-3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

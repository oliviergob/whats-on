import { format, parseISO } from 'date-fns'
import type { HistoryEvent, Rating, RatingValue } from '../types'
import { CategoryTag } from './CategoryTag'
import { RatingButtons } from './RatingButtons'

interface EventCardProps {
  event: HistoryEvent & {
    recommendation?: {
      rank: number
      ai_reason: string | null
    }
  }
  onRate: (eventId: string, value: RatingValue) => void
  onToggleCalendar: (eventId: string) => void
  saving?: boolean
  calendarSaving?: boolean
}

export function EventCard({
  event,
  onRate,
  onToggleCalendar,
  saving = false,
  calendarSaving = false,
}: EventCardProps) {
  const dateStart = parseISO(event.date_start)
  const isInPast = dateStart < new Date()
  const rec = event.recommendation

  const priceLabel =
    event.price_min === 0
      ? 'Free'
      : event.price_max && event.price_max !== event.price_min
      ? `£${event.price_min}–${event.price_max}`
      : `£${event.price_min}`

  return (
    <article className="bg-surface border border-rule rounded overflow-hidden">
      {/* Image */}
      {event.image_url && (
        <div className="relative">
          <img
            src={event.image_url}
            alt=""
            className="w-full h-44 object-cover"
            loading="lazy"
          />
          {rec && (
            <span className="absolute top-2.5 left-2.5 bg-nav-bg/80 text-ink-inverse text-2xs font-medium px-2 py-0.5 rounded-sm backdrop-blur-sm">
              #{rec.rank}
            </span>
          )}
        </div>
      )}

      <div className="p-4">
        {/* Meta row: categories + price */}
        <div className="flex items-start justify-between gap-2 mb-2.5">
          <div className="flex flex-wrap gap-1">
            {event.category?.slice(0, 3).map((cat) => (
              <CategoryTag key={cat} label={cat} />
            ))}
          </div>
          <span className="text-xs font-medium text-ink-secondary whitespace-nowrap shrink-0">
            {priceLabel}
          </span>
        </div>

        {/* Title */}
        <h2 className="font-serif text-lg font-medium leading-snug text-ink mb-1">
          {event.url ? (
            <a
              href={event.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent transition-colors"
            >
              {event.title}
            </a>
          ) : (
            event.title
          )}
        </h2>

        {/* Date + venue */}
        <div className="text-sm text-ink-secondary mb-3 space-y-0.5">
          <p>
            <span className={isInPast ? 'text-ink-muted' : ''}>
              {format(dateStart, 'EEE d MMM')}
              {event.date_end && ` – ${format(parseISO(event.date_end), 'd MMM')}`}
            </span>
            {event.venue_name && (
              <span className="text-ink-muted"> · {event.venue_name}</span>
            )}
          </p>
          {event.venue_area && (
            <p className="text-ink-muted text-xs">{event.venue_area}</p>
          )}
        </div>

        {/* AI reason (recommendations only) */}
        {rec?.ai_reason && (
          <blockquote className="border-l-2 border-accent-subtle pl-3 mb-3">
            <p className="text-xs text-ink-secondary italic leading-relaxed">
              {rec.ai_reason}
            </p>
          </blockquote>
        )}

        {/* Rating buttons */}
        <RatingButtons
          rating={event.rating as Rating | null}
          saving={saving}
          calendarSaving={calendarSaving}
          onRate={(value) => onRate(event.id, value)}
          onToggleCalendar={() => onToggleCalendar(event.id)}
        />
      </div>
    </article>
  )
}

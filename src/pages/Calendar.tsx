import { format, parseISO, isPast } from 'date-fns'
import { Layout } from '../components/Layout'
import { EmptyState } from '../components/EmptyState'
import { LoadingSpinner } from '../components/LoadingSpinner'
import { CategoryTag } from '../components/CategoryTag'
import { useCalendarEvents } from '../hooks/useCalendarEvents'
import { useRatings } from '../hooks/useRatings'

export function Calendar() {
  const { events, loading, error, removeLocal } = useCalendarEvents()
  const { removeFromCalendar, saving } = useRatings()

  async function handleRemove(eventId: string) {
    const ok = await removeFromCalendar(eventId)
    if (ok) removeLocal(eventId)
  }

  // Group into upcoming vs past
  const upcoming = events.filter((e) => !isPast(parseISO(e.date_start)))
  const past = events.filter((e) => isPast(parseISO(e.date_start)))

  return (
    <Layout title="Saved">
      <div className="mb-5">
        <h1 className="font-serif text-2xl text-ink">Saved Events</h1>
        <p className="text-sm text-ink-secondary mt-1">
          Events you've saved to your calendar.
        </p>
      </div>

      {loading && <LoadingSpinner />}

      {error && (
        <div className="text-sm text-dislike bg-dislike-subtle border border-dislike/30 rounded p-3">
          {error}
        </div>
      )}

      {!loading && !error && events.length === 0 && (
        <EmptyState
          title="No saved events"
          body="Tap the Calendar button on any event to save it here for easy reference."
        />
      )}

      {!loading && events.length > 0 && (
        <div className="space-y-6">
          {upcoming.length > 0 && (
            <section>
              <h2 className="text-xs font-medium uppercase tracking-widest text-ink-muted mb-3">
                Upcoming — {upcoming.length}
              </h2>
              <EventTable
                events={upcoming}
                onRemove={handleRemove}
                saving={saving}
              />
            </section>
          )}

          {past.length > 0 && (
            <section>
              <h2 className="text-xs font-medium uppercase tracking-widest text-ink-muted mb-3">
                Past — {past.length}
              </h2>
              <EventTable
                events={past}
                onRemove={handleRemove}
                saving={saving}
                muted
              />
            </section>
          )}
        </div>
      )}
    </Layout>
  )
}

// ---------------------------------------------------------------------------
// Table component
// ---------------------------------------------------------------------------

import type { CalendarEvent } from '../types'

interface EventTableProps {
  events: CalendarEvent[]
  onRemove: (id: string) => void
  saving: Record<string, boolean>
  muted?: boolean
}

function EventTable({ events, onRemove, saving, muted = false }: EventTableProps) {
  return (
    <div className="border border-rule rounded overflow-hidden">
      {events.map((event, idx) => {
        const dateStart = parseISO(event.date_start)
        const isSaving = saving[`cal-${event.id}`] ?? false
        const isLast = idx === events.length - 1

        return (
          <div
            key={event.id}
            className={[
              'flex items-start gap-3 p-3.5',
              !isLast ? 'border-b border-rule' : '',
              muted ? 'opacity-60' : '',
            ].join(' ')}
          >
            {/* Date block */}
            <div className="text-center shrink-0 w-10">
              <p className="text-xs font-medium text-ink-secondary uppercase leading-none">
                {format(dateStart, 'MMM')}
              </p>
              <p className="font-serif text-xl text-ink leading-tight">
                {format(dateStart, 'd')}
              </p>
            </div>

            {/* Details */}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-ink leading-snug truncate">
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
              </p>

              <p className="text-xs text-ink-secondary mt-0.5">
                {format(dateStart, 'EEEE, d MMM · h:mm a')}
                {event.venue_name && ` · ${event.venue_name}`}
                {event.venue_area && ` · ${event.venue_area}`}
              </p>

              {event.category && event.category.length > 0 && (
                <div className="flex gap-1 flex-wrap mt-1.5">
                  {event.category.slice(0, 2).map((cat) => (
                    <CategoryTag key={cat} label={cat} />
                  ))}
                </div>
              )}

              {event.rating.notes && (
                <p className="text-xs text-ink-muted italic mt-1.5">
                  "{event.rating.notes}"
                </p>
              )}
            </div>

            {/* Remove button */}
            <button
              onClick={() => onRemove(event.id)}
              disabled={isSaving}
              aria-label="Remove from calendar"
              className="shrink-0 p-1.5 text-ink-muted hover:text-dislike transition-colors disabled:opacity-40 rounded"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path
                  d="M2 7h10M7 2v10"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  transform="rotate(45 7 7)"
                />
              </svg>
            </button>
          </div>
        )
      })}
    </div>
  )
}

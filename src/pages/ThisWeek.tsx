import { format, startOfWeek } from 'date-fns'
import { Layout } from '../components/Layout'
import { EventCard } from '../components/EventCard'
import { EmptyState } from '../components/EmptyState'
import { LoadingSpinner } from '../components/LoadingSpinner'
import { useWeeklyRecommendations } from '../hooks/useWeeklyRecommendations'
import { useRatings } from '../hooks/useRatings'
import type { RatingValue } from '../types'

export function ThisWeek() {
  const { events, loading, error, updateLocalRating } = useWeeklyRecommendations()
  const { rate, toggleCalendar, saving, errors: ratingErrors } = useRatings()

  const weekLabel = format(
    startOfWeek(new Date(), { weekStartsOn: 1 }),
    "'w/c' d MMMM"
  )

  async function handleRate(eventId: string, value: RatingValue) {
    const updated = await rate(eventId, value)
    if (updated) updateLocalRating(eventId, updated)
  }

  async function handleToggleCalendar(eventId: string) {
    const event = events.find((e) => e.id === eventId)
    const current = event?.rating?.added_to_calendar ?? false
    const updated = await toggleCalendar(eventId, current)
    if (updated) updateLocalRating(eventId, updated)
  }

  return (
    <Layout>
      <div className="mb-5">
        <p className="text-xs text-ink-muted uppercase tracking-widest mb-1">{weekLabel}</p>
        <h1 className="font-serif text-2xl text-ink">This Week</h1>
      </div>

      {loading && <LoadingSpinner />}

      {error && (
        <div className="text-sm text-dislike bg-dislike-subtle border border-dislike/30 rounded p-3">
          {error}
        </div>
      )}

      {!loading && !error && events.length === 0 && (
        <EmptyState
          title="No recommendations yet"
          body="The weekly curation runs every Monday. Check back then, or add some events manually to get started."
        />
      )}

      {!loading && events.length > 0 && (
        <div className="space-y-4">
          {events.map((event) => {
            const isSaving = saving[event.id] ?? false
            const calSaving = saving[`cal-${event.id}`] ?? false
            const err = ratingErrors[event.id]

            return (
              <div key={event.id}>
                <EventCard
                  event={event}
                  onRate={handleRate}
                  onToggleCalendar={handleToggleCalendar}
                  saving={isSaving}
                  calendarSaving={calSaving}
                />
                {err && (
                  <p className="text-xs text-dislike mt-1 px-1">{err}</p>
                )}
              </div>
            )
          })}
        </div>
      )}
    </Layout>
  )
}

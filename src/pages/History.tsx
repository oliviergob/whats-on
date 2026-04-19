import { useState } from 'react'
import { Layout } from '../components/Layout'
import { EventCard } from '../components/EventCard'
import { EmptyState } from '../components/EmptyState'
import { LoadingSpinner, LoadingRow } from '../components/LoadingSpinner'
import { useHistory } from '../hooks/useHistory'
import { useRatings } from '../hooks/useRatings'
import type { RatingValue } from '../types'

const RATING_FILTERS = [
  { value: 'all' as const,        label: 'All' },
  { value: 'like' as const,       label: 'Liked' },
  { value: 'interested' as const, label: 'Interested' },
  { value: 'attended' as const,   label: 'Attended' },
  { value: 'dislike' as const,    label: 'Nope' },
]

export function History() {
  const [ratingFilter, setRatingFilter] = useState<RatingValue | 'all'>('all')
  const [search, setSearch] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')

  // Simple debounce without extra deps
  const [searchTimeout, setSearchTimeout] = useState<ReturnType<typeof setTimeout> | null>(null)
  function handleSearchChange(val: string) {
    setSearch(val)
    if (searchTimeout) clearTimeout(searchTimeout)
    setSearchTimeout(setTimeout(() => setDebouncedSearch(val), 300))
  }

  const { events, loading, loadingMore, error, hasMore, loadMore, updateLocalRating } =
    useHistory({ rating: ratingFilter, search: debouncedSearch })

  const { rate, toggleCalendar, saving } = useRatings()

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

  const filterBar = (
    <div className="overflow-x-auto no-scrollbar -mx-4 px-4">
      <div className="flex gap-1.5 w-max pb-1">
        {RATING_FILTERS.map((f) => (
          <button
            key={f.value}
            onClick={() => setRatingFilter(f.value)}
            className={[
              'px-3 py-1 text-xs font-medium rounded-sm border whitespace-nowrap transition-colors',
              ratingFilter === f.value
                ? 'bg-ink text-ink-inverse border-ink'
                : 'border-rule text-ink-secondary hover:border-rule-strong',
            ].join(' ')}
          >
            {f.label}
          </button>
        ))}
      </div>
    </div>
  )

  return (
    <Layout title="History">
      <div className="mb-4">
        <h1 className="font-serif text-2xl text-ink mb-3">History</h1>

        {/* Search */}
        <input
          type="search"
          value={search}
          onChange={(e) => handleSearchChange(e.target.value)}
          placeholder="Search events…"
          className="w-full bg-wash border border-rule rounded px-3 py-2 text-sm text-ink placeholder:text-ink-muted focus:outline-none focus:border-accent mb-3"
        />

        {/* Rating filter chips */}
        {filterBar}
      </div>

      {loading && <LoadingSpinner />}

      {error && (
        <div className="text-sm text-dislike bg-dislike-subtle border border-dislike/30 rounded p-3">
          {error}
        </div>
      )}

      {!loading && !error && events.length === 0 && (
        <EmptyState
          title="Nothing here yet"
          body="Events you've rated will appear here. Start exploring this week's recommendations."
        />
      )}

      {!loading && events.length > 0 && (
        <>
          <div className="space-y-4">
            {events.map((event) => (
              <EventCard
                key={event.id}
                event={event}
                onRate={handleRate}
                onToggleCalendar={handleToggleCalendar}
                saving={saving[event.id] ?? false}
                calendarSaving={saving[`cal-${event.id}`] ?? false}
              />
            ))}
          </div>

          {loadingMore && <LoadingRow />}

          {!loadingMore && hasMore && (
            <div className="flex justify-center pt-6">
              <button
                onClick={loadMore}
                className="px-4 py-2 text-sm font-medium border border-rule rounded text-ink-secondary hover:border-rule-strong transition-colors"
              >
                Load more
              </button>
            </div>
          )}
        </>
      )}
    </Layout>
  )
}

import { useEffect, useState } from 'react'
import { startOfWeek, format } from 'date-fns'
import { supabase } from '../lib/supabase'
import type { RecommendedEvent } from '../types'

const EVENT_FIELDS = `
  id, title, description, category,
  venue_name, venue_area,
  date_start, date_end,
  price_min, price_max,
  url, image_url,
  external_id, source, created_at, raw_data
`

function currentWeekStart() {
  return format(startOfWeek(new Date(), { weekStartsOn: 1 }), 'yyyy-MM-dd')
}

export function useWeeklyRecommendations() {
  const [events, setEvents] = useState<RecommendedEvent[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    load()
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  async function load() {
    setLoading(true)
    setError(null)

    const { data, error: err } = await supabase
      .from('weekly_recommendations')
      .select(`
        rank,
        ai_reason,
        week_start,
        events (
          ${EVENT_FIELDS},
          ratings (
            id, rating, added_to_calendar, notes, rated_at, user_id, event_id
          )
        )
      `)
      .eq('week_start', currentWeekStart())
      .order('rank')

    if (err) {
      setError(err.message)
      setLoading(false)
      return
    }

    // Flatten: weekly_recommendations → events (with embedded ratings)
    const shaped: RecommendedEvent[] = (data ?? []).map((row) => {
      const event = row.events as unknown as RecommendedEvent & {
        ratings: RecommendedEvent['rating'][]
      }
      return {
        ...event,
        recommendation: {
          rank: row.rank,
          ai_reason: row.ai_reason,
          week_start: row.week_start,
        },
        // RLS on ratings ensures only the current user's row comes back
        rating: event.ratings?.[0] ?? null,
      }
    })

    setEvents(shaped)
    setLoading(false)
  }

  function updateLocalRating(eventId: string, rating: RecommendedEvent['rating']) {
    setEvents((prev) =>
      prev.map((e) => (e.id === eventId ? { ...e, rating } : e))
    )
  }

  return { events, loading, error, refresh: load, updateLocalRating }
}

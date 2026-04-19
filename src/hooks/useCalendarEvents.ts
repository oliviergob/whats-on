import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import type { CalendarEvent } from '../types'

export function useCalendarEvents() {
  const [events, setEvents] = useState<CalendarEvent[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  async function load() {
    setLoading(true)
    setError(null)

    const { data, error: err } = await supabase
      .from('ratings')
      .select(`
        id, rating, added_to_calendar, notes, rated_at, user_id, event_id,
        events (
          id, title, description, category,
          venue_name, venue_area,
          date_start, date_end,
          price_min, price_max,
          url, image_url,
          external_id, source, created_at, raw_data
        )
      `)
      .eq('added_to_calendar', true)
      .order('events(date_start)', { ascending: true })

    if (err) {
      setError(err.message)
    } else {
      const shaped: CalendarEvent[] = (data ?? []).map((row) => ({
        ...(row.events as unknown as CalendarEvent),
        rating: {
          id: row.id,
          rating: row.rating,
          added_to_calendar: row.added_to_calendar,
          notes: row.notes,
          rated_at: row.rated_at,
          user_id: row.user_id,
          event_id: row.event_id,
        },
      }))
      setEvents(shaped)
    }

    setLoading(false)
  }

  useEffect(() => {
    load()
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  function removeLocal(eventId: string) {
    setEvents((prev) => prev.filter((e) => e.id !== eventId))
  }

  return { events, loading, error, refresh: load, removeLocal }
}

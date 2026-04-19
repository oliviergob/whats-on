import { useCallback, useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import type { HistoryEvent, RatingValue } from '../types'

const PAGE_SIZE = 20

export interface HistoryFilters {
  rating?: RatingValue | 'all'
  category?: string
  search?: string
}

export function useHistory(filters: HistoryFilters = {}) {
  const [events, setEvents] = useState<HistoryEvent[]>([])
  const [loading, setLoading] = useState(true)
  const [loadingMore, setLoadingMore] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [hasMore, setHasMore] = useState(false)
  const [page, setPage] = useState(0)

  const load = useCallback(async (pageIndex: number, append = false) => {
    if (pageIndex === 0) setLoading(true)
    else setLoadingMore(true)
    setError(null)

    /*
     * Query events with !inner join on ratings so we only return events
     * the user has actually rated.  Filtering by rating value then works
     * correctly because PostgREST excludes parent rows with no matching
     * joined rows when the join is declared as inner.
     */
    let query = supabase
      .from('events')
      .select(`
        id, title, description, category,
        venue_name, venue_area,
        date_start, date_end,
        price_min, price_max,
        url, image_url,
        external_id, source, created_at, raw_data,
        ratings!inner (
          id, rating, added_to_calendar, notes, rated_at, user_id, event_id
        )
      `)
      .order('date_start', { ascending: false })
      .range(pageIndex * PAGE_SIZE, (pageIndex + 1) * PAGE_SIZE - 1)

    // Rating filter: PostgREST will exclude events where the inner-joined
    // ratings row doesn't match, so this correctly scopes the event list.
    if (filters.rating && filters.rating !== 'all') {
      query = query.eq('ratings.rating', filters.rating)
    }

    if (filters.search) {
      query = query.ilike('title', `%${filters.search}%`)
    }

    const { data, error: err } = await query

    if (err) {
      setError(err.message)
    } else {
      const shaped: HistoryEvent[] = (data ?? []).map((row) => ({
        ...row,
        // !inner guarantees at least one ratings row; RLS ensures it's ours
        rating: (row.ratings as HistoryEvent['rating'][])?.[0] ?? null,
      }))

      setHasMore(shaped.length === PAGE_SIZE)
      setEvents((prev) => (append ? [...prev, ...shaped] : shaped))
    }

    setLoading(false)
    setLoadingMore(false)
  }, [filters.rating, filters.search]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    setPage(0)
    load(0, false)
  }, [load])

  function loadMore() {
    const next = page + 1
    setPage(next)
    load(next, true)
  }

  function updateLocalRating(eventId: string, rating: HistoryEvent['rating']) {
    setEvents((prev) =>
      prev.map((e) => (e.id === eventId ? { ...e, rating } : e))
    )
  }

  return { events, loading, loadingMore, error, hasMore, loadMore, updateLocalRating }
}

// Database row types — mirror the Supabase schema exactly

export type RatingValue = 'like' | 'dislike' | 'interested' | 'attended'

export interface Event {
  id: string
  external_id: string
  source: string
  title: string
  description: string | null
  category: string[] | null
  venue_name: string | null
  venue_area: string | null
  date_start: string // ISO 8601
  date_end: string | null
  price_min: number
  price_max: number | null
  url: string | null
  image_url: string | null
  raw_data: Record<string, unknown> | null
  created_at: string
}

export interface WeeklyRecommendation {
  id: string
  week_start: string // 'YYYY-MM-DD'
  event_id: string
  rank: number
  ai_reason: string | null
  created_at: string
}

export interface Rating {
  id: string
  event_id: string
  user_id: string
  rating: RatingValue
  added_to_calendar: boolean
  notes: string | null
  rated_at: string
}

export interface TasteProfile {
  id: string
  user_id: string
  summary: string | null
  liked_categories: string[] | null
  disliked_categories: string[] | null
  preferred_areas: string[] | null
  price_ceiling: number | null
  preferred_days: string[] | null
  updated_at: string
}

// Joined types used by the frontend

export interface RecommendedEvent extends Event {
  recommendation: {
    rank: number
    ai_reason: string | null
    week_start: string
  }
  rating: Rating | null
}

export interface HistoryEvent extends Event {
  rating: Rating | null
}

export interface CalendarEvent extends Event {
  rating: Rating
}

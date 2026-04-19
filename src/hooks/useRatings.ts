import { useState } from 'react'
import { fetchAuthSession, fetchUserAttributes } from 'aws-amplify/auth'
import { supabase } from '../lib/supabase'
import type { Rating, RatingValue } from '../types'

async function getUserId(): Promise<string> {
  const attrs = await fetchUserAttributes()
  if (attrs.sub) return attrs.sub
  const session = await fetchAuthSession()
  const sub = session.tokens?.accessToken?.payload?.sub
  if (typeof sub === 'string') return sub
  throw new Error('Cannot determine user ID from Cognito session')
}

export function useRatings() {
  const [saving, setSaving] = useState<Record<string, boolean>>({})
  const [errors, setErrors] = useState<Record<string, string>>({})

  async function rate(
    eventId: string,
    value: RatingValue,
    opts?: { notes?: string }
  ): Promise<Rating | null> {
    setSaving((s) => ({ ...s, [eventId]: true }))
    setErrors((e) => { const n = { ...e }; delete n[eventId]; return n })

    try {
      const userId = await getUserId()

      const { data, error } = await supabase
        .from('ratings')
        .upsert(
          {
            event_id: eventId,
            user_id: userId,
            rating: value,
            notes: opts?.notes ?? null,
            rated_at: new Date().toISOString(),
          },
          { onConflict: 'event_id,user_id' }
        )
        .select()
        .single()

      if (error) throw error
      return data as Rating
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to save rating'
      setErrors((e) => ({ ...e, [eventId]: msg }))
      return null
    } finally {
      setSaving((s) => ({ ...s, [eventId]: false }))
    }
  }

  async function toggleCalendar(
    eventId: string,
    currentValue: boolean
  ): Promise<Rating | null> {
    setSaving((s) => ({ ...s, [`cal-${eventId}`]: true }))

    try {
      const userId = await getUserId()
      const next = !currentValue

      // Try to update an existing rating row first (preserves the rating value)
      const { data: updated, error: updateErr } = await supabase
        .from('ratings')
        .update({ added_to_calendar: next })
        .eq('event_id', eventId)
        .eq('user_id', userId)
        .select()
        .maybeSingle()

      if (updateErr) throw updateErr

      if (updated) return updated as Rating

      // No existing rating — create one with 'interested' as the default
      const { data: inserted, error: insertErr } = await supabase
        .from('ratings')
        .insert({
          event_id: eventId,
          user_id: userId,
          rating: 'interested',
          added_to_calendar: next,
          rated_at: new Date().toISOString(),
        })
        .select()
        .single()

      if (insertErr) throw insertErr
      return inserted as Rating
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to update calendar'
      setErrors((e) => ({ ...e, [`cal-${eventId}`]: msg }))
      return null
    } finally {
      setSaving((s) => ({ ...s, [`cal-${eventId}`]: false }))
    }
  }

  async function removeFromCalendar(eventId: string): Promise<boolean> {
    setSaving((s) => ({ ...s, [`cal-${eventId}`]: true }))

    try {
      const userId = await getUserId()

      const { error } = await supabase
        .from('ratings')
        .update({ added_to_calendar: false })
        .eq('event_id', eventId)
        .eq('user_id', userId)

      if (error) throw error
      return true
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to remove from calendar'
      setErrors((e) => ({ ...e, [`cal-${eventId}`]: msg }))
      return false
    } finally {
      setSaving((s) => ({ ...s, [`cal-${eventId}`]: false }))
    }
  }

  return { rate, toggleCalendar, removeFromCalendar, saving, errors }
}

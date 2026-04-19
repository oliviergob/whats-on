import { useEffect, useState } from 'react'
import { fetchUserAttributes } from 'aws-amplify/auth'
import { supabase } from '../lib/supabase'
import type { TasteProfile } from '../types'

export function useProfile() {
  const [profile, setProfile] = useState<TasteProfile | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function load() {
      setLoading(true)
      setError(null)

      try {
        const attrs = await fetchUserAttributes()
        const userId = attrs.sub
        if (!userId) throw new Error('No user ID')

        const { data, error: err } = await supabase
          .from('taste_profile')
          .select('*')
          .eq('user_id', userId)
          .maybeSingle()

        if (err) throw err
        setProfile(data as TasteProfile | null)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load profile')
      } finally {
        setLoading(false)
      }
    }

    load()
  }, [])

  return { profile, loading, error }
}

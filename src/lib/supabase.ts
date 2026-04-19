import { createClient } from '@supabase/supabase-js'
import { fetchAuthSession } from 'aws-amplify/auth'

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL as string
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string

if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
  console.warn(
    '[supabase] VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY is not set. ' +
    'Copy .env.example to .env and fill in your Supabase project values.'
  )
}

/**
 * Supabase client configured to send the Cognito access token on every request.
 * Supabase validates this JWT against the Cognito JWKS endpoint,
 * enabling RLS policies to use `auth.jwt() ->> 'sub'` as the user identifier.
 *
 * See: Authentication → JWT Settings in your Supabase dashboard.
 */
export const supabase = createClient(SUPABASE_URL ?? '', SUPABASE_ANON_KEY ?? '', {
  global: {
    fetch: async (url, options = {}) => {
      try {
        const session = await fetchAuthSession()
        const token = session.tokens?.accessToken?.toString()
        return fetch(url, {
          ...options,
          headers: {
            ...(options.headers as Record<string, string>),
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
          },
        })
      } catch {
        // Not authenticated — call without auth header (will fail RLS, which is correct)
        return fetch(url, options)
      }
    },
  },
})

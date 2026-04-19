import { Layout } from '../components/Layout'
import { EmptyState } from '../components/EmptyState'
import { LoadingSpinner } from '../components/LoadingSpinner'
import { useProfile } from '../hooks/useProfile'

export function Profile() {
  const { profile, loading, error } = useProfile()

  return (
    <Layout title="Profile">
      <div className="mb-5">
        <h1 className="font-serif text-2xl text-ink">Taste Profile</h1>
        <p className="text-sm text-ink-secondary mt-1">
          Built from your ratings — updated each Monday.
        </p>
      </div>

      {loading && <LoadingSpinner />}

      {error && (
        <div className="text-sm text-dislike bg-dislike-subtle border border-dislike/30 rounded p-3">
          {error}
        </div>
      )}

      {!loading && !error && !profile && (
        <EmptyState
          title="Profile not yet built"
          body="Start rating events in This Week or History. Your taste profile is synthesised each Monday from your feedback."
        />
      )}

      {!loading && profile && (
        <div className="space-y-5">
          {/* Summary */}
          {profile.summary && (
            <section className="bg-surface border border-rule rounded p-4">
              <h2 className="text-xs font-medium uppercase tracking-widest text-ink-muted mb-2.5">
                Summary
              </h2>
              <p className="text-sm text-ink leading-relaxed font-serif italic">
                "{profile.summary}"
              </p>
            </section>
          )}

          {/* Grid of signals */}
          <div className="grid grid-cols-2 gap-3">
            <SignalCard
              label="Liked categories"
              items={profile.liked_categories}
              color="like"
            />
            <SignalCard
              label="Not so much"
              items={profile.disliked_categories}
              color="dislike"
            />
            <SignalCard
              label="Preferred areas"
              items={profile.preferred_areas}
              color="interested"
            />
            <SignalCard
              label="Best days"
              items={profile.preferred_days}
              color="attended"
            />
          </div>

          {/* Price ceiling */}
          {profile.price_ceiling !== null && (
            <section className="bg-surface border border-rule rounded p-4 flex items-center justify-between">
              <div>
                <p className="text-xs font-medium uppercase tracking-widest text-ink-muted mb-0.5">
                  Price comfort
                </p>
                <p className="text-sm text-ink">
                  Up to £{profile.price_ceiling} per event
                </p>
              </div>
              <span className="font-serif text-3xl text-ink-muted font-medium">
                £{profile.price_ceiling}
              </span>
            </section>
          )}

          {/* Updated at */}
          {profile.updated_at && (
            <p className="text-2xs text-ink-muted text-center">
              Last updated{' '}
              {new Date(profile.updated_at).toLocaleDateString('en-GB', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
              })}
            </p>
          )}
        </div>
      )}
    </Layout>
  )
}

// ---------------------------------------------------------------------------

type SignalColor = 'like' | 'dislike' | 'interested' | 'attended'

const subtleClasses: Record<SignalColor, string> = {
  like:       'bg-like-subtle',
  dislike:    'bg-dislike-subtle',
  interested: 'bg-interested-subtle',
  attended:   'bg-attended-subtle',
}

const tagClasses: Record<SignalColor, string> = {
  like:       'bg-like/20 text-like-fg',
  dislike:    'bg-dislike/20 text-dislike-fg',
  interested: 'bg-interested/20 text-interested-fg',
  attended:   'bg-attended/20 text-attended-fg',
}

interface SignalCardProps {
  label: string
  items: string[] | null
  color: SignalColor
}

function SignalCard({ label, items, color }: SignalCardProps) {
  return (
    <section
      className={`${subtleClasses[color]} border border-rule rounded p-3`}
    >
      <p className="text-2xs font-medium uppercase tracking-widest text-ink-muted mb-2">
        {label}
      </p>
      {!items || items.length === 0 ? (
        <p className="text-xs text-ink-muted">–</p>
      ) : (
        <div className="flex flex-wrap gap-1">
          {items.map((item) => (
            <span
              key={item}
              className={`text-xs px-2 py-0.5 rounded-sm font-medium ${tagClasses[color]}`}
            >
              {item}
            </span>
          ))}
        </div>
      )}
    </section>
  )
}

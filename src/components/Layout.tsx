import type { ReactNode } from 'react'
import { useSignOut } from '../hooks/useSignOut'
import { Nav } from './Nav'

interface LayoutProps {
  children: ReactNode
  title?: string
  /** Extra content rendered in the header bar (e.g. filter controls) */
  headerRight?: ReactNode
}

export function Layout({ children, title, headerRight }: LayoutProps) {
  const signOut = useSignOut()

  return (
    <div className="flex flex-col min-h-dvh bg-canvas">
      {/* Top bar */}
      <header className="sticky top-0 z-30 bg-canvas border-b border-rule">
        <div className="max-w-2xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="font-serif text-lg font-medium tracking-tight text-ink">
              What's On
            </span>
            {title && (
              <>
                <span className="text-rule-strong" aria-hidden="true">/</span>
                <span className="text-sm text-ink-secondary font-medium">{title}</span>
              </>
            )}
          </div>

          <div className="flex items-center gap-2">
            {headerRight}
            <button
              onClick={signOut}
              className="text-xs text-ink-muted hover:text-ink-secondary transition-colors px-2 py-1 rounded"
              title="Sign out"
            >
              Sign out
            </button>
          </div>
        </div>
      </header>

      {/* Main content — bottom padding clears the fixed nav bar */}
      <main className="flex-1 max-w-2xl mx-auto w-full px-4 pb-20 pt-4">
        {children}
      </main>

      <Nav />
    </div>
  )
}

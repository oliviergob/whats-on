import { NavLink } from 'react-router-dom'

const tabs = [
  {
    to: '/',
    label: 'This Week',
    icon: (active: boolean) => (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <rect
          x="3" y="4" width="14" height="13" rx="1.5"
          stroke="currentColor" strokeWidth={active ? 1.8 : 1.5}
        />
        <path d="M3 8h14" stroke="currentColor" strokeWidth={active ? 1.8 : 1.5} />
        <path d="M7 2v3M13 2v3" stroke="currentColor" strokeWidth={active ? 1.8 : 1.5} strokeLinecap="round" />
        <circle cx="10" cy="13" r="1.5" fill="currentColor" opacity={active ? 1 : 0} />
      </svg>
    ),
  },
  {
    to: '/history',
    label: 'History',
    icon: (active: boolean) => (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path
          d="M10 17A7 7 0 1 0 3 10h2"
          stroke="currentColor" strokeWidth={active ? 1.8 : 1.5} strokeLinecap="round"
        />
        <path
          d="M3 7l2 3H3"
          stroke="currentColor" strokeWidth={active ? 1.8 : 1.5} strokeLinecap="round" strokeLinejoin="round"
        />
        <path
          d="M10 7v4l2.5 2"
          stroke="currentColor" strokeWidth={active ? 1.8 : 1.5} strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    to: '/calendar',
    label: 'Saved',
    icon: (active: boolean) => (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path
          d="M10 3l2 4 4.5.65-3.25 3.17.77 4.48L10 13.1l-4.02 2.2.77-4.48L3.5 7.65 8 7z"
          stroke="currentColor" strokeWidth={active ? 1.8 : 1.5}
          strokeLinejoin="round"
          fill={active ? 'currentColor' : 'none'}
          fillOpacity={active ? 0.15 : 0}
        />
      </svg>
    ),
  },
  {
    to: '/profile',
    label: 'Profile',
    icon: (active: boolean) => (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <circle cx="10" cy="7" r="3" stroke="currentColor" strokeWidth={active ? 1.8 : 1.5} />
        <path
          d="M3.5 17c0-3.038 2.91-5.5 6.5-5.5s6.5 2.462 6.5 5.5"
          stroke="currentColor" strokeWidth={active ? 1.8 : 1.5} strokeLinecap="round"
        />
      </svg>
    ),
  },
]

export function Nav() {
  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-40 bg-nav-bg border-t border-white/5"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <ul className="flex h-14" role="list">
        {tabs.map((tab) => (
          <li key={tab.to} className="flex-1">
            <NavLink
              to={tab.to}
              end={tab.to === '/'}
              className={({ isActive }) =>
                [
                  'flex flex-col items-center justify-center gap-0.5 h-full w-full text-2xs font-medium tracking-wide transition-colors',
                  isActive
                    ? 'text-nav-text-active'
                    : 'text-nav-text hover:text-nav-text-active/70',
                ].join(' ')
              }
            >
              {({ isActive }) => (
                <>
                  {tab.icon(isActive)}
                  <span>{tab.label}</span>
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}

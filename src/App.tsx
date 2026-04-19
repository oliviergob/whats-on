import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Authenticator, ThemeProvider, createTheme } from '@aws-amplify/ui-react'
import { ThisWeek } from './pages/ThisWeek'
import { History } from './pages/History'
import { Calendar } from './pages/Calendar'
import { Profile } from './pages/Profile'
import { colors } from './theme/tokens'

const amplifyTheme = createTheme({
  name: 'whats-on',
  tokens: {
    colors: {
      brand: {
        primary: {
          10:  { value: colors.accentSubtle },
          20:  { value: '#e1b7c7' },
          40:  { value: '#d293ab' },
          60:  { value: '#c36f8f' },
          80:  { value: colors.accent },
          90:  { value: colors.accentHover },
          100: { value: colors.accentForeground },
        },
      },
      background: {
        primary:   { value: colors.surface },
        secondary: { value: colors.canvas },
      },
      border: {
        primary:   { value: colors.rule },
        secondary: { value: colors.ruleStrong },
      },
    },
    fonts: {
      default: {
        variable: { value: "'Inter', system-ui, sans-serif" },
        static:   { value: "'Inter', system-ui, sans-serif" },
      },
    },
    radii: {
      small:  { value: '3px' },
      medium: { value: '4px' },
      large:  { value: '6px' },
    },
    components: {
      authenticator: {
        router: {
          boxShadow: { value: 'none' },
          borderWidth: { value: '1px' },
        },
      },
    },
  },
})

export function App() {
  return (
    <ThemeProvider theme={amplifyTheme}>
      <Authenticator
        loginMechanisms={['email']}
        components={{
          Header() {
            return (
              <div className="text-center pt-8 pb-2">
                <p className="font-serif text-2xl text-ink tracking-tight">What's On</p>
                <p className="text-xs text-ink-muted mt-1">Your London events curator</p>
              </div>
            )
          },
        }}
      >
        {() => (
          <BrowserRouter>
            <Routes>
              <Route path="/"         element={<ThisWeek />} />
              <Route path="/history"  element={<History />} />
              <Route path="/calendar" element={<Calendar />} />
              <Route path="/profile"  element={<Profile />} />
              <Route path="*"         element={<Navigate to="/" replace />} />
            </Routes>
          </BrowserRouter>
        )}
      </Authenticator>
    </ThemeProvider>
  )
}

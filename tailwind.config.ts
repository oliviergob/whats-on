import type { Config } from 'tailwindcss'
import plugin from 'tailwindcss/plugin'
import { colors } from './src/theme/tokens'

/** camelCase → kebab-case  e.g. "accentForeground" → "accent-foreground" */
function toKebab(s: string) {
  return s.replace(/([A-Z])/g, (m) => `-${m.toLowerCase()}`)
}

/**
 * Tailwind consumes semantic tokens from src/theme/tokens.ts.
 * To retheme: edit tokens.ts — the Tailwind class names AND CSS custom
 * properties both update automatically; no other file needs touching.
 */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Backgrounds
        canvas:   colors.canvas,
        surface:  colors.surface,
        'surface-hover': colors.surfaceHover,
        wash:     colors.wash,

        // Text
        ink:           colors.ink,
        'ink-secondary': colors.inkSecondary,
        'ink-muted':   colors.inkMuted,
        'ink-inverse': colors.inkInverse,

        // Borders
        rule:          colors.rule,
        'rule-strong': colors.ruleStrong,

        // Accent
        accent: {
          DEFAULT:    colors.accent,
          hover:      colors.accentHover,
          subtle:     colors.accentSubtle,
          fg:         colors.accentForeground,
        },

        // Ratings
        like: {
          DEFAULT: colors.like,
          hover:   colors.likeHover,
          subtle:  colors.likeSubtle,
          fg:      colors.likeForeground,
        },
        dislike: {
          DEFAULT: colors.dislike,
          hover:   colors.dislikeHover,
          subtle:  colors.dislikeSubtle,
          fg:      colors.dislikeForeground,
        },
        interested: {
          DEFAULT: colors.interested,
          hover:   colors.interestedHover,
          subtle:  colors.interestedSubtle,
          fg:      colors.interestedForeground,
        },
        attended: {
          DEFAULT: colors.attended,
          hover:   colors.attendedHover,
          subtle:  colors.attendedSubtle,
          fg:      colors.attendedForeground,
        },

        // Tags
        tag:      colors.tag,
        'tag-text': colors.tagText,

        // Nav
        nav: {
          bg:          colors.navBg,
          text:        colors.navText,
          'text-active': colors.navTextActive,
          dot:         colors.navDot,
        },
      },

      fontFamily: {
        serif: ['Lora', 'Georgia', 'serif'],
        sans:  ['Inter', 'system-ui', 'sans-serif'],
      },

      fontSize: {
        '2xs': ['0.625rem', { lineHeight: '0.875rem' }],
      },

      borderRadius: {
        sm: '3px',
        DEFAULT: '4px',
        md: '6px',
        lg: '8px',
      },
    },
  },
  plugins: [
    /**
     * Emit every semantic color token as a CSS custom property on :root.
     * e.g.  accentForeground → --color-accent-foreground: #481e2e
     * This keeps index.css and any non-Tailwind CSS in sync automatically
     * whenever tokens.ts changes.
     */
    plugin(({ addBase }) => {
      const vars: Record<string, string> = {}
      for (const [key, value] of Object.entries(colors)) {
        vars[`--color-${toKebab(key)}`] = value
      }
      addBase({ ':root': vars })
    }),
  ],
} satisfies Config

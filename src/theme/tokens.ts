/**
 * DESIGN TOKENS — single source of truth for the entire colour system.
 *
 * To retheme the whole app, only edit this file.
 *   - `palette` holds the raw colour scales from the design palette.
 *     Do not reference palette values directly in components.
 *   - `colors` maps semantic roles to palette values.
 *     These are consumed by tailwind.config.ts and src/index.css.
 *
 * Swap the entire look: change which palette shade each `colors` key points to.
 */

// ---------------------------------------------------------------------------
// Raw palette — don't reference outside this file
// ---------------------------------------------------------------------------

const palette = {
  silver: {
    50:  '#f4f0f0',
    100: '#e9e2e2',
    200: '#d3c5c5',
    300: '#bda8a8',
    400: '#a78b8b',
    500: '#916e6e',
    600: '#745858',
    700: '#574242',
    800: '#3a2c2c',
    900: '#1d1616',
    950: '#140f0f',
  },
  bone: {
    50:  '#f8f4ed',
    100: '#f0e9db',
    200: '#e1d2b7',
    300: '#d3bc92',
    400: '#c4a66e',
    500: '#b5904a',
    600: '#91733b',
    700: '#6d562c',
    800: '#48391e',
    900: '#241d0f',
    950: '#19140a',
  },
  almondSilk: {
    50:  '#f6f0ef',
    100: '#ede1de',
    200: '#dbc3bd',
    300: '#c9a59c',
    400: '#b7877b',
    500: '#a4695b',
    600: '#845448',
    700: '#633f36',
    800: '#422a24',
    900: '#211512',
    950: '#170f0d',
  },
  smokyRose: {
    50:  '#f5efef',
    100: '#ecdfe0',
    200: '#d8c0c1',
    300: '#c5a0a1',
    400: '#b18182',
    500: '#9e6163',
    600: '#7e4e4f',
    700: '#5f3a3b',
    800: '#3f2728',
    900: '#201314',
    950: '#160e0e',
  },
  winePlum: {
    50:  '#f7edf1',
    100: '#f0dbe3',
    200: '#e1b7c7',
    300: '#d293ab',
    400: '#c36f8f',
    500: '#b44b73',
    600: '#903c5c',
    700: '#6c2d45',
    800: '#481e2e',
    900: '#240f17',
    950: '#190b10',
  },
} as const

// ---------------------------------------------------------------------------
// Semantic tokens — retheme the whole site by editing values here
// ---------------------------------------------------------------------------

export const colors = {
  // ── Backgrounds ──────────────────────────────────────────────────────────
  canvas:           palette.silver[50],    // page background
  surface:          palette.bone[50],      // cards, panels
  surfaceHover:     palette.bone[100],     // card hover state
  wash:             palette.silver[100],   // muted sections, input backgrounds

  // ── Text ─────────────────────────────────────────────────────────────────
  ink:              palette.silver[950],   // primary body text
  inkSecondary:     palette.silver[600],   // secondary / meta text
  inkMuted:         palette.silver[400],   // placeholders, disabled
  inkInverse:       palette.silver[50],    // text on dark backgrounds

  // ── Borders & dividers ───────────────────────────────────────────────────
  rule:             palette.silver[200],   // default borders
  ruleStrong:       palette.silver[300],   // stronger borders, separators

  // ── Primary accent ───────────────────────────────────────────────────────
  accent:           palette.winePlum[500], // CTAs, active nav, links
  accentHover:      palette.winePlum[600], // accent on hover/press
  accentSubtle:     palette.winePlum[100], // tinted background for accent areas
  accentForeground: palette.winePlum[800], // text inside accent-tinted areas

  // ── Rating: Like (warm golden) ───────────────────────────────────────────
  like:             palette.bone[500],
  likeHover:        palette.bone[600],
  likeSubtle:       palette.bone[100],
  likeForeground:   palette.bone[800],

  // ── Rating: Dislike (muted rose) ─────────────────────────────────────────
  dislike:          palette.smokyRose[500],
  dislikeHover:     palette.smokyRose[600],
  dislikeSubtle:    palette.smokyRose[100],
  dislikeForeground: palette.smokyRose[800],

  // ── Rating: Interested (terracotta) ──────────────────────────────────────
  interested:       palette.almondSilk[500],
  interestedHover:  palette.almondSilk[600],
  interestedSubtle: palette.almondSilk[100],
  interestedForeground: palette.almondSilk[800],

  // ── Rating: Attended (plum) ───────────────────────────────────────────────
  attended:         palette.winePlum[400],
  attendedHover:    palette.winePlum[500],
  attendedSubtle:   palette.winePlum[50],
  attendedForeground: palette.winePlum[800],

  // ── Metadata tags ────────────────────────────────────────────────────────
  tag:              palette.silver[100],
  tagText:          palette.silver[700],

  // ── Bottom navigation bar ─────────────────────────────────────────────────
  navBg:            palette.silver[950],
  navText:          palette.silver[500],
  navTextActive:    palette.silver[50],
  navDot:           palette.winePlum[400],
} as const

export type ColorToken = keyof typeof colors

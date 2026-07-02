/**
 * Centralized design tokens.
 * CSS custom properties in index.css mirror these values.
 */

export const colors = {
  light: {
    background: '#ffffff',
    backgroundSubtle: '#fafafa',
    backgroundMuted: '#f5f5f5',
    foreground: '#0a0a0a',
    foregroundSecondary: '#404040',
    muted: '#737373',
    mutedForeground: '#a3a3a3',
    border: '#e5e5e5',
    borderSubtle: 'rgba(0, 0, 0, 0.06)',
    accent: '#4f6bf6',
    accentMuted: 'rgba(79, 107, 246, 0.1)',
    accentHover: '#3d58e0',
    glass: 'rgba(255, 255, 255, 0.72)',
    glassBorder: 'rgba(255, 255, 255, 0.6)',
  },
  dark: {
    background: '#09090b',
    backgroundSubtle: '#0f0f11',
    backgroundMuted: '#18181b',
    foreground: '#fafafa',
    foregroundSecondary: '#d4d4d4',
    muted: '#a1a1aa',
    mutedForeground: '#71717a',
    border: '#27272a',
    borderSubtle: 'rgba(255, 255, 255, 0.08)',
    accent: '#6b8aff',
    accentMuted: 'rgba(107, 138, 255, 0.12)',
    accentHover: '#8ba3ff',
    glass: 'rgba(24, 24, 27, 0.72)',
    glassBorder: 'rgba(255, 255, 255, 0.08)',
  },
} as const

export const spacing = {
  0: '0',
  1: '0.25rem',
  2: '0.5rem',
  3: '0.75rem',
  4: '1rem',
  5: '1.25rem',
  6: '1.5rem',
  8: '2rem',
  10: '2.5rem',
  12: '3rem',
  16: '4rem',
  20: '5rem',
  24: '6rem',
  32: '8rem',
} as const

export const typography = {
  fontFamily: {
    sans: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
    display:
      "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
  },
  fontSize: {
    label: '0.6875rem',
    body: '1rem',
    bodyLarge: '1.125rem',
    subtitle: '1.25rem',
    sectionTitle: '2.25rem',
    hero: '4.5rem',
  },
  lineHeight: {
    tight: '1.1',
    snug: '1.25',
    normal: '1.5',
    relaxed: '1.625',
  },
  letterSpacing: {
    tight: '-0.03em',
    normal: '-0.01em',
    wide: '0.08em',
  },
} as const

export const shadows = {
  sm: '0 1px 2px rgba(0, 0, 0, 0.04)',
  md: '0 4px 16px rgba(0, 0, 0, 0.06)',
  lg: '0 8px 32px rgba(0, 0, 0, 0.08)',
  xl: '0 16px 48px rgba(0, 0, 0, 0.1)',
  glass: '0 4px 24px rgba(0, 0, 0, 0.04), 0 1px 2px rgba(0, 0, 0, 0.02)',
  glow: '0 0 80px rgba(79, 107, 246, 0.08)',
} as const

export const radii = {
  sm: '0.375rem',
  md: '0.5rem',
  lg: '0.75rem',
  xl: '1rem',
  '2xl': '1.25rem',
  full: '9999px',
} as const

export const transitions = {
  fast: '150ms cubic-bezier(0.25, 0.1, 0.25, 1)',
  base: '250ms cubic-bezier(0.25, 0.1, 0.25, 1)',
  slow: '400ms cubic-bezier(0.25, 0.1, 0.25, 1)',
} as const

export type ThemeMode = 'light' | 'dark'

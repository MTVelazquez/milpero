export const DARK = {
  bg: '#131F24',
  card: '#1B2B36',
  border: '#233845',
  nav: '#0D1A1F',
  text: '#FFFFFF',
  textSecondary: '#8BA4B2',
  textMuted: '#4A5C64',
  pill: 'rgba(255,255,255,0.06)',
} as const;

export const LIGHT = {
  bg: '#F0F3F5',
  card: '#FFFFFF',
  border: '#E2E8F0',
  nav: '#FFFFFF',
  text: '#1A202C',
  textSecondary: '#64748B',
  textMuted: '#94A3B8',
  pill: 'rgba(0,0,0,0.05)',
} as const;

export type ThemeColors = typeof DARK;

export function getTheme(mode: 'dark' | 'light'): ThemeColors {
  return mode === 'dark' ? DARK : LIGHT;
}

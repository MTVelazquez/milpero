// ──────────────────────────────────────────────────────────────
// SmartGrow Design Tokens — Single Source of Truth
// Derived from Master Plan Section 7: Design System Fix
// ──────────────────────────────────────────────────────────────

// Brand colors
export const BRAND = {
  green: '#58CC02',
  blue: '#1CB0F6',
  purple: '#A855F7',
  orange: '#FF9600',
  red: '#FF4B4B',
  gold: '#FFC800',
  pink: '#FF86D0',
} as const;

// Brand button shadow colors (3D press effect)
export const BRAND_SHADOWS = {
  green: '#45A700',
  blue: '#1390C8',
  purple: '#8B3FD4',
  orange: '#D47E00',
  red: '#D83B3B',
  gold: '#D4A800',
  pink: '#D46AAE',
} as const;

// Alert severity colors
export const ALERT_SEVERITY = {
  alta: '#FF6B35',
  altaShadow: '#D45A2B',
  media: '#FFB800',
  mediaShadow: '#D49A00',
  baja: '#00D4FF',
  bajaShadow: '#00AAD4',
} as const;

// Rarity tier colors
export const RARITY = {
  common: '#9CA3AF',
  uncommon: '#22C55E',
  rare: '#3B82F6',
  epic: '#8B5CF6',
  legendary: '#F59E0B',
} as const;

// Medal colors
export const MEDALS = {
  gold: '#FFD700',
  silver: '#90A4AE',
  bronze: '#CD7F32',
} as const;

// Dark theme
export const DARK = {
  bg: '#131F24',
  card: '#1B2B36',
  border: '#233845',
  text: '#FFFFFF',
  textSecondary: '#8BA4B2',
  textMuted: '#4A5C64',
} as const;

// Light theme
export const LIGHT = {
  bg: '#F0F3F5',
  card: '#FFFFFF',
  border: '#E2E8F0',
  text: '#1A202C',
  textSecondary: '#64748B',
  textMuted: '#94A3B8',
} as const;

// Typography — font families
export const FONTS = {
  heading: "'DM Serif Display', Georgia, serif",
  body: "'Plus Jakarta Sans', 'DM Sans', system-ui, sans-serif",
  mono: "'JetBrains Mono', monospace",
} as const;

// Typography — font sizes in px
export const TYPOGRAPHY = {
  display: 28,
  heading: 20,
  body: 16,
  caption: 14,
  label: 12,
} as const;

// Typography — font weights
export const FONT_WEIGHTS = {
  display: 800,
  heading: 800,
  body: 600,
  caption: 600,
  label: 700,
} as const;

// Typography — line heights
export const LINE_HEIGHTS = {
  display: 1.2,
  heading: 1.3,
  body: 1.5,
  caption: 1.4,
  label: 1.3,
} as const;

// Typography — special counter styles (size / weight / line-height)
export const SPECIAL_TEXT = {
  xpCounter: { size: 18, weight: 700, lineHeight: 1.0 },
  streakCounter: { size: 22, weight: 800, lineHeight: 1.0 },
  levelDisplay: { size: 36, weight: 800, lineHeight: 1.0 },
  statValue: { size: 20, weight: 800, lineHeight: 1.0 },
  statLabel: { size: 12, weight: 700, lineHeight: 1.3 },
} as const;

// Spacing (in px, 4px base)
export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  '2xl': 32,
} as const;

// Dimensions
export const DIMENSIONS = {
  // Card / layout
  cardPadding: 16,
  screenPaddingMobile: 16,
  screenPaddingDesktop: 32,
  gapCards: 12,
  gapSections: 24,
  borderRadius: 16,
  borderRadiusPill: 9999,

  // Progress bars
  progressBarHeight: 8,
  progressBarMiniHeight: 4,

  // Buttons
  buttonPrimary: 52,
  buttonSecondary: 44,
  buttonPill: 36,
  minTouchTarget: 44,

  // Avatars
  avatarProfileHero: 80,
  avatarLeaderboardRow: 36,
  avatarSidebarMini: 32,
  avatarNavIndicator: 24,

  // Icons (3 sizes only)
  iconLg: 32,
  iconMd: 24,
  iconSm: 20,

  // Layout
  leftSidebar: 240,
  rightSidebar: 330,
  bottomNav: 64,
  safeAreaBottom: 34,
  statusBarClearance: 48,
} as const;

// Shadows
export const SHADOWS = {
  button: '0 5px 0',
  badge: '0 3px 0',
  cardSubtle: '0 1px 3px rgba(0,0,0,0.06), 0 6px 16px rgba(0,0,0,0.04)',
  cardHover: '0 4px 12px rgba(46,125,50,0.1), 0 12px 32px rgba(0,0,0,0.06)',
} as const;

// Animation durations (in ms)
export const ANIMATION = {
  fast: 200,
  normal: 500,
  celebration: 1000,
} as const;

// Animation easing curves
export const EASING = {
  default: 'cubic-bezier(0.16, 1, 0.3, 1)',
  springBouncy: { type: 'spring' as const, stiffness: 300, damping: 15 },
  springSnappy: { type: 'spring' as const, stiffness: 400, damping: 25 },
} as const;

// Button press animation (for Framer Motion whileTap)
export const BUTTON_PRESS = {
  y: 5,
  boxShadow: '0 0px 0 transparent',
} as const;

// Helper: get theme colors by mode
export type ThemeMode = 'dark' | 'light';
export const getTokenTheme = (mode: ThemeMode) => mode === 'dark' ? DARK : LIGHT;

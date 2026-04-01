/**
 * SmartGrow i18n — Translation entry point
 *
 * Currently ships Mexican Spanish only. Structure is ready for adding
 * new locales (e.g. en-US.ts) by merging into a locale map and
 * swapping the active locale at runtime.
 *
 * Usage in components:
 *   import { t } from '@/i18n';
 *   <span>{t.common.loading}</span>
 *   <span>{t.nav.campo}</span>
 */

import { esMX, type TranslationKeys } from './es-MX';

// ── Supported locales ─────────────────────────────────────────────────
export type Locale = 'es-MX'; // extend: | 'en-US' | 'pt-BR'

const translations: Record<Locale, TranslationKeys> = {
  'es-MX': esMX,
};

// ── Active locale (hardcoded for now; swap to state/context later) ────
let currentLocale: Locale = 'es-MX';

export function setLocale(locale: Locale) {
  currentLocale = locale;
}

export function getLocale(): Locale {
  return currentLocale;
}

// ── Translation accessor ──────────────────────────────────────────────
/** Direct access to the active locale's translation object */
export const t: TranslationKeys = translations[currentLocale];

/**
 * Helper: interpolate placeholders like {name}, {count}, {days}
 *
 * Example:
 *   interpolate(t.gamification.streakDays, { days: 7 })
 *   // => "7 días de racha"
 */
export function interpolate(
  template: string,
  values: Record<string, string | number>,
): string {
  return template.replace(/\{(\w+)\}/g, (_, key) =>
    values[key] !== undefined ? String(values[key]) : `{${key}}`,
  );
}

// Re-exports
export { esMX } from './es-MX';
export type { TranslationKeys } from './es-MX';
export default t;

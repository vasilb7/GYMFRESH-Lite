/**
 * Reversible Site Font Switch
 * Change ACTIVE_FONT_THEME to:
 *  - 'gymfresh_web' (default, modeled on Gymshark Plaak Display + SN Skandia 14px UI readability)
 *  - 'gymfresh'     (condensed display + GymFresh Sans)
 *  - 'legacy'       (original Nunito Google Font)
 * You can also override via NEXT_PUBLIC_FONT_THEME=legacy at build/start time.
 */
export type FontThemeMode = 'gymfresh_web' | 'gymfresh' | 'legacy';

export const ACTIVE_FONT_THEME: FontThemeMode =
  process.env.NEXT_PUBLIC_FONT_THEME === 'gymfresh_web'
    ? 'gymfresh_web'
    : process.env.NEXT_PUBLIC_FONT_THEME === 'gymfresh'
      ? 'gymfresh'
      : 'legacy';

/**
 * Fonts, sizes and spacing. Colours change with the theme: get them from `useColors`.
 */

/** Background of the logo artwork. Plane images blend into it, so it is the same in every theme. */
export const LogoTileColor = '#FEC9BC';

/** Google's own colours for its sign-in button, the same in every theme. */
export const GoogleColors = { background: '#FFFFFF', border: '#747775', text: '#1F1F1F' } as const;

/** Backgrounds of the small icons in lists, the same in every theme. Icons on them use the ink. */
export const Pastels = {
  rose: '#F2A8A4',
  gold: '#F0CB82',
  sky: '#A9CFE0',
  lilac: '#CDBBE8',
  sage: '#B5D3BC',
} as const;

export const PastelInk = '#3A1420';

/** Letter paper, the same in every theme. */
export const Paper = {
  background: '#FFF6E9',
  line: '#E8D2BC',
  ink: PastelInk,
  inkMuted: '#7A5560',
} as const;

/** One family per weight: Android does not resolve weights of runtime-loaded fonts. */
export const Fonts = {
  heading: 'LibreBaskerville_400Regular',
  body: 'Inter_400Regular',
  bodyStrong: 'Inter_600SemiBold',
} as const;

export const Typography = {
  hero: { fontFamily: Fonts.heading, fontSize: 34, lineHeight: 45 },
  display: { fontFamily: Fonts.heading, fontSize: 30, lineHeight: 40 },
  wordmark: { fontFamily: Fonts.heading, fontSize: 24, lineHeight: 34 },
  code: { fontFamily: Fonts.bodyStrong, fontSize: 36, lineHeight: 46, letterSpacing: 2 },
  title: { fontFamily: Fonts.heading, fontSize: 21, lineHeight: 31 },
  body: { fontFamily: Fonts.body, fontSize: 16, lineHeight: 25 },
  label: { fontFamily: Fonts.bodyStrong, fontSize: 16, lineHeight: 22 },
  caption: { fontFamily: Fonts.body, fontSize: 13, lineHeight: 19 },
} as const;

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

export const Radius = {
  sm: 8,
  md: 16,
  lg: 24,
} as const;

/** Forms and text stay narrow enough to read. Overview screens use the wide one on tablets. */
export const ContentWidth = { narrow: 480, wide: 840 } as const;

/** Calm and short. Reanimated skips these when the phone is set to reduce motion. */
export const Motion = { press: 120, enter: 320, stagger: 60 } as const;

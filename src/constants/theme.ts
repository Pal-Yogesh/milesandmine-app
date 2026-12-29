/**
 * Design tokens. Screens and components read from here and never hard-code
 * a colour, font name or spacing value.
 */

const Palette = {
  burgundy: '#2B0E17',
  blush: '#F8E9E1',
  gold: '#D4AF7F',
} as const;

export const Colors = {
  background: Palette.burgundy,
  surface: '#42202B',
  border: '#7D5560',
  text: Palette.blush,
  textMuted: '#CDB5B1',
  accent: Palette.gold,
  accentPressed: '#BF9963',
  onAccent: Palette.burgundy,
  danger: '#FF9C94',
  /** Background of the logo artwork. Plane images blend into it. */
  logoTile: '#FEC9BC',
} as const;

/** One family per weight: Android does not resolve weights of runtime-loaded fonts. */
export const Fonts = {
  heading: 'LibreBaskerville_400Regular',
  body: 'Inter_400Regular',
  bodyStrong: 'Inter_600SemiBold',
} as const;

export const Typography = {
  display: { fontFamily: Fonts.heading, fontSize: 30, lineHeight: 40 },
  wordmark: { fontFamily: Fonts.heading, fontSize: 24, lineHeight: 34 },
  code: { fontFamily: Fonts.bodyStrong, fontSize: 36, lineHeight: 46, letterSpacing: 2 },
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
  md: 14,
} as const;

/** Keeps the layout phone-shaped on tablets and web. */
export const MaxContentWidth = 440;

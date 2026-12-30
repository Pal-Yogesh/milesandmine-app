/** Colours of each theme. The ids match the backend list in `modules/couple/space.ts`. */

type ColorTokens = {
  background: string;
  surface: string;
  border: string;
  text: string;
  textMuted: string;
  /** Primary buttons, selected states and highlighted text. */
  accent: string;
  onAccent: string;
  danger: string;
  /** The one highlighted card on a screen. */
  hero: string;
  onHero: string;
  heroAccent: string;
  /** Decorative light behind content. Never used for text. */
  glow: string;
};

export type ColorName = keyof ColorTokens;

export type Theme = {
  id: ThemeId;
  name: string;
  description: string;
  isDark: boolean;
  colors: ColorTokens;
};

export type ThemeId = 'candlelight' | 'ivory' | 'plum';

export const DEFAULT_THEME: ThemeId = 'candlelight';

export const THEMES: Record<ThemeId, Theme> = {
  candlelight: {
    id: 'candlelight',
    name: 'Candlelight',
    description: 'Deep burgundy and soft gold',
    isDark: true,
    colors: {
      background: '#2B0E17',
      surface: '#42202B',
      border: '#9A6F7B',
      text: '#F8E9E1',
      textMuted: '#CDB5B1',
      accent: '#D4AF7F',
      onAccent: '#2B0E17',
      danger: '#FF9C94',
      hero: '#6B2438',
      onHero: '#F8E9E1',
      heroAccent: '#EBCB9F',
      glow: '#D4AF7F',
    },
  },
  ivory: {
    id: 'ivory',
    name: 'Warm ivory',
    description: 'A light page with deep cherry',
    isDark: false,
    colors: {
      background: '#FFF7EE',
      surface: '#FCE9DC',
      border: '#A67F74',
      text: '#36272A',
      textMuted: '#6E5558',
      accent: '#8E283B',
      onAccent: '#FFF7EE',
      danger: '#B3261E',
      hero: '#553448',
      onHero: '#FFF7EE',
      heroAccent: '#E6C68C',
      glow: '#D6AC62',
    },
  },
  plum: {
    id: 'plum',
    name: 'Evening plum',
    description: 'Quiet plum with warm light',
    isDark: true,
    colors: {
      background: '#2C1A27',
      surface: '#432C3C',
      border: '#93738A',
      text: '#FFF7EE',
      textMuted: '#D3BDCB',
      accent: '#E2A98F',
      onAccent: '#2C1A27',
      danger: '#FFA39B',
      hero: '#6A3F5A',
      onHero: '#FFF7EE',
      heroAccent: '#F0CBA9',
      glow: '#E2A98F',
    },
  },
};

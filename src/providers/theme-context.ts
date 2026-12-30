import { createContext, use } from 'react';

import { DEFAULT_THEME, THEMES, type Theme } from '@/constants/themes';

/** Wrap a part of the screen in `ThemeContext` to show it in another theme, as the picker does. */
export const ThemeContext = createContext<Theme>(THEMES[DEFAULT_THEME]);

export const useTheme = () => use(ThemeContext);

export const useColors = () => useTheme().colors;

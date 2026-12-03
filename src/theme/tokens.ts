import { ColorSchemeName } from 'react-native';

export type AppTheme = {
  isDark: boolean;
  background: string;
  surface: string;
  surfaceMuted: string;
  border: string;
  textPrimary: string;
  textSecondary: string;
  accent: string;
  accentText: string;
  accentSoft: string;
  accentSoftText: string;
  danger: string;
};

export const DARK_THEME: AppTheme = {
  isDark: true,
  background: '#0F172A',
  surface: '#1E293B',
  surfaceMuted: '#334155',
  border: '#334155',
  textPrimary: '#F8FAFC',
  textSecondary: '#94A3B8',
  accent: '#38BDF8',
  accentText: '#0F172A',
  accentSoft: '#162C46',
  accentSoftText: '#7DD3FC',
  danger: '#F87171',
};

export const LIGHT_THEME: AppTheme = {
  isDark: false,
  background: '#F8FAFC',
  surface: '#FFFFFF',
  surfaceMuted: '#F1F5F9',
  border: '#E2E8F0',
  textPrimary: '#0F172A',
  textSecondary: '#475569',
  accent: '#0284C7',
  accentText: '#FFFFFF',
  accentSoft: '#E0F2FE',
  accentSoftText: '#0369A1',
  danger: '#DC2626',
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
} as const;

export const RADII = {
  card: 16,
  input: 12,
  button: 10,
  pill: 999,
} as const;

/**
 * Returns the Night Owl (dark) or Daylight (light) palette matching the system color scheme.
 */
export function getTheme(scheme: ColorSchemeName | null): AppTheme {
  return scheme === 'dark' ? DARK_THEME : LIGHT_THEME;
}

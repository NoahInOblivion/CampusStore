import { ColorSchemeName, Platform } from 'react-native';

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
  highlight: string;
  danger: string;
};

export const DARK_THEME: AppTheme = {
  isDark: true,
  background: '#070A09',
  surface: '#0D1311',
  surfaceMuted: '#131D19',
  border: '#1F3D30',
  textPrimary: '#E2FCEB',
  textSecondary: '#7FA692',
  accent: '#22E584',
  accentText: '#04140B',
  accentSoft: '#0F291E',
  accentSoftText: '#4ADE80',
  highlight: '#FBBF24',
  danger: '#FB7185',
};

export const LIGHT_THEME: AppTheme = {
  isDark: false,
  background: '#EFECE4',
  surface: '#F7F5EE',
  surfaceMuted: '#E4E0D5',
  border: '#BEB8A6',
  textPrimary: '#111814',
  textSecondary: '#4D5B53',
  accent: '#15803D',
  accentText: '#F7F5EE',
  accentSoft: '#DCECE1',
  accentSoftText: '#14532D',
  highlight: '#B45309',
  danger: '#B91C1C',
};

export const MONO_FONT = Platform.select({
  android: 'monospace',
  ios: 'Menlo',
  default: 'monospace',
});

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
} as const;

export const RADII = {
  card: 8,
  input: 6,
  button: 6,
  pill: 4,
} as const;

/**
 * Returns the Retro Noir CRT (dark) or Archival Paper Terminal (light) palette.
 */
export function getTheme(scheme: ColorSchemeName | null): AppTheme {
  return scheme === 'dark' ? DARK_THEME : LIGHT_THEME;
}

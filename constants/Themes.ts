// theme/lightTheme.ts
import { MD3DarkTheme, MD3LightTheme } from 'react-native-paper';

export const lightTheme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    // App surfaces & text (EXACT MATCH)
    background: '#ffffff',
    foreground: '#0f172a', // slate-900-ish

    surface: '#ffffff', // slate-50
    surfaceVariant: '#f0f2f5', // light panel (surface-2)
    surfaceDisabled: '#f0f2f5',

    onSurface: '#0f172a',
    onSurfaceVariant: '#6b7280', // muted (slate-500)

    // Borders & ring (EXACT MATCH)
    outline: '#e5e7eb', // gray-200
    outlineVariant: '#e5e7eb',

    // Brand (EXACT MATCH)
    primary: '#3194a0', // custom primary
    onPrimary: '#ffffff',
    primaryContainer: '#d1e4ff', // light tint of primary

    // Input-specific (EXACT MATCH)
    elevation: {
      level0: '#f5f5f5', // input-background
      level1: '#f5f5f5',
      level2: '#f0f2f5',
    },

    // Success (EXACT MATCH)
    success: '#16a34a', // green-600
    onSuccess: '#14532d', // success-foreground
    successContainer: '#d5f5d6', // success-soft equivalent
    onSuccessContainer: '#0b1220', // success-contrast-foreground

    // Warning (EXACT MATCH)
    warning: '#f59e0b', // amber-500/600
    onWarning: '#7c2d12',
    warningContainer: '#fef3c7', // warning-soft equivalent
    onWarningContainer: '#0b1220',

    // Danger (EXACT MATCH)
    error: '#dc2626', // red-600
    onError: '#7f1d1d',
    errorContainer: '#f8d7da', // danger-soft equivalent
    onErrorContainer: '#0b1220',
  },
  roundness: 0.75, // global rounding (12px)
};
export const darkTheme = {
  ...MD3DarkTheme,
  colors: {
    ...MD3DarkTheme.colors,
    // App surfaces & text (EXACT MATCH)
    background: '#161616',
    foreground: '#ededed',

    surface: '#1e1f1e',
    surfaceVariant: '#1e1f1e', // surface-2
    surfaceDisabled: '#1e1f1e',

    onSurface: '#ededed',
    onSurfaceVariant: '#9ca3af', // muted

    // Borders & ring (EXACT MATCH)
    outline: '#2a2a2a', // gray-200
    outlineVariant: '#2a2a2a',

    // Brand (EXACT MATCH)
    primary: '#3194a0', // custom primary
    onPrimary: '#0b1220', // primary-foreground
    primaryContainer: '#4fb3c8', // dark tint of primary

    // Input-specific (EXACT MATCH)
    elevation: {
      level0: '#262626', // input-background
      level1: '#262626',
      level2: '#1e1f1e',
    },

    // Success (EXACT MATCH)
    success: '#22c55e', // green-500
    onSuccess: '#b4f0c9', // success-foreground
    successContainer: '#112e17', // success-soft equivalent
    onSuccessContainer: '#0b1220',

    // Warning (EXACT MATCH)
    warning: '#fbbf24', // amber-400
    onWarning: '#fde68a',
    warningContainer: '#422006', // warning-soft equivalent
    onWarningContainer: '#0b1220',

    // Danger (EXACT MATCH)
    error: '#ef4444', // red-500
    onError: '#fecaca',
    errorContainer: '#410e0b', // danger-soft equivalent
    onErrorContainer: '#0b1220',
  },
  roundness: 0.75, // global rounding (12px)
};
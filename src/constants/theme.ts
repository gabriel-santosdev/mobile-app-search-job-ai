/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://unistyl.es/), etc.
 */

import '@/global.css';

import { Platform } from 'react-native';

export const Colors = {
  light: {
    text: '#11121A',
    background: '#ffffff',
    backgroundElement: '#F3F2F8',
    backgroundSelected: '#E4E1F2',
    textSecondary: '#62646F',
    border: '#E2E1EA',
    primary: '#6D4AFF',
    primaryMuted: '#EEE9FF',
    onPrimary: '#ffffff',
    success: '#13A36B',
    successMuted: '#E3F6EE',
    warning: '#C27A00',
    warningMuted: '#FFF3DC',
    danger: '#D93D4A',
    dangerMuted: '#FDE7E9',
  },
  dark: {
    text: '#F5F5FA',
    background: '#0B0B10',
    backgroundElement: '#1A1A22',
    backgroundSelected: '#2A2833',
    textSecondary: '#A9AAB6',
    border: '#2A2A34',
    primary: '#9C85FF',
    primaryMuted: '#251E44',
    onPrimary: '#0B0B10',
    success: '#3FD49A',
    successMuted: '#123326',
    warning: '#FFB938',
    warningMuted: '#3A2C10',
    danger: '#FF6B76',
    dangerMuted: '#3D1519',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;

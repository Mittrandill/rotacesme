// "Gece Rotası" tasarım tokenları — bkz. docs/prd/01-tasarim-sistemi.md
// Hiçbir bileşen doğrudan hex kullanmaz; renkler buradan okunur.
import { Platform } from 'react-native';

import { useColorScheme } from '@/hooks/use-color-scheme';

export type ThemeColors = {
  abyss: string;
  deepsea: string;
  glassBg: string;
  glassBorder: string;
  glassStrong: string;
  mint: string;
  mintDim: string;
  amber: string;
  amberDim: string;
  iris: string;
  irisDim: string;
  foam: string;
  sage: string;
  coral: string;
  onMint: string;
};

export const darkColors: ThemeColors = {
  abyss: '#0B1210',
  deepsea: '#12332A',
  glassBg: 'rgba(236,253,245,0.06)',
  glassBorder: 'rgba(236,253,245,0.12)',
  glassStrong: 'rgba(236,253,245,0.10)',
  mint: '#3BE8A0',
  mintDim: 'rgba(59,232,160,0.15)',
  amber: '#F5B341',
  amberDim: 'rgba(245,179,65,0.15)',
  iris: '#8B7CF6',
  irisDim: 'rgba(139,124,246,0.15)',
  foam: '#EDF7F2',
  sage: '#8FA79C',
  coral: '#F87171',
  onMint: '#06281B',
};

export const lightColors: ThemeColors = {
  abyss: '#F1F6F3',
  deepsea: '#DFEEE7',
  glassBg: '#FFFFFF',
  glassBorder: '#DCE8E2',
  glassStrong: '#E7F0EB',
  mint: '#0E9F6E',
  mintDim: 'rgba(14,159,110,0.12)',
  amber: '#B97D1B',
  amberDim: 'rgba(185,125,27,0.12)',
  iris: '#6D5BD0',
  irisDim: 'rgba(109,91,208,0.12)',
  foam: '#0B1F18',
  sage: '#5C6F67',
  coral: '#DC2626',
  onMint: '#FFFFFF',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  section: 32,
} as const;

export const radius = {
  card: 20,
  pill: 999,
  badge: 12,
} as const;

export const fonts = {
  display: 'Sora_700Bold',
  displaySemi: 'Sora_600SemiBold',
  body: 'Figtree_400Regular',
  bodyMedium: 'Figtree_500Medium',
  bodyStrong: 'Figtree_600SemiBold',
  mono: 'IBMPlexMono_500Medium',
} as const;

export const type = {
  hero: { fontFamily: fonts.display, fontSize: 32, lineHeight: 38 },
  title: { fontFamily: fonts.displaySemi, fontSize: 24, lineHeight: 30 },
  heading: { fontFamily: fonts.displaySemi, fontSize: 18, lineHeight: 24 },
  body: { fontFamily: fonts.body, fontSize: 16, lineHeight: 22 },
  bodyStrong: { fontFamily: fonts.bodyStrong, fontSize: 16, lineHeight: 22 },
  caption: { fontFamily: fonts.bodyMedium, fontSize: 13, lineHeight: 18 },
  time: { fontFamily: fonts.mono, fontSize: 16, lineHeight: 20 },
  timeLarge: { fontFamily: fonts.mono, fontSize: 28, lineHeight: 32 },
} as const;

/** İmza öğesinin glow efekti — RN'de shadow, web'de boxShadow. */
export function mintGlow(color: string, strength: 'soft' | 'strong' = 'soft') {
  const glowRadius = strength === 'strong' ? 14 : 8;
  if (Platform.OS === 'web') {
    return { boxShadow: `0 0 ${glowRadius}px ${color}` } as const;
  }
  return {
    shadowColor: color,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.7,
    shadowRadius: glowRadius,
    elevation: 6,
  } as const;
}

export function useTheme() {
  const scheme = useColorScheme();
  const isDark = scheme !== 'light'; // dark varsayılan
  return { colors: isDark ? darkColors : lightColors, isDark };
}

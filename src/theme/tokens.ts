export const colors = {
  navyDeep: '#0F294A',
  blueVibrant: '#2563EB',
  blueTint: '#EBF1FF',

  success: '#15803D',
  onSuccess: '#FFFFFF',
  successContainer: '#DCFCE7',
  onSuccessContainer: '#14532D',

  warning: '#B45309',
  onWarning: '#FFFFFF',
  warningContainer: '#FEF3C7',
  onWarningContainer: '#78350F',

  primary: '#00142F',
  onPrimary: '#FFFFFF',
  primaryContainer: '#0F294A',
  onPrimaryContainer: '#D5E3FF',

  secondary: '#0051D5',
  onSecondary: '#FFFFFF',
  secondaryContainer: '#DBE1FF',
  onSecondaryContainer: '#00174B',

  error: '#BA1A1A',
  onError: '#FFFFFF',
  errorContainer: '#FFDAD6',
  onErrorContainer: '#93000A',

  background: '#FFFFFF',
  onBackground: '#0B1C30',
  surface: '#F8FAFF',
  surfaceLowest: '#FFFFFF',
  surfaceLow: '#EFF4FF',
  surfaceContainer: '#E5EEFF',
  surfaceHigh: '#DCE9FF',
  surfaceHighest: '#D3E4FE',

  onSurface: '#0B1C30',
  onSurfaceVariant: '#44474E',
  outline: '#74777F',
  outlineVariant: '#E2E8F0',
} as const;

export const spacing = {
  gutterXs: 4,
  gutterSm: 8,
  gutterMd: 12,
  gutterLg: 16,
  gutterXl: 24,
  section: 32,
  pageMargin: 20,
} as const;

export const radii = {
  sm: 6,
  default: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
} as const;

export const fonts = {
  displaySemiBold: 'RedHatDisplay_600SemiBold',
  displayBold: 'RedHatDisplay_700Bold',
  bodyRegular: 'Commissioner_400Regular',
  bodyMedium: 'Commissioner_500Medium',
  bodySemiBold: 'Commissioner_600SemiBold',
  monoMedium: 'SourceCodePro_500Medium',
} as const;

export const shadows = {
  card: {
    shadowColor: '#0B1C30',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 2,
  },
  subtle: {
    shadowColor: '#0B1C30',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 10,
    elevation: 1,
  },
  bar: {
    shadowColor: '#0B1C30',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.05,
    shadowRadius: 16,
    elevation: 6,
  },
} as const;

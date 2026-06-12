/** Design tokens mirroring index.css CSS vars — use in TS/TSX where inline styles need colors. */

export const COLORS = {
  bgBase:      '#070B14',
  bgElevated:  '#0D1220',
  bgOverlay:   '#131929',
  bgCard:      '#0F1422',

  border:      '#1C2540',
  borderActive:'#2A3660',

  primary:     '#00C9A7',
  primaryHover:'#00E8C2',
  primaryGlow: 'rgba(0,201,167,0.3)',
  primaryDim:  'rgba(0,201,167,0.15)',

  accent:      '#F59E0B',
  accentBright:'#FBBF24',
  accentGlow:  'rgba(245,158,11,0.3)',

  violet:      '#8B5CF6',
  violetDim:   'rgba(139,92,246,0.15)',
  violetGlow:  'rgba(139,92,246,0.3)',

  pink:        '#EC4899',
  pinkDim:     'rgba(236,72,153,0.15)',

  success:     '#10B981',
  successGlow: 'rgba(16,185,129,0.3)',

  danger:      '#EF4444',
  dangerGlow:  'rgba(239,68,68,0.3)',

  text:        '#EEF2FF',
  textMuted:   '#7B8DB0',
  textSubtle:  '#3D4F6E',
} as const;

export const RADII = {
  sm: '6px',
  md: '8px',
  lg: '12px',
  xl: '16px',
  full: '9999px',
} as const;

export const TRANSITIONS = {
  fast:   'all 0.15s ease',
  normal: 'all 0.2s ease',
  slow:   'all 0.35s ease',
} as const;

export const colors = {
  bg: '#0A0A0F',
  surface: '#12121A',
  card: '#16161F',
  elevated: '#1A1A25',

  primary: '#F8FAFC',
  secondary: '#94A3B8',
  muted: '#64748B',

  accent: '#6366F1',
  accentLight: '#8B5CF6',
  accentGlow: 'rgba(99, 102, 241, 0.15)',

  border: 'rgba(255, 255, 255, 0.06)',
  borderMed: 'rgba(255, 255, 255, 0.1)',

  green: '#4ADE80',
  red: '#F87171',

  gradient: ['#6366F1', '#8B5CF6'] as const,
  gradientSoft: ['rgba(99,102,241,0.15)', 'rgba(139,92,246,0.05)'] as const,
} as const;

export type Colors = typeof colors;

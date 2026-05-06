import { colors, radius, shadow, spacing, typography } from '@/theme';

/** Convenience accessor — encourages consumption via hook to ease future theming. */
export function useTheme() {
  return { colors, typography, spacing, radius, shadow };
}

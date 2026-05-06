import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing, typography } from '@/theme';

type Props = { label: string };

/** Replicates the website's pill-shaped uppercase mono section label. */
export function SectionLabel({ label }: Props) {
  return (
    <View style={styles.pill} accessible accessibilityLabel={label} accessibilityRole="text">
      <View style={styles.dot} />
      <Text style={styles.text}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: spacing.sm,
    backgroundColor: 'rgba(18, 18, 26, 0.6)',
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.accent,
  },
  text: {
    ...typography.monoLabel,
    color: colors.secondary,
    textTransform: 'uppercase',
  },
});

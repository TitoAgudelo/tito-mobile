import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing, typography } from '@/theme';

type Props = { name: string };

export function SkillBadge({ name }: Props) {
  return (
    <View style={styles.badge}>
      <Text style={styles.text}>{name}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    borderRadius: radius.pill,
    backgroundColor: colors.elevated,
    borderColor: colors.border,
    borderWidth: 1,
  },
  text: {
    ...typography.bodySm,
    color: colors.primary,
    fontWeight: '500',
  },
});

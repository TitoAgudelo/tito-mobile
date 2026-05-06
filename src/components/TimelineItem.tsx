import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, spacing, typography } from '@/theme';

type Props = {
  period: string;
  role: string;
  description: string;
  isLast?: boolean;
};

export function TimelineItem({ period, role, description, isLast }: Props) {
  return (
    <View style={styles.row}>
      <View style={styles.gutter}>
        <View style={styles.dot} />
        {!isLast && <View style={styles.line} />}
      </View>
      <View style={styles.content}>
        <Text style={styles.period}>{period}</Text>
        <Text style={styles.role}>{role}</Text>
        <Text style={styles.description}>{description}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: spacing.base },
  gutter: { alignItems: 'center', width: 16 },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.accent,
    borderWidth: 3,
    borderColor: colors.bg,
  },
  line: {
    flex: 1,
    width: 2,
    backgroundColor: colors.border,
    marginTop: 4,
  },
  content: { flex: 1, paddingBottom: spacing['2xl'] },
  period: {
    ...typography.monoLabel,
    color: colors.accentLight,
    marginBottom: spacing.xs,
    textTransform: 'uppercase',
  },
  role: { ...typography.h3, color: colors.primary },
  description: {
    ...typography.body,
    color: colors.secondary,
    marginTop: spacing.xs,
  },
});

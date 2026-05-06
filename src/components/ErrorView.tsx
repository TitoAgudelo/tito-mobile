import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Button } from './Button';
import { colors, spacing, typography } from '@/theme';

type Props = {
  message?: string;
  onRetry?: () => void;
};

export function ErrorView({ message = 'Something went wrong.', onRetry }: Props) {
  return (
    <View style={styles.wrap} accessibilityLiveRegion="polite">
      <Ionicons name="alert-circle-outline" size={32} color={colors.red} />
      <Text style={styles.text}>{message}</Text>
      {onRetry && <Button label="Retry" variant="outline" onPress={onRetry} />}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing['2xl'],
  },
  text: {
    ...typography.body,
    color: colors.secondary,
    textAlign: 'center',
  },
});

import React, { memo } from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  TextStyle,
  View,
  ViewStyle,
  AccessibilityRole,
} from 'react-native';
import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, radius, spacing, typography, shadow } from '@/theme';

export type ButtonVariant = 'primary' | 'outline' | 'ghost';

type Props = {
  label: string;
  onPress?: () => void;
  variant?: ButtonVariant;
  loading?: boolean;
  disabled?: boolean;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
  style?: ViewStyle;
  accessibilityLabel?: string;
  accessibilityRole?: AccessibilityRole;
  fullWidth?: boolean;
};

function ButtonInner({
  label,
  onPress,
  variant = 'primary',
  loading = false,
  disabled = false,
  iconLeft,
  iconRight,
  style,
  accessibilityLabel,
  accessibilityRole = 'button',
  fullWidth = false,
}: Props) {
  const handlePress = () => {
    if (disabled || loading) return;
    Haptics.selectionAsync().catch(() => {});
    onPress?.();
  };

  const isPrimary = variant === 'primary';
  const isOutline = variant === 'outline';

  const content = (
    <View style={styles.row}>
      {loading ? (
        <ActivityIndicator color={colors.primary} />
      ) : (
        <>
          {iconLeft}
          <Text style={[styles.label, labelStyle(variant)]} numberOfLines={1}>
            {label}
          </Text>
          {iconRight}
        </>
      )}
    </View>
  );

  return (
    <Pressable
      onPress={handlePress}
      disabled={disabled || loading}
      accessibilityRole={accessibilityRole}
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{ disabled: disabled || loading, busy: loading }}
      hitSlop={8}
      style={({ pressed }) => [
        styles.base,
        fullWidth && styles.fullWidth,
        isOutline && styles.outline,
        variant === 'ghost' && styles.ghost,
        isPrimary && shadow.glow,
        pressed && { transform: [{ scale: 0.98 }], opacity: 0.92 },
        disabled && { opacity: 0.5 },
        style,
      ]}
    >
      {isPrimary ? (
        <LinearGradient
          colors={colors.gradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.fill}
        >
          {content}
        </LinearGradient>
      ) : (
        content
      )}
    </Pressable>
  );
}

export const Button = memo(ButtonInner);

const labelStyle = (variant: ButtonVariant): TextStyle => {
  if (variant === 'outline') return { color: colors.primary };
  if (variant === 'ghost') return { color: colors.secondary };
  return { color: '#fff' };
};

const styles = StyleSheet.create({
  base: {
    minHeight: 48,
    borderRadius: radius.pill,
    overflow: 'hidden',
    alignItems: 'stretch',
    justifyContent: 'center',
  },
  fullWidth: { alignSelf: 'stretch' },
  fill: {
    flex: 1,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  outline: {
    borderWidth: 1,
    borderColor: colors.borderMed,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
  },
  ghost: {
    paddingHorizontal: spacing.base,
    paddingVertical: spacing.sm,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  label: {
    ...typography.body,
    fontWeight: '600',
  },
});

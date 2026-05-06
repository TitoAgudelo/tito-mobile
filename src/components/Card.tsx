import React, { memo, ReactNode } from 'react';
import { Pressable, StyleSheet, View, ViewStyle } from 'react-native';
import { colors, radius, shadow, spacing } from '@/theme';

type Props = {
  children: ReactNode;
  onPress?: () => void;
  style?: ViewStyle;
  /** Adds an indigo→violet 1px gradient-style border by default */
  bordered?: boolean;
  padded?: boolean;
};

function CardInner({ children, onPress, style, bordered = true, padded = true }: Props) {
  const Wrapper: any = onPress ? Pressable : View;
  return (
    <Wrapper
      onPress={onPress}
      style={({ pressed }: { pressed?: boolean }) => [
        styles.card,
        bordered && styles.bordered,
        padded && styles.padded,
        shadow.card,
        pressed && { transform: [{ scale: 0.99 }], opacity: 0.95 },
        style,
      ]}
      accessibilityRole={onPress ? 'button' : undefined}
    >
      {children}
    </Wrapper>
  );
}

export const Card = memo(CardInner);

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.xl,
    overflow: 'hidden',
  },
  bordered: {
    borderWidth: 1,
    borderColor: colors.border,
  },
  padded: {
    padding: spacing.lg,
  },
});

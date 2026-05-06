import React from 'react';
import { StyleProp, Text, TextStyle, View } from 'react-native';
import MaskedView from '@react-native-masked-view/masked-view';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from '@/theme';

type Props = {
  children: string;
  style?: StyleProp<TextStyle>;
};

/**
 * Indigo→violet gradient text, mirroring `.gradient-text` on the website.
 * Fallback (no MaskedView): solid accent color text — visually close enough.
 */
export function GradientText({ children, style }: Props) {
  // Avoid hard-failing if @react-native-masked-view isn't linked.
  if (!MaskedView) {
    return <Text style={[{ color: colors.accent }, style]}>{children}</Text>;
  }

  return (
    <MaskedView maskElement={<Text style={[style, { backgroundColor: 'transparent' }]}>{children}</Text>}>
      <LinearGradient
        colors={colors.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <Text style={[style, { opacity: 0 }]}>{children}</Text>
      </LinearGradient>
    </MaskedView>
  );
}

import React, { memo, ReactNode } from 'react';
import { ScrollView, StyleSheet, View, ViewStyle } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing } from '@/theme';

type Props = {
  children: ReactNode;
  scroll?: boolean;
  refreshControl?: React.ReactElement;
  contentStyle?: ViewStyle;
  /** Show subtle radial-like accent gradient at the top — used on Home */
  showAccentBackdrop?: boolean;
};

/** Top-level wrapper providing safe-area, dark background and optional scroll. */
function ScreenContainerInner({
  children,
  scroll = true,
  refreshControl,
  contentStyle,
  showAccentBackdrop = false,
}: Props) {
  const insets = useSafeAreaInsets();

  const Body = (
    <View style={[styles.body, { paddingBottom: insets.bottom + spacing['2xl'] }, contentStyle]}>
      {children}
    </View>
  );

  return (
    <SafeAreaView edges={['top']} style={styles.safe}>
      {showAccentBackdrop && (
        <LinearGradient
          pointerEvents="none"
          colors={['rgba(99,102,241,0.18)', 'rgba(139,92,246,0.05)', 'transparent']}
          locations={[0, 0.4, 1]}
          style={styles.backdrop}
        />
      )}
      {scroll ? (
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          refreshControl={refreshControl}
        >
          {Body}
        </ScrollView>
      ) : (
        Body
      )}
    </SafeAreaView>
  );
}

export const ScreenContainer = memo(ScreenContainerInner);

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  scrollContent: { flexGrow: 1 },
  body: { flex: 1, paddingHorizontal: spacing.lg, paddingTop: spacing.lg },
  backdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 360,
  },
});

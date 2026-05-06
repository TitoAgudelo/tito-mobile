import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import { ScreenContainer } from '@/components/ScreenContainer';
import { SectionLabel } from '@/components/SectionLabel';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { useRecentBookings } from '@/store/recentBookings';
import { colors, spacing, typography } from '@/theme';
import { openExternal, sendEmail, SOCIAL } from '@/utils/linking';
import type { RootStackParamList } from '@/navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

const LINKS: { label: string; route: keyof RootStackParamList; icon: keyof typeof Ionicons.glyphMap }[] = [
  { label: 'My bookings', route: 'MyBookings', icon: 'calendar-outline' },
  { label: 'About me', route: 'About', icon: 'person-outline' },
  { label: 'Projects', route: 'Projects', icon: 'grid-outline' },
  { label: 'RAG demo', route: 'RagDemo', icon: 'sparkles-outline' },
  { label: 'Contact', route: 'Contact', icon: 'mail-outline' },
];

export function ProfileTab() {
  const navigation = useNavigation<Nav>();
  const recent = useRecentBookings((s) => s.items);

  return (
    <ScreenContainer>
      <View style={styles.header}>
        <SectionLabel label="More" />
        <Text style={styles.title}>Account</Text>
        <Text style={styles.subtitle}>
          {recent.length > 0
            ? `${recent.length} booking${recent.length === 1 ? '' : 's'} on this device`
            : 'No bookings yet'}
        </Text>
      </View>

      <Card padded={false} style={{ overflow: 'hidden' }}>
        {LINKS.map((l, i) => (
          <View key={l.route}>
            <View style={styles.row}>
              <Ionicons name={l.icon} size={20} color={colors.secondary} />
              <Text style={styles.rowText}>{l.label}</Text>
              <Button
                label="Open"
                variant="ghost"
                onPress={() => navigation.navigate(l.route as never)}
              />
            </View>
            {i < LINKS.length - 1 && <View style={styles.divider} />}
          </View>
        ))}
      </Card>

      <View style={styles.linksRow}>
        <Button
          label="Email"
          variant="outline"
          onPress={() => sendEmail(SOCIAL.email, 'Hello Tito')}
          iconLeft={<Ionicons name="mail-outline" size={18} color={colors.primary} />}
        />
        <Button
          label="GitHub"
          variant="outline"
          onPress={() => openExternal(SOCIAL.github)}
          iconLeft={<Ionicons name="logo-github" size={18} color={colors.primary} />}
        />
        <Button
          label="LinkedIn"
          variant="outline"
          onPress={() => openExternal(SOCIAL.linkedin)}
          iconLeft={<Ionicons name="logo-linkedin" size={18} color={colors.primary} />}
        />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: { gap: spacing.sm, marginBottom: spacing.lg },
  title: { ...typography.h1, color: colors.primary, marginTop: spacing.xs },
  subtitle: { ...typography.body, color: colors.secondary },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.base,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.base,
  },
  rowText: { ...typography.body, color: colors.primary, flex: 1 },
  divider: { height: 1, backgroundColor: colors.border, marginLeft: spacing.lg + 28 },
  linksRow: { flexDirection: 'row', gap: spacing.sm, flexWrap: 'wrap', marginTop: spacing.lg },
});

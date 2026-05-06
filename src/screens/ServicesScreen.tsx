import React, { useCallback } from 'react';
import { RefreshControl, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { ScreenContainer } from '@/components/ScreenContainer';
import { SectionLabel } from '@/components/SectionLabel';
import { Card } from '@/components/Card';
import { Loading } from '@/components/Loading';
import { ErrorView } from '@/components/ErrorView';
import { useAsync } from '@/hooks/useAsync';
import { fetchServices, type Service } from '@/services/servicesApi';
import { formatDuration, formatPrice } from '@/utils/format';
import { colors, spacing, typography } from '@/theme';
import type { RootStackParamList } from '@/navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

export function ServicesScreen() {
  const navigation = useNavigation<Nav>();
  const { status, data, error, run } = useAsync<Service[]>((signal) => fetchServices(signal), []);

  const onPick = useCallback(
    (service: Service) => navigation.navigate('Booking', { serviceId: service.id }),
    [navigation],
  );

  return (
    <ScreenContainer
      refreshControl={
        <RefreshControl
          refreshing={status === 'loading'}
          onRefresh={run}
          tintColor={colors.accent}
          colors={[colors.accent]}
        />
      }
    >
      <View style={styles.header}>
        <SectionLabel label="Hire Me" />
        <Text style={styles.title}>Pick a service</Text>
        <Text style={styles.subtitle}>
          Pay securely in-app with Apple Pay, Google Pay or card. Real-world services delivered
          via Zoom and email — no in-app digital content.
        </Text>
      </View>

      {status === 'loading' && !data && <Loading label="Loading services…" />}
      {status === 'error' && (
        <ErrorView message={error?.message ?? 'Could not load services.'} onRetry={run} />
      )}

      <View style={styles.list}>
        {(data ?? []).map((s) => (
          <Card key={s.id} onPress={() => onPick(s)}>
            <View style={styles.row}>
              <View style={{ flex: 1 }}>
                <Text style={styles.kindLabel}>{s.kind.toUpperCase()}</Text>
                <Text style={styles.serviceTitle}>{s.title}</Text>
                <Text style={styles.summary}>{s.summary}</Text>
                <View style={styles.metaRow}>
                  <Text style={styles.price}>{formatPrice(s.price_cents, s.currency)}</Text>
                  {formatDuration(s.duration_minutes) && (
                    <Text style={styles.duration}>· {formatDuration(s.duration_minutes)}</Text>
                  )}
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color={colors.secondary} />
            </View>
          </Card>
        ))}
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: { gap: spacing.sm, marginBottom: spacing.lg },
  title: { ...typography.h1, color: colors.primary, marginTop: spacing.xs },
  subtitle: { ...typography.body, color: colors.secondary },
  list: { gap: spacing.base },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  kindLabel: {
    ...typography.monoLabel,
    color: colors.accentLight,
    textTransform: 'uppercase',
    marginBottom: spacing.xs,
  },
  serviceTitle: { ...typography.h3, color: colors.primary },
  summary: { ...typography.body, color: colors.secondary, marginTop: spacing.xs },
  metaRow: { flexDirection: 'row', alignItems: 'baseline', marginTop: spacing.sm, gap: spacing.xs },
  price: { ...typography.h3, color: colors.primary },
  duration: { ...typography.bodySm, color: colors.secondary },
});

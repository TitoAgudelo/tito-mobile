import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useNavigation, useRoute, type RouteProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import { ScreenContainer } from '@/components/ScreenContainer';
import { SectionLabel } from '@/components/SectionLabel';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { Loading } from '@/components/Loading';
import { fetchDonation, type Donation } from '@/services/donationsApi';
import { formatPrice } from '@/utils/format';
import { colors, spacing, typography } from '@/theme';
import type { RootStackParamList } from '@/navigation/types';

type Route = RouteProp<RootStackParamList, 'DonationConfirmation'>;
type Nav = NativeStackNavigationProp<RootStackParamList>;

const POLL_INTERVAL_MS = 1500;
const MAX_ATTEMPTS = 20;

export function DonationConfirmationScreen() {
  const route = useRoute<Route>();
  const navigation = useNavigation<Nav>();
  const { donationId, amountCents, currency } = route.params;

  const [donation, setDonation] = useState<Donation | null>(null);
  const [polling, setPolling] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    let alive = true;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let attempts = 0;
    const tick = async () => {
      if (!alive) return;
      attempts += 1;
      try {
        const fresh = await fetchDonation(donationId, controller.signal);
        if (!alive) return;
        setDonation(fresh);
        if (fresh.status === 'paid' || fresh.status === 'failed') {
          setPolling(false);
          return;
        }
      } catch {
        // continue polling
      }
      if (attempts >= MAX_ATTEMPTS) {
        setPolling(false);
        return;
      }
      timer = setTimeout(tick, POLL_INTERVAL_MS);
    };
    tick();
    return () => {
      alive = false;
      controller.abort();
      if (timer) clearTimeout(timer);
    };
  }, [donationId]);

  const isPaid = donation?.status === 'paid';

  return (
    <ScreenContainer>
      <View style={styles.header}>
        <SectionLabel label="Donation" />
        <Text style={styles.title}>{isPaid ? 'Thank you!' : 'Confirming…'}</Text>
      </View>

      <Card>
        <View style={styles.iconRow}>
          {isPaid ? (
            <Ionicons name="heart" size={56} color={colors.accentLight} />
          ) : polling ? (
            <Loading label="Waiting for Stripe…" />
          ) : (
            <Ionicons name="alert-circle" size={48} color={colors.red} />
          )}
        </View>
        <Text style={styles.amount}>{formatPrice(amountCents, currency)}</Text>
        <Text style={styles.id}>Receipt {donationId}</Text>
        {isPaid && (
          <Text style={styles.copy}>
            Your support keeps the apps, the OSS and the writing going. 🙏
          </Text>
        )}
      </Card>

      <Button
        label="Back to home"
        variant="outline"
        onPress={() => navigation.popToTop()}
        fullWidth
        style={{ marginTop: spacing.lg }}
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: { gap: spacing.sm, marginBottom: spacing.lg },
  title: { ...typography.h1, color: colors.primary, marginTop: spacing.xs },
  iconRow: { alignItems: 'center', paddingVertical: spacing.lg },
  amount: {
    ...typography.h1,
    color: colors.accentLight,
    textAlign: 'center',
    marginTop: spacing.sm,
  },
  id: {
    ...typography.caption,
    color: colors.muted,
    fontFamily: 'Menlo',
    textAlign: 'center',
    marginTop: spacing.xs,
  },
  copy: {
    ...typography.body,
    color: colors.secondary,
    textAlign: 'center',
    marginTop: spacing.lg,
  },
});

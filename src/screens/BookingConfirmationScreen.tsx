import React, { useEffect, useRef, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useNavigation, useRoute, type RouteProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import { ScreenContainer } from '@/components/ScreenContainer';
import { SectionLabel } from '@/components/SectionLabel';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { Loading } from '@/components/Loading';
import { fetchBooking, type Booking } from '@/services/bookingsService';
import { formatPrice } from '@/utils/format';
import { colors, spacing, typography } from '@/theme';
import type { RootStackParamList } from '@/navigation/types';

type Route = RouteProp<RootStackParamList, 'BookingConfirmation'>;
type Nav = NativeStackNavigationProp<RootStackParamList>;

const POLL_INTERVAL_MS = 1500;
const MAX_POLL_ATTEMPTS = 20;

export function BookingConfirmationScreen() {
  const route = useRoute<Route>();
  const navigation = useNavigation<Nav>();
  const { bookingId } = route.params;

  const [booking, setBooking] = useState<Booking | null>(null);
  const [polling, setPolling] = useState(true);
  const attempts = useRef(0);

  useEffect(() => {
    const controller = new AbortController();
    let timer: ReturnType<typeof setTimeout> | undefined;
    let alive = true;

    const tick = async () => {
      if (!alive) return;
      attempts.current += 1;
      try {
        const fresh = await fetchBooking(bookingId, controller.signal);
        if (!alive) return;
        setBooking(fresh);
        if (fresh.status === 'paid' || fresh.status === 'failed') {
          setPolling(false);
          return;
        }
      } catch {
        // ignore single failures, keep polling
      }
      if (attempts.current >= MAX_POLL_ATTEMPTS) {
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
  }, [bookingId]);

  const isPaid = booking?.status === 'paid';
  const isFailed = booking?.status === 'failed';

  return (
    <ScreenContainer>
      <View style={styles.header}>
        <SectionLabel label="Booking" />
        <Text style={styles.title}>
          {isPaid ? 'You are booked' : isFailed ? 'Payment failed' : 'Confirming payment…'}
        </Text>
      </View>

      <Card>
        <View style={styles.iconRow}>
          {isPaid ? (
            <Ionicons name="checkmark-circle" size={48} color={colors.green} />
          ) : isFailed ? (
            <Ionicons name="alert-circle" size={48} color={colors.red} />
          ) : polling ? (
            <Loading label="Waiting for Stripe webhook…" />
          ) : (
            <Ionicons name="time" size={48} color={colors.secondary} />
          )}
        </View>

        {booking && (
          <View style={styles.metaBlock}>
            <Text style={styles.label}>Booking ID</Text>
            <Text style={styles.value}>{booking.id}</Text>
            <Text style={[styles.label, { marginTop: spacing.sm }]}>Amount</Text>
            <Text style={styles.value}>
              {formatPrice(booking.amount_cents, booking.currency)}
            </Text>
            <Text style={[styles.label, { marginTop: spacing.sm }]}>Status</Text>
            <Text style={styles.value}>{booking.status}</Text>
          </View>
        )}

        {isPaid && (
          <Text style={styles.successCopy}>
            Confirmation email sent to {booking?.customer_email}. I'll be in touch within 24
            hours to schedule.
          </Text>
        )}
        {isFailed && (
          <Text style={styles.failedCopy}>
            Your card was charged. If you see a charge, please email me directly so we can
            reconcile.
          </Text>
        )}
        {!polling && !booking && (
          <Text style={styles.failedCopy}>
            Could not confirm with the server. Please contact support if your card was charged.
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
  metaBlock: { paddingTop: spacing.md, borderTopColor: colors.border, borderTopWidth: 1 },
  label: {
    ...typography.caption,
    color: colors.muted,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  value: { ...typography.body, color: colors.primary, marginTop: spacing.xxs },
  successCopy: {
    ...typography.body,
    color: colors.secondary,
    marginTop: spacing.lg,
    textAlign: 'center',
  },
  failedCopy: {
    ...typography.body,
    color: colors.red,
    marginTop: spacing.lg,
    textAlign: 'center',
  },
});

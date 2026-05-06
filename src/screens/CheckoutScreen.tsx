import React, { useEffect, useState } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { useNavigation, useRoute, type RouteProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useStripe } from '@stripe/stripe-react-native';
import { Ionicons } from '@expo/vector-icons';

import { ScreenContainer } from '@/components/ScreenContainer';
import { SectionLabel } from '@/components/SectionLabel';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { formatPrice } from '@/utils/format';
import { colors, spacing, typography } from '@/theme';
import type { RootStackParamList } from '@/navigation/types';

type Route = RouteProp<RootStackParamList, 'Checkout'>;
type Nav = NativeStackNavigationProp<RootStackParamList>;

export function CheckoutScreen() {
  const route = useRoute<Route>();
  const navigation = useNavigation<Nav>();
  const { initPaymentSheet, presentPaymentSheet } = useStripe();

  const { bookingId, clientSecret, customerEmail, amountCents, currency, serviceTitle } =
    route.params;

  const [ready, setReady] = useState(false);
  const [initError, setInitError] = useState<string | null>(null);
  const [paying, setPaying] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const { error } = await initPaymentSheet({
        merchantDisplayName: 'Tito Agudelo',
        paymentIntentClientSecret: clientSecret,
        defaultBillingDetails: { email: customerEmail },
        applePay: { merchantCountryCode: 'US' },
        googlePay: { merchantCountryCode: 'US', testEnv: true },
        returnURL: 'titomobile://stripe-redirect',
        allowsDelayedPaymentMethods: false,
      });
      if (cancelled) return;
      if (error) setInitError(error.message);
      else setReady(true);
    })();
    return () => {
      cancelled = true;
    };
  }, [clientSecret, customerEmail, initPaymentSheet]);

  const onPay = async () => {
    if (!ready || paying) return;
    setPaying(true);
    const { error } = await presentPaymentSheet();
    setPaying(false);

    if (error) {
      if (error.code === 'Canceled') return;
      Alert.alert('Payment failed', error.message);
      return;
    }

    navigation.replace('BookingConfirmation', { bookingId });
  };

  return (
    <ScreenContainer>
      <View style={styles.header}>
        <SectionLabel label="Checkout" />
        <Text style={styles.title}>Pay securely</Text>
        <Text style={styles.subtitle}>
          Apple Pay, Google Pay, or card — handled by Stripe. Your card details never touch our
          servers.
        </Text>
      </View>

      <Card>
        <View style={styles.row}>
          <View style={{ flex: 1 }}>
            <Text style={styles.serviceTitle}>{serviceTitle}</Text>
            <Text style={styles.bookingId}>Booking {bookingId.slice(0, 14)}…</Text>
          </View>
          <Text style={styles.price}>{formatPrice(amountCents, currency)}</Text>
        </View>
      </Card>

      <Card style={{ marginTop: spacing.base }}>
        <View style={styles.lockRow}>
          <Ionicons name="lock-closed" size={20} color={colors.green} />
          <Text style={styles.lockText}>Secured by Stripe · PCI-DSS compliant</Text>
        </View>
      </Card>

      {initError && (
        <Text style={styles.errorBanner}>
          Could not start payment: {initError}
        </Text>
      )}

      <Button
        label={ready ? `Pay ${formatPrice(amountCents, currency)}` : 'Preparing…'}
        onPress={onPay}
        disabled={!ready || paying}
        loading={paying || !ready}
        fullWidth
        iconRight={<Ionicons name="card" size={16} color="#fff" />}
        style={{ marginTop: spacing.lg }}
      />

      <Text style={styles.fineprint}>
        By paying you agree to the terms of service. This is for real-world consulting services
        delivered via Zoom/email — refunds available within 24 hours of booking.
      </Text>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: { gap: spacing.sm, marginBottom: spacing.lg },
  title: { ...typography.h1, color: colors.primary, marginTop: spacing.xs },
  subtitle: { ...typography.body, color: colors.secondary },

  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  serviceTitle: { ...typography.h3, color: colors.primary },
  bookingId: {
    ...typography.caption,
    color: colors.muted,
    marginTop: spacing.xxs,
    fontFamily: 'Menlo',
  },
  price: { ...typography.h2, color: colors.accentLight },

  lockRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  lockText: { ...typography.bodySm, color: colors.secondary },

  errorBanner: {
    ...typography.bodySm,
    color: colors.red,
    marginTop: spacing.base,
    textAlign: 'center',
  },
  fineprint: {
    ...typography.caption,
    color: colors.muted,
    marginTop: spacing.lg,
    textAlign: 'center',
    lineHeight: 18,
  },
});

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

type Route = RouteProp<RootStackParamList, 'DonationCheckout'>;
type Nav = NativeStackNavigationProp<RootStackParamList>;

export function DonationCheckoutScreen() {
  const route = useRoute<Route>();
  const navigation = useNavigation<Nav>();
  const { initPaymentSheet, presentPaymentSheet } = useStripe();
  const { donationId, clientSecret, amountCents, currency } = route.params;

  const [ready, setReady] = useState(false);
  const [initError, setInitError] = useState<string | null>(null);
  const [paying, setPaying] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const { error } = await initPaymentSheet({
        merchantDisplayName: 'Tito Agudelo',
        paymentIntentClientSecret: clientSecret,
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
  }, [clientSecret, initPaymentSheet]);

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
    navigation.replace('DonationConfirmation', { donationId, amountCents, currency });
  };

  return (
    <ScreenContainer>
      <View style={styles.header}>
        <SectionLabel label="Donation" />
        <Text style={styles.title}>Confirm donation</Text>
      </View>

      <Card>
        <Text style={styles.amount}>{formatPrice(amountCents, currency)}</Text>
        <Text style={styles.id}>Receipt {donationId.slice(0, 14)}…</Text>
      </Card>

      <Card style={{ marginTop: spacing.base }}>
        <View style={styles.lockRow}>
          <Ionicons name="lock-closed" size={20} color={colors.green} />
          <Text style={styles.lockText}>Secured by Stripe</Text>
        </View>
      </Card>

      {initError && (
        <Text style={styles.errorBanner}>Could not start payment: {initError}</Text>
      )}

      <Button
        label={ready ? `Donate ${formatPrice(amountCents, currency)}` : 'Preparing…'}
        onPress={onPay}
        disabled={!ready || paying}
        loading={paying || !ready}
        fullWidth
        iconRight={<Ionicons name="heart" size={16} color="#fff" />}
        style={{ marginTop: spacing.lg }}
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: { gap: spacing.sm, marginBottom: spacing.lg },
  title: { ...typography.h1, color: colors.primary, marginTop: spacing.xs },
  amount: { ...typography.display, color: colors.accentLight },
  id: {
    ...typography.caption,
    color: colors.muted,
    fontFamily: 'Menlo',
    marginTop: spacing.xs,
  },
  lockRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  lockText: { ...typography.bodySm, color: colors.secondary },
  errorBanner: {
    ...typography.bodySm,
    color: colors.red,
    marginTop: spacing.base,
    textAlign: 'center',
  },
});

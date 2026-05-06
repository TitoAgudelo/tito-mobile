import React, { useMemo, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import { ScreenContainer } from '@/components/ScreenContainer';
import { SectionLabel } from '@/components/SectionLabel';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { createDonation } from '@/services/donationsApi';
import { formatPrice } from '@/utils/format';
import { colors, radius, spacing, typography } from '@/theme';
import type { RootStackParamList } from '@/navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

const PRESETS = [500, 1500, 5000, 10000];
const MIN_CENTS = 200;

export function DonateScreen() {
  const navigation = useNavigation<Nav>();
  const [presetIndex, setPresetIndex] = useState(1);
  const [customCents, setCustomCents] = useState<string>('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const amountCents = useMemo(() => {
    if (customCents) {
      const parsed = Math.round(parseFloat(customCents) * 100);
      return Number.isFinite(parsed) ? parsed : 0;
    }
    return PRESETS[presetIndex] ?? 0;
  }, [customCents, presetIndex]);

  const validAmount = amountCents >= MIN_CENTS;

  const onContinue = async () => {
    if (!validAmount || submitting) return;
    setSubmitting(true);
    setSubmitError(null);
    try {
      const result = await createDonation({
        amount_cents: amountCents,
        donor_name: name.trim() || null,
        donor_email: email.trim() ? email.trim().toLowerCase() : null,
        message: message.trim() || null,
      });
      navigation.replace('DonationCheckout', {
        donationId: result.donation.id,
        clientSecret: result.payment_intent_client_secret,
        amountCents: result.donation.amount_cents,
        currency: result.donation.currency,
      });
    } catch (err) {
      setSubmitError((err as Error).message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <ScreenContainer>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={80}
      >
        <View style={styles.header}>
          <SectionLabel label="Support" />
          <Text style={styles.title}>Buy me a coffee</Text>
          <Text style={styles.subtitle}>
            If my open-source work, writing or talks helped you, here's a way to say thanks.
            One-time, secure, no account needed.
          </Text>
        </View>

        <Card>
          <Text style={styles.sectionTitle}>Choose an amount</Text>
          <View style={styles.presetRow}>
            {PRESETS.map((cents, idx) => {
              const active = !customCents && idx === presetIndex;
              return (
                <Button
                  key={cents}
                  label={formatPrice(cents, 'usd')}
                  variant={active ? 'primary' : 'outline'}
                  onPress={() => {
                    setPresetIndex(idx);
                    setCustomCents('');
                  }}
                  style={styles.presetBtn}
                />
              );
            })}
          </View>

          <Text style={[styles.fieldLabel, { marginTop: spacing.lg }]}>Custom amount (USD)</Text>
          <TextInput
            value={customCents}
            onChangeText={setCustomCents}
            placeholder="e.g. 25"
            placeholderTextColor={colors.muted}
            style={styles.input}
            keyboardType="decimal-pad"
            accessibilityLabel="Custom donation amount"
          />
        </Card>

        <Card style={{ marginTop: spacing.base }}>
          <Text style={styles.sectionTitle}>About you (optional)</Text>
          <Text style={styles.fieldLabel}>Name</Text>
          <TextInput
            value={name}
            onChangeText={setName}
            placeholder="Anonymous"
            placeholderTextColor={colors.muted}
            style={styles.input}
            autoCapitalize="words"
          />
          <Text style={[styles.fieldLabel, { marginTop: spacing.base }]}>Email</Text>
          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder="for a receipt"
            placeholderTextColor={colors.muted}
            style={styles.input}
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <Text style={[styles.fieldLabel, { marginTop: spacing.base }]}>Message</Text>
          <TextInput
            value={message}
            onChangeText={setMessage}
            placeholder="Optional note to Tito"
            placeholderTextColor={colors.muted}
            style={[styles.input, { minHeight: 80 }]}
            multiline
            numberOfLines={3}
            textAlignVertical="top"
          />
        </Card>

        {submitError && <Text style={styles.errorBanner}>{submitError}</Text>}

        <Button
          label={
            validAmount
              ? `Donate ${formatPrice(amountCents, 'usd')}`
              : `Minimum ${formatPrice(MIN_CENTS, 'usd')}`
          }
          onPress={onContinue}
          loading={submitting}
          disabled={!validAmount || submitting}
          fullWidth
          iconRight={<Ionicons name="heart" size={16} color="#fff" />}
          style={{ marginTop: spacing.lg }}
        />
      </KeyboardAvoidingView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: { gap: spacing.sm, marginBottom: spacing.lg },
  title: { ...typography.h1, color: colors.primary, marginTop: spacing.xs },
  subtitle: { ...typography.body, color: colors.secondary },

  sectionTitle: { ...typography.h3, color: colors.primary, marginBottom: spacing.md },

  presetRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  presetBtn: { flexBasis: '48%', flexGrow: 1 },

  fieldLabel: {
    ...typography.caption,
    color: colors.secondary,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: spacing.xs,
  },
  input: {
    ...typography.body,
    color: colors.primary,
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.base,
    paddingVertical: spacing.md,
  },
  errorBanner: {
    ...typography.bodySm,
    color: colors.red,
    marginTop: spacing.sm,
    textAlign: 'center',
  },
});

import React, { useLayoutEffect, useMemo, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
} from 'react-native';
import { useNavigation, useRoute, type RouteProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import { ScreenContainer } from '@/components/ScreenContainer';
import { SectionLabel } from '@/components/SectionLabel';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { Loading } from '@/components/Loading';
import { ErrorView } from '@/components/ErrorView';
import { SlotPicker } from '@/components/SlotPicker';
import { useAsync } from '@/hooks/useAsync';
import { fetchService, type Service } from '@/services/servicesApi';
import { createBooking } from '@/services/bookingsService';
import { fetchAvailability, type AvailabilityResponse } from '@/services/availabilityApi';
import { useRecentBookings } from '@/store/recentBookings';
import { formatDuration, formatPrice } from '@/utils/format';
import { colors, radius, spacing, typography } from '@/theme';
import type { RootStackParamList } from '@/navigation/types';

type Route = RouteProp<RootStackParamList, 'Booking'>;
type Nav = NativeStackNavigationProp<RootStackParamList>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function BookingScreen() {
  const route = useRoute<Route>();
  const navigation = useNavigation<Nav>();
  const { serviceId, draft } = route.params;

  const { status, data, error, run } = useAsync<Service>(
    (signal) => fetchService(serviceId, signal),
    [serviceId],
  );
  const availability = useAsync<AvailabilityResponse>(
    (signal) => fetchAvailability(14, signal),
    [serviceId],
  );

  const [name, setName] = useState(draft?.name ?? '');
  const [email, setEmail] = useState(draft?.email ?? '');
  const [notes, setNotes] = useState(draft?.notes ?? '');
  const [slot, setSlot] = useState<string | null>(draft?.requestedSlot ?? null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const addRecent = useRecentBookings((s) => s.add);

  useLayoutEffect(() => {
    navigation.setOptions({ title: data?.title ? 'Booking' : 'Booking' });
  }, [navigation, data?.title]);

  const errors = useMemo(() => {
    const e: { name?: string; email?: string } = {};
    if (!name.trim()) e.name = 'Required';
    if (!email.trim()) e.email = 'Required';
    else if (!EMAIL_RE.test(email.trim())) e.email = 'Enter a valid email';
    return e;
  }, [name, email]);

  const canSubmit = !submitting && Object.keys(errors).length === 0 && !!data;

  const onContinue = async () => {
    if (!canSubmit || !data) return;
    setSubmitting(true);
    setSubmitError(null);
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
      const result = await createBooking({
        service_id: data.id,
        customer_name: name.trim(),
        customer_email: email.trim().toLowerCase(),
        customer_notes: notes.trim() || null,
        timezone: tz,
        requested_slot: slot,
      });
      await addRecent({
        id: result.booking.id,
        serviceTitle: data.title,
        amountCents: result.booking.amount_cents,
        currency: result.booking.currency,
        createdAt: result.booking.created_at,
      });
      navigation.replace('Checkout', {
        bookingId: result.booking.id,
        clientSecret: result.payment_intent_client_secret,
        publishableKey: result.publishable_key,
        customerEmail: result.customer_email,
        amountCents: result.booking.amount_cents,
        currency: result.booking.currency,
        serviceTitle: data.title,
      });
    } catch (err) {
      setSubmitError((err as Error).message);
    } finally {
      setSubmitting(false);
    }
  };

  if (status === 'loading') return <Loading label="Loading service…" />;
  if (status === 'error' || !data) {
    return <ErrorView message={error?.message ?? 'Could not load service.'} onRetry={run} />;
  }

  const requiresSlot = data.duration_minutes != null;

  return (
    <ScreenContainer>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={80}
      >
        <View style={styles.header}>
          <SectionLabel label={data.kind.toUpperCase()} />
          <Text style={styles.title}>{data.title}</Text>
          <Text style={styles.summary}>{data.summary}</Text>
        </View>

        <Card style={styles.priceCard}>
          <View style={styles.priceRow}>
            <Text style={styles.priceValue}>{formatPrice(data.price_cents, data.currency)}</Text>
            {formatDuration(data.duration_minutes) && (
              <Text style={styles.priceDuration}>{formatDuration(data.duration_minutes)}</Text>
            )}
          </View>
          <Text style={styles.description}>{data.description}</Text>
          <View style={styles.deliverables}>
            {data.deliverables.map((d) => (
              <View key={d} style={styles.deliverableItem}>
                <Ionicons name="checkmark-circle" size={16} color={colors.green} />
                <Text style={styles.deliverableText}>{d}</Text>
              </View>
            ))}
          </View>
        </Card>

        {requiresSlot && (
          <Card style={{ marginBottom: spacing.base }}>
            <Text style={styles.sectionTitle}>Pick a time</Text>
            <SlotPicker
              slots={availability.data?.slots ?? []}
              timezone={availability.data?.timezone ?? 'UTC'}
              selected={slot}
              onSelect={setSlot}
              loading={availability.status === 'loading'}
            />
          </Card>
        )}

        <Card>
          <Text style={styles.sectionTitle}>Your details</Text>
          <Field
            label="Full name"
            value={name}
            onChangeText={setName}
            error={errors.name}
            autoCapitalize="words"
            autoComplete="name"
            textContentType="name"
          />
          <Field
            label="Email"
            value={email}
            onChangeText={setEmail}
            error={errors.email}
            autoCapitalize="none"
            keyboardType="email-address"
            autoComplete="email"
            textContentType="emailAddress"
          />
          <Field
            label="Notes (optional)"
            value={notes}
            onChangeText={setNotes}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
            style={{ minHeight: 100 }}
            placeholder="What do you want to cover?"
          />

          {submitError && <Text style={styles.errorBanner}>{submitError}</Text>}

          <Button
            label={`Continue · ${formatPrice(data.price_cents, data.currency)}`}
            onPress={onContinue}
            loading={submitting}
            disabled={!canSubmit}
            iconRight={<Ionicons name="arrow-forward" size={16} color="#fff" />}
            fullWidth
            style={{ marginTop: spacing.base }}
          />
        </Card>
      </KeyboardAvoidingView>
    </ScreenContainer>
  );
}

interface FieldProps extends TextInputProps {
  label: string;
  error?: string;
}

function Field({ label, error, style, ...rest }: FieldProps) {
  return (
    <View style={styles.field}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <TextInput
        {...rest}
        placeholderTextColor={colors.muted}
        style={[styles.input, error ? styles.inputError : null, style]}
        accessibilityLabel={label}
      />
      {error && <Text style={styles.fieldError}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  header: { gap: spacing.sm, marginBottom: spacing.lg },
  title: { ...typography.h1, color: colors.primary, marginTop: spacing.xs },
  summary: { ...typography.body, color: colors.secondary },

  priceCard: { marginBottom: spacing.base },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  priceValue: { ...typography.h1, color: colors.accentLight },
  priceDuration: { ...typography.body, color: colors.secondary },
  description: { ...typography.body, color: colors.secondary, marginBottom: spacing.md },
  deliverables: { gap: spacing.xs, marginTop: spacing.sm },
  deliverableItem: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  deliverableText: { ...typography.bodySm, color: colors.secondary, flex: 1 },

  sectionTitle: { ...typography.h3, color: colors.primary, marginBottom: spacing.md },

  field: { gap: spacing.xs, marginBottom: spacing.base },
  fieldLabel: {
    ...typography.caption,
    color: colors.secondary,
    textTransform: 'uppercase',
    letterSpacing: 1,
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
  inputError: { borderColor: colors.red },
  fieldError: { ...typography.caption, color: colors.red },
  errorBanner: { ...typography.bodySm, color: colors.red, marginTop: spacing.sm },
});

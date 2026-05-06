import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { ScreenContainer } from '@/components/ScreenContainer';
import { SectionLabel } from '@/components/SectionLabel';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { useRecentBookings, type RecentBooking } from '@/store/recentBookings';
import { formatPrice } from '@/utils/format';
import { colors, spacing, typography } from '@/theme';
import type { RootStackParamList } from '@/navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

export function MyBookingsScreen() {
  const navigation = useNavigation<Nav>();
  const { items, hydrated, hydrate, remove, clear } = useRecentBookings();

  useEffect(() => {
    if (!hydrated) hydrate();
  }, [hydrated, hydrate]);

  return (
    <ScreenContainer>
      <View style={styles.header}>
        <SectionLabel label="My Bookings" />
        <Text style={styles.title}>Recent bookings</Text>
        <Text style={styles.subtitle}>
          Stored on this device. Tap any to check status. Need to cancel? Email me.
        </Text>
      </View>

      {items.length === 0 && (
        <Card>
          <View style={styles.emptyRow}>
            <Ionicons name="calendar-outline" size={28} color={colors.secondary} />
            <View style={{ flex: 1 }}>
              <Text style={styles.emptyTitle}>Nothing yet</Text>
              <Text style={styles.emptyBody}>Book a service to see it here.</Text>
            </View>
          </View>
          <Button
            label="See services"
            variant="outline"
            onPress={() => navigation.navigate('Tabs', { screen: 'Services' })}
            fullWidth
            style={{ marginTop: spacing.base }}
          />
        </Card>
      )}

      <View style={styles.list}>
        {items.map((b) => (
          <BookingRow
            key={b.id}
            booking={b}
            onPress={() =>
              navigation.navigate('BookingConfirmation', { bookingId: b.id })
            }
            onForget={() => remove(b.id)}
          />
        ))}
      </View>

      {items.length > 0 && (
        <Button
          label="Clear all"
          variant="ghost"
          onPress={clear}
          style={{ marginTop: spacing.lg }}
        />
      )}
    </ScreenContainer>
  );
}

function BookingRow({
  booking,
  onPress,
  onForget,
}: {
  booking: RecentBooking;
  onPress: () => void;
  onForget: () => void;
}) {
  return (
    <Card onPress={onPress}>
      <View style={styles.row}>
        <View style={{ flex: 1 }}>
          <Text style={styles.rowTitle} numberOfLines={1}>
            {booking.serviceTitle}
          </Text>
          <Text style={styles.rowMeta}>
            {formatPrice(booking.amountCents, booking.currency)} ·{' '}
            {new Date(booking.createdAt).toLocaleDateString()}
          </Text>
          <Text style={styles.rowId} numberOfLines={1}>
            {booking.id}
          </Text>
        </View>
        <Button label="Forget" variant="ghost" onPress={onForget} />
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  header: { gap: spacing.sm, marginBottom: spacing.lg },
  title: { ...typography.h1, color: colors.primary, marginTop: spacing.xs },
  subtitle: { ...typography.body, color: colors.secondary },

  list: { gap: spacing.base },

  emptyRow: { flexDirection: 'row', gap: spacing.base, alignItems: 'center' },
  emptyTitle: { ...typography.h3, color: colors.primary },
  emptyBody: { ...typography.bodySm, color: colors.secondary, marginTop: spacing.xs },

  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  rowTitle: { ...typography.h3, color: colors.primary },
  rowMeta: { ...typography.bodySm, color: colors.secondary, marginTop: spacing.xs },
  rowId: { ...typography.caption, color: colors.muted, fontFamily: 'Menlo', marginTop: spacing.xxs },
});

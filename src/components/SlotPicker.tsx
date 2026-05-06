import React, { useMemo } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { colors, radius, spacing, typography } from '@/theme';
import type { AvailabilitySlot } from '@/services/availabilityApi';

type Props = {
  slots: AvailabilitySlot[];
  timezone: string;
  selected: string | null;
  onSelect: (iso: string) => void;
  loading?: boolean;
};

/** Horizontal slot picker grouped by day. Renders ISO datetimes in user-locale. */
export function SlotPicker({ slots, timezone, selected, onSelect, loading }: Props) {
  const grouped = useMemo(() => groupByDay(slots), [slots]);

  if (loading) {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyText}>Loading availability…</Text>
      </View>
    );
  }
  if (!slots.length) {
    return (
      <View style={styles.empty}>
        <Ionicons name="calendar-outline" size={20} color={colors.secondary} />
        <Text style={styles.emptyText}>No slots available in the next 14 days.</Text>
      </View>
    );
  }

  return (
    <View style={{ gap: spacing.base }}>
      <Text style={styles.tzLabel}>Times shown in your local timezone · scheduling tz: {timezone}</Text>
      {grouped.map((group) => (
        <View key={group.dayKey}>
          <Text style={styles.dayHeader}>{group.dayLabel}</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.slotsRow}
          >
            {group.slots.map((s) => {
              const active = selected === s.start;
              return (
                <TouchableOpacity
                  key={s.start}
                  onPress={() => onSelect(s.start)}
                  accessibilityRole="button"
                  accessibilityState={{ selected: active }}
                  style={[styles.slot, active && styles.slotActive]}
                >
                  <Text style={[styles.slotText, active && styles.slotTextActive]}>
                    {formatTime(s.start)}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>
      ))}
    </View>
  );
}

type DayGroup = {
  dayKey: string;
  dayLabel: string;
  slots: AvailabilitySlot[];
};

function groupByDay(slots: AvailabilitySlot[]): DayGroup[] {
  const map = new Map<string, DayGroup>();
  for (const s of slots) {
    const date = new Date(s.start);
    const dayKey = date.toLocaleDateString(undefined, { year: 'numeric', month: '2-digit', day: '2-digit' });
    if (!map.has(dayKey)) {
      map.set(dayKey, {
        dayKey,
        dayLabel: date.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' }),
        slots: [],
      });
    }
    map.get(dayKey)!.slots.push(s);
  }
  return Array.from(map.values());
}

function formatTime(iso: string): string {
  return new Date(iso).toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });
}

const styles = StyleSheet.create({
  empty: {
    alignItems: 'center',
    paddingVertical: spacing.lg,
    gap: spacing.sm,
  },
  emptyText: { ...typography.bodySm, color: colors.secondary },

  tzLabel: { ...typography.caption, color: colors.muted },
  dayHeader: {
    ...typography.monoLabel,
    color: colors.accentLight,
    textTransform: 'uppercase',
    marginBottom: spacing.sm,
  },
  slotsRow: { gap: spacing.sm, paddingRight: spacing.lg },
  slot: {
    paddingHorizontal: spacing.base,
    paddingVertical: spacing.sm,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.elevated,
  },
  slotActive: { backgroundColor: colors.accent, borderColor: colors.accent },
  slotText: { ...typography.bodySm, color: colors.primary },
  slotTextActive: { color: '#fff', fontWeight: '700' },
});

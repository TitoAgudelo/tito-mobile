import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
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
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Loading } from '@/components/Loading';
import { agentChat, type AgentBookingDraft, type AgentChatMessage } from '@/services/agentApi';
import { colors, radius, spacing, typography } from '@/theme';
import type { RootStackParamList } from '@/navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

const SUGGESTIONS = [
  'Which service is best for an architecture review?',
  'Can I book a 60-min call this week?',
  'How does the MVP package work?',
];

export function BookingAssistantScreen() {
  const navigation = useNavigation<Nav>();
  const [history, setHistory] = useState<AgentChatMessage[]>([]);
  const [draft, setDraft] = useState<AgentBookingDraft | null>(null);
  const [input, setInput] = useState('');
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const send = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || pending) return;
    setError(null);
    const next: AgentChatMessage[] = [...history, { role: 'user', content: trimmed }];
    setHistory(next);
    setInput('');
    setPending(true);
    try {
      const res = await agentChat(next);
      setHistory([...next, { role: 'assistant', content: res.reply }]);
      if (res.booking_draft) setDraft(res.booking_draft);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setPending(false);
    }
  };

  const useDraft = () => {
    if (!draft) return;
    navigation.navigate('Booking', {
      serviceId: draft.service_id,
      draft: {
        requestedSlot: draft.requested_slot ?? null,
        notes: draft.suggested_message ?? '',
      },
    });
  };

  return (
    <ScreenContainer scroll={false}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <View style={styles.header}>
          <SectionLabel label="Booking Assistant" />
          <Text style={styles.title}>Ask me anything</Text>
          <Text style={styles.subtitle}>
            I can suggest the right service, find available slots, and pre-fill your booking.
          </Text>
        </View>

        <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingBottom: spacing.lg }}>
          {history.length === 0 && (
            <View style={styles.suggestions}>
              <Text style={styles.suggestionsLabel}>Try asking</Text>
              {SUGGESTIONS.map((s) => (
                <Button
                  key={s}
                  label={s}
                  variant="outline"
                  onPress={() => send(s)}
                  style={{ alignSelf: 'flex-start' }}
                />
              ))}
            </View>
          )}

          {history.map((m, i) => (
            <Card
              key={i}
              padded
              bordered={m.role === 'assistant'}
              style={m.role === 'user' ? { ...styles.message, ...styles.userMessage } : styles.message}
            >
              <Text style={styles.role}>{m.role === 'user' ? 'You' : 'Assistant'}</Text>
              <Text style={styles.content}>{m.content}</Text>
            </Card>
          ))}

          {pending && <Loading label="Thinking…" />}
          {error && <Text style={styles.errorBanner}>{error}</Text>}

          {draft && (
            <Card style={{ marginTop: spacing.base }}>
              <Text style={styles.draftLabel}>Suggested booking</Text>
              <Text style={styles.draftBody}>
                Service: <Text style={styles.draftMono}>{draft.service_id}</Text>
                {draft.requested_slot ? `\nSlot: ${draft.requested_slot}` : ''}
              </Text>
              <Button
                label="Use this booking"
                onPress={useDraft}
                fullWidth
                iconRight={<Ionicons name="arrow-forward" size={16} color="#fff" />}
                style={{ marginTop: spacing.base }}
              />
            </Card>
          )}
        </ScrollView>

        <View style={styles.inputRow}>
          <TextInput
            value={input}
            onChangeText={setInput}
            placeholder="Type a message…"
            placeholderTextColor={colors.muted}
            style={styles.input}
            onSubmitEditing={() => send(input)}
            returnKeyType="send"
          />
          <Button
            label="Send"
            onPress={() => send(input)}
            disabled={!input.trim() || pending}
            loading={pending}
            iconRight={<Ionicons name="arrow-up" size={16} color="#fff" />}
          />
        </View>
      </KeyboardAvoidingView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: { gap: spacing.sm, marginBottom: spacing.lg },
  title: { ...typography.h1, color: colors.primary, marginTop: spacing.xs },
  subtitle: { ...typography.body, color: colors.secondary },

  suggestions: { gap: spacing.md, marginBottom: spacing.lg },
  suggestionsLabel: {
    ...typography.monoLabel,
    color: colors.secondary,
    textTransform: 'uppercase',
  },

  message: { marginBottom: spacing.sm },
  userMessage: { backgroundColor: colors.elevated },
  assistantMessage: {},
  role: {
    ...typography.monoLabel,
    color: colors.accentLight,
    textTransform: 'uppercase',
    marginBottom: spacing.xs,
  },
  content: { ...typography.body, color: colors.primary },

  draftLabel: {
    ...typography.monoLabel,
    color: colors.green,
    textTransform: 'uppercase',
    marginBottom: spacing.xs,
  },
  draftBody: { ...typography.body, color: colors.secondary },
  draftMono: { fontFamily: 'Menlo', color: colors.primary },

  errorBanner: { ...typography.bodySm, color: colors.red, marginTop: spacing.sm },

  inputRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    alignItems: 'center',
    paddingTop: spacing.sm,
  },
  input: {
    ...typography.body,
    flex: 1,
    color: colors.primary,
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.base,
    paddingVertical: spacing.md,
  },
});

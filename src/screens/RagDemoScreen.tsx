import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { ScreenContainer } from '@/components/ScreenContainer';
import { SectionLabel } from '@/components/SectionLabel';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Loading } from '@/components/Loading';
import { ErrorView } from '@/components/ErrorView';
import { useRagStore } from '@/store/ragStore';
import { colors, radius, spacing, typography } from '@/theme';

const SUGGESTIONS = [
  'What does Tito specialize in?',
  'Show me his experience with AI',
  'Which projects involved real-time systems?',
];

export function RagDemoScreen() {
  const [input, setInput] = useState('');
  const { history, status, error, ask, clear } = useRagStore();

  const submit = async () => {
    const q = input.trim();
    if (!q) return;
    setInput('');
    await ask(q);
  };

  return (
    <ScreenContainer scroll={false}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <View style={styles.header}>
          <SectionLabel label="RAG Demo" />
          <Text style={styles.title}>Ask about my work</Text>
          <Text style={styles.subtitle}>
            Powered by retrieval-augmented generation over my portfolio content.
          </Text>
        </View>

        <View style={{ flex: 1 }}>
          {history.length === 0 && (
            <View style={styles.suggestions}>
              <Text style={styles.suggestionsLabel}>Try asking</Text>
              {SUGGESTIONS.map((s) => (
                <Button
                  key={s}
                  label={s}
                  variant="outline"
                  onPress={() => ask(s)}
                  style={{ alignSelf: 'flex-start' }}
                />
              ))}
            </View>
          )}

          {history.map((m) => (
            <View key={m.id} style={styles.message}>
              <Card padded style={styles.questionCard} bordered={false}>
                <Text style={styles.questionText}>{m.question}</Text>
              </Card>
              {m.answer ? (
                <Card>
                  <View style={styles.answerHeader}>
                    <Ionicons name="sparkles" size={16} color={colors.accentLight} />
                    <Text style={styles.answerLabel}>Answer</Text>
                  </View>
                  <Text style={styles.answerText}>{m.answer.answer}</Text>
                  {m.answer.sources && m.answer.sources.length > 0 && (
                    <View style={styles.sources}>
                      <Text style={styles.sourcesLabel}>Sources</Text>
                      {m.answer.sources.map((s, i) => (
                        <Text key={i} style={styles.source} numberOfLines={2}>
                          • {s.title}
                        </Text>
                      ))}
                    </View>
                  )}
                </Card>
              ) : (
                <Loading label="Thinking…" />
              )}
            </View>
          ))}

          {status === 'error' && (
            <ErrorView message={error ?? 'Something went wrong.'} onRetry={() => ask(history.at(-1)?.question ?? '')} />
          )}
        </View>

        <View style={styles.inputRow}>
          <TextInput
            value={input}
            onChangeText={setInput}
            placeholder="Ask anything…"
            placeholderTextColor={colors.muted}
            style={styles.input}
            onSubmitEditing={submit}
            returnKeyType="send"
            accessibilityLabel="Question input"
          />
          <Button
            label="Send"
            onPress={submit}
            disabled={!input.trim() || status === 'loading'}
            loading={status === 'loading'}
            iconRight={<Ionicons name="arrow-up" size={16} color="#fff" />}
          />
        </View>

        {history.length > 0 && (
          <Button label="Clear conversation" variant="ghost" onPress={clear} />
        )}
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

  message: { gap: spacing.sm, marginBottom: spacing.base },
  questionCard: { backgroundColor: colors.elevated },
  questionText: { ...typography.body, color: colors.primary },

  answerHeader: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs, marginBottom: spacing.xs },
  answerLabel: {
    ...typography.monoLabel,
    color: colors.accentLight,
    textTransform: 'uppercase',
  },
  answerText: { ...typography.body, color: colors.secondary },

  sources: { marginTop: spacing.md, gap: spacing.xxs },
  sourcesLabel: {
    ...typography.caption,
    color: colors.muted,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  source: { ...typography.bodySm, color: colors.secondary },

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

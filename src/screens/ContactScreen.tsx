import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { ScreenContainer } from '@/components/ScreenContainer';
import { SectionLabel } from '@/components/SectionLabel';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { useContactStore } from '@/store/contactStore';
import { isValid, validateContact, type ValidationErrors } from '@/utils/validation';
import { openExternal, sendEmail, SOCIAL } from '@/utils/linking';
import { colors, radius, spacing, typography } from '@/theme';

export function ContactScreen() {
  const { form, status, error, setField, submit, reset } = useContactStore();
  const [errors, setErrors] = useState<ValidationErrors>({});

  const onSubmit = async () => {
    const next = validateContact(form);
    setErrors(next);
    if (!isValid(next)) return;
    await submit();
  };

  return (
    <ScreenContainer>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={80}
      >
        <View style={styles.header}>
          <SectionLabel label="Contact" />
          <Text style={styles.title}>Let's build something</Text>
          <Text style={styles.subtitle}>
            Have a project in mind, want to collaborate, or just say hi?
          </Text>
        </View>

        {status === 'success' ? (
          <Card>
            <View style={styles.successHeader}>
              <Ionicons name="checkmark-circle" size={28} color={colors.green} />
              <Text style={styles.successTitle}>Message sent</Text>
            </View>
            <Text style={styles.body}>Thanks — I'll get back to you shortly.</Text>
            <Button label="Send another" variant="outline" onPress={reset} style={{ marginTop: spacing.base }} />
          </Card>
        ) : (
          <Card>
            <Field
              label="Name"
              value={form.name}
              onChangeText={(v) => setField('name', v)}
              error={errors.name}
              autoCapitalize="words"
              autoComplete="name"
              textContentType="name"
            />
            <Field
              label="Email"
              value={form.email}
              onChangeText={(v) => setField('email', v)}
              error={errors.email}
              autoCapitalize="none"
              keyboardType="email-address"
              autoComplete="email"
              textContentType="emailAddress"
            />
            <Field
              label="Subject"
              value={form.subject}
              onChangeText={(v) => setField('subject', v)}
              error={errors.subject}
            />
            <Field
              label="Message"
              value={form.message}
              onChangeText={(v) => setField('message', v)}
              error={errors.message}
              multiline
              numberOfLines={5}
              textAlignVertical="top"
              style={{ minHeight: 120 }}
            />

            {status === 'error' && (
              <Text style={styles.errorBanner}>{error ?? 'Could not send message.'}</Text>
            )}

            <Button
              label="Send Message"
              onPress={onSubmit}
              loading={status === 'submitting'}
              fullWidth
              iconRight={<Ionicons name="send" size={16} color="#fff" />}
              style={{ marginTop: spacing.md }}
            />
          </Card>
        )}

        <View style={styles.altRow}>
          <Button
            label="Email"
            variant="outline"
            onPress={() => sendEmail(SOCIAL.email, 'Hello Tito')}
            iconLeft={<Ionicons name="mail-outline" size={18} color={colors.primary} />}
          />
          <Button
            label="GitHub"
            variant="outline"
            onPress={() => openExternal(SOCIAL.github)}
            iconLeft={<Ionicons name="logo-github" size={18} color={colors.primary} />}
          />
          <Button
            label="LinkedIn"
            variant="outline"
            onPress={() => openExternal(SOCIAL.linkedin)}
            iconLeft={<Ionicons name="logo-linkedin" size={18} color={colors.primary} />}
          />
        </View>
      </KeyboardAvoidingView>
    </ScreenContainer>
  );
}

type FieldProps = TextInputProps & { label: string; error?: string };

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
  subtitle: { ...typography.body, color: colors.secondary },
  body: { ...typography.body, color: colors.secondary, marginTop: spacing.sm },

  successHeader: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  successTitle: { ...typography.h2, color: colors.primary },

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
  errorBanner: {
    ...typography.bodySm,
    color: colors.red,
    marginTop: spacing.sm,
  },

  altRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginTop: spacing.lg,
  },
});

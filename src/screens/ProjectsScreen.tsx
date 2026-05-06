import React, { useCallback, useMemo, useState } from 'react';
import { RefreshControl, StyleSheet, Text, TextInput, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { ScreenContainer } from '@/components/ScreenContainer';
import { SectionLabel } from '@/components/SectionLabel';
import { ProjectCard } from '@/components/ProjectCard';
import { Loading } from '@/components/Loading';
import { ErrorView } from '@/components/ErrorView';
import { useProjects } from '@/hooks/useProjects';
import { colors, radius, spacing, typography } from '@/theme';
import type { RootStackParamList } from '@/navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

export function ProjectsScreen() {
  const navigation = useNavigation<Nav>();
  const { status, data, error, run } = useProjects();
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return data ?? [];
    return (data ?? []).filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.stack.some((s) => s.toLowerCase().includes(q)),
    );
  }, [data, query]);

  const onPressProject = useCallback(
    (id: string) => navigation.navigate('ProjectDetail', { id }),
    [navigation],
  );

  return (
    <ScreenContainer
      refreshControl={
        <RefreshControl
          refreshing={status === 'loading'}
          onRefresh={run}
          tintColor={colors.accent}
          colors={[colors.accent]}
        />
      }
    >
      <View style={styles.header}>
        <SectionLabel label="Projects" />
        <Text style={styles.title}>Featured work</Text>
        <Text style={styles.subtitle}>
          A selection of products and platforms I've helped ship.
        </Text>
      </View>

      <TextInput
        value={query}
        onChangeText={setQuery}
        placeholder="Search by name, stack…"
        placeholderTextColor={colors.muted}
        style={styles.search}
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="search"
        accessibilityLabel="Search projects"
      />

      {status === 'loading' && !data && <Loading label="Loading projects…" />}
      {status === 'error' && !data && (
        <ErrorView message={error?.message ?? 'Could not load projects.'} onRetry={run} />
      )}

      <View style={styles.list}>
        {filtered.map((p) => (
          <ProjectCard key={p.id} project={p} onPress={() => onPressProject(p.id)} />
        ))}
        {filtered.length === 0 && status === 'success' && (
          <Text style={styles.empty}>No projects match "{query}".</Text>
        )}
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: { gap: spacing.sm, marginBottom: spacing.lg },
  title: { ...typography.h1, color: colors.primary, marginTop: spacing.xs },
  subtitle: { ...typography.body, color: colors.secondary },
  search: {
    ...typography.body,
    color: colors.primary,
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.base,
    paddingVertical: spacing.md,
    marginBottom: spacing.base,
  },
  list: { gap: spacing.base },
  empty: {
    ...typography.body,
    color: colors.secondary,
    textAlign: 'center',
    paddingVertical: spacing.xl,
  },
});

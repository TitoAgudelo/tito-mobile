import React, { useEffect, useLayoutEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useNavigation, useRoute, type RouteProp } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

import { ScreenContainer } from '@/components/ScreenContainer';
import { SectionLabel } from '@/components/SectionLabel';
import { SkillBadge } from '@/components/SkillBadge';
import { Button } from '@/components/Button';
import { Loading } from '@/components/Loading';
import { ErrorView } from '@/components/ErrorView';
import { useAsync } from '@/hooks/useAsync';
import { fetchProjectById } from '@/services/projects';
import { colors, spacing, typography } from '@/theme';
import { openExternal, SOCIAL } from '@/utils/linking';
import type { RootStackParamList } from '@/navigation/types';

type RouteP = RouteProp<RootStackParamList, 'ProjectDetail'>;

export function ProjectDetailScreen() {
  const route = useRoute<RouteP>();
  const navigation = useNavigation();
  const { id } = route.params;

  const { status, data, error, run } = useAsync((signal) => fetchProjectById(id, signal), [id]);

  useLayoutEffect(() => {
    navigation.setOptions({ title: data?.title ?? 'Project' });
  }, [navigation, data?.title]);

  useEffect(() => {
    if (status === 'success' && !data) navigation.goBack();
  }, [status, data, navigation]);

  if (status === 'loading') return <Loading label="Loading…" />;
  if (status === 'error') {
    return <ErrorView message={error?.message ?? 'Could not load project.'} onRetry={run} />;
  }
  if (!data) return null;

  return (
    <ScreenContainer>
      <View style={styles.header}>
        <SectionLabel label={data.role} />
        <Text style={styles.title}>{data.title}</Text>
        <Text style={styles.summary}>{data.summary}</Text>
      </View>

      <View style={styles.tags}>
        {data.stack.map((s) => (
          <SkillBadge key={s} name={s} />
        ))}
      </View>

      <Text style={styles.body}>{data.description}</Text>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Highlights</Text>
        <View style={{ gap: spacing.sm }}>
          {data.highlights.map((h) => (
            <View key={h} style={styles.bullet}>
              <Ionicons name="checkmark-circle" size={18} color={colors.green} />
              <Text style={styles.bulletText}>{h}</Text>
            </View>
          ))}
        </View>
      </View>

      <Button
        label="Visit website"
        variant="outline"
        onPress={() => openExternal(data.url ?? SOCIAL.website)}
        iconRight={<Ionicons name="open-outline" size={18} color={colors.primary} />}
        fullWidth
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: { gap: spacing.sm, marginBottom: spacing.lg },
  title: { ...typography.h1, color: colors.primary, marginTop: spacing.xs },
  summary: { ...typography.body, color: colors.secondary },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, marginBottom: spacing.lg },
  body: { ...typography.body, color: colors.secondary, marginBottom: spacing.xl },
  section: { gap: spacing.md, marginBottom: spacing.xl },
  sectionTitle: { ...typography.h3, color: colors.primary },
  bullet: { flexDirection: 'row', gap: spacing.sm, alignItems: 'flex-start' },
  bulletText: { ...typography.body, color: colors.secondary, flex: 1 },
});

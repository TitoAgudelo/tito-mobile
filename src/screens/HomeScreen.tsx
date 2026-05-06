import React, { useCallback } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import { ScreenContainer } from '@/components/ScreenContainer';
import { SectionLabel } from '@/components/SectionLabel';
import { GradientText } from '@/components/GradientText';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { StatTile } from '@/components/StatTile';
import { ProjectCard } from '@/components/ProjectCard';
import { Loading } from '@/components/Loading';
import { ErrorView } from '@/components/ErrorView';

import { useProjects } from '@/hooks/useProjects';
import { PROFILE } from '@/data/content';
import { colors, spacing, typography } from '@/theme';
import { openExternal, SOCIAL } from '@/utils/linking';
import type { RootStackParamList, TabParamList } from '@/navigation/types';

type Nav = BottomTabNavigationProp<TabParamList> & NativeStackNavigationProp<RootStackParamList>;

export function HomeScreen() {
  const navigation = useNavigation<Nav>();
  const { status, data, error, run } = useProjects();

  const goContact = useCallback(() => navigation.navigate('Contact'), [navigation]);
  const goProjects = useCallback(() => navigation.navigate('Projects'), [navigation]);
  const goServices = useCallback(() => navigation.navigate('Services'), [navigation]);
  const goAbout = useCallback(
    () => navigation.getParent()?.navigate('About'),
    [navigation],
  );

  return (
    <ScreenContainer showAccentBackdrop>
      <View style={styles.hero}>
        <SectionLabel label="Available for Hire" />
        <Text style={styles.title}>Hi, I'm</Text>
        <GradientText style={styles.titleAccent}>Tito</GradientText>
        <Text style={styles.title}>{PROFILE.role}.</Text>
        <Text style={styles.subtitle}>{PROFILE.tagline}</Text>
        <Text style={styles.focus}>{PROFILE.focus}</Text>

        <View style={styles.ctaRow}>
          <Button
            label="Hire me"
            onPress={goServices}
            iconRight={<Ionicons name="arrow-forward" size={18} color="#fff" />}
          />
          <Button
            label="About"
            variant="outline"
            onPress={goAbout}
            iconRight={<Ionicons name="person-outline" size={18} color={colors.primary} />}
          />
        </View>

        <View style={styles.stats}>
          {PROFILE.stats.map((s) => (
            <StatTile key={s.label} value={s.value} label={s.label} />
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <SectionLabel label="Featured Work" />
          <Button label="See all" variant="ghost" onPress={goProjects} />
        </View>

        {status === 'loading' && <Loading label="Loading projects…" />}
        {status === 'error' && (
          <ErrorView message={error?.message ?? 'Could not load projects.'} onRetry={run} />
        )}
        {status === 'success' && (
          <View style={styles.list}>
            {(data ?? []).slice(0, 3).map((p) => (
              <ProjectCard
                key={p.id}
                project={p}
                onPress={() => navigation.getParent()?.navigate('ProjectDetail', { id: p.id })}
              />
            ))}
          </View>
        )}
      </View>

      <Card style={styles.ctaCard}>
        <Text style={styles.ctaTitle}>Have a project in mind?</Text>
        <Text style={styles.ctaBody}>
          Pick a service, pay in-app, and I'll be in touch within 24 hours.
        </Text>
        <Button label="See services" onPress={goServices} fullWidth style={{ marginTop: spacing.base }} />
      </Card>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  hero: { gap: spacing.base, marginBottom: spacing['2xl'] },
  title: { ...typography.display, color: colors.primary, marginTop: spacing.sm },
  titleAccent: { ...typography.display },
  subtitle: { ...typography.body, color: colors.secondary, fontSize: 16, lineHeight: 24 },
  focus: { ...typography.bodySm, color: colors.muted },
  ctaRow: { flexDirection: 'row', gap: spacing.md, flexWrap: 'wrap', marginTop: spacing.sm },
  stats: { flexDirection: 'row', gap: spacing.md, marginTop: spacing.lg },
  section: { gap: spacing.base, marginBottom: spacing['2xl'] },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  list: { gap: spacing.base },
  ctaCard: { gap: spacing.xs },
  ctaTitle: { ...typography.h2, color: colors.primary },
  ctaBody: { ...typography.body, color: colors.secondary },
});

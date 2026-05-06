import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { ScreenContainer } from '@/components/ScreenContainer';
import { SectionLabel } from '@/components/SectionLabel';
import { TimelineItem } from '@/components/TimelineItem';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { SkillBadge } from '@/components/SkillBadge';
import { Ionicons } from '@expo/vector-icons';

import { PROFILE, SKILL_GROUPS, TIMELINE } from '@/data/content';
import { colors, spacing, typography } from '@/theme';
import { openExternal, SOCIAL } from '@/utils/linking';

export function AboutScreen() {
  return (
    <ScreenContainer>
      <View style={styles.header}>
        <SectionLabel label="About" />
        <Text style={styles.title}>About me</Text>
        <Text style={styles.body}>
          I'm {PROFILE.name}, a {PROFILE.role.toLowerCase()} with {PROFILE.stats[2].value} years
          of experience shipping products across web, mobile and serverless. I focus on
          AI-augmented delivery — combining strong engineering with OpenAI, Claude and
          AWS Bedrock to ship faster without compromising quality.
        </Text>
      </View>

      <Card style={styles.metricsCard}>
        <View style={styles.metricsRow}>
          {PROFILE.stats.map((s) => (
            <View key={s.label} style={styles.metric}>
              <Text style={styles.metricValue}>{s.value}</Text>
              <Text style={styles.metricLabel}>{s.label}</Text>
            </View>
          ))}
        </View>
      </Card>

      <View style={styles.section}>
        <SectionLabel label="Career Timeline" />
        <View style={{ marginTop: spacing.base }}>
          {TIMELINE.map((item, i) => (
            <TimelineItem
              key={item.period}
              period={item.period}
              role={item.role}
              description={item.description}
              isLast={i === TIMELINE.length - 1}
            />
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <SectionLabel label="Tech Stack" />
        <View style={{ gap: spacing.base, marginTop: spacing.base }}>
          {SKILL_GROUPS.map((group) => (
            <Card key={group.title}>
              <Text style={styles.groupTitle}>{group.title}</Text>
              <View style={styles.skillRow}>
                {group.items.map((item) => (
                  <SkillBadge key={item} name={item} />
                ))}
              </View>
            </Card>
          ))}
        </View>
      </View>

      <View style={styles.linksRow}>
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
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: { gap: spacing.sm, marginBottom: spacing.lg },
  title: { ...typography.h1, color: colors.primary, marginTop: spacing.xs },
  body: { ...typography.body, color: colors.secondary },
  metricsCard: { marginBottom: spacing.xl },
  metricsRow: { flexDirection: 'row', justifyContent: 'space-between' },
  metric: { alignItems: 'flex-start', gap: spacing.xxs },
  metricValue: { ...typography.h1, color: colors.accentLight },
  metricLabel: {
    ...typography.caption,
    color: colors.secondary,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  section: { marginBottom: spacing.xl },
  groupTitle: { ...typography.h3, color: colors.primary, marginBottom: spacing.md },
  skillRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  linksRow: { flexDirection: 'row', gap: spacing.md, flexWrap: 'wrap' },
});

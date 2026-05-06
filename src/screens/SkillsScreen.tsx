import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { ScreenContainer } from '@/components/ScreenContainer';
import { SectionLabel } from '@/components/SectionLabel';
import { Card } from '@/components/Card';
import { SkillBadge } from '@/components/SkillBadge';
import { SKILL_GROUPS } from '@/data/content';
import { colors, spacing, typography } from '@/theme';

export function SkillsScreen() {
  return (
    <ScreenContainer>
      <View style={styles.header}>
        <SectionLabel label="Tech Stack" />
        <Text style={styles.title}>Skills</Text>
        <Text style={styles.subtitle}>The tools I reach for to ship reliable products.</Text>
      </View>

      <View style={{ gap: spacing.base }}>
        {SKILL_GROUPS.map((group) => (
          <Card key={group.title}>
            <Text style={styles.groupTitle}>{group.title}</Text>
            <View style={styles.row}>
              {group.items.map((item) => (
                <SkillBadge key={item} name={item} />
              ))}
            </View>
          </Card>
        ))}
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: { gap: spacing.sm, marginBottom: spacing.lg },
  title: { ...typography.h1, color: colors.primary, marginTop: spacing.xs },
  subtitle: { ...typography.body, color: colors.secondary },
  groupTitle: { ...typography.h3, color: colors.primary, marginBottom: spacing.md },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
});

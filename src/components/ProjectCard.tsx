import React, { memo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography } from '@/theme';
import { Card } from './Card';
import { SkillBadge } from './SkillBadge';
import type { Project } from '@/services/projects';

type Props = {
  project: Project;
  onPress?: (project: Project) => void;
};

function ProjectCardInner({ project, onPress }: Props) {
  return (
    <Card onPress={onPress ? () => onPress(project) : undefined}>
      <View style={styles.headerRow}>
        <View style={styles.titleBlock}>
          <Text style={styles.title} numberOfLines={1}>
            {project.title}
          </Text>
          <Text style={styles.subtitle} numberOfLines={1}>
            {project.role}
          </Text>
        </View>
        <Ionicons name="arrow-forward" size={18} color={colors.secondary} />
      </View>

      <Text style={styles.description} numberOfLines={3}>
        {project.summary}
      </Text>

      <View style={styles.tags}>
        {project.stack.slice(0, 4).map((tag) => (
          <SkillBadge key={tag} name={tag} />
        ))}
      </View>
    </Card>
  );
}

export const ProjectCard = memo(ProjectCardInner);

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  titleBlock: { flex: 1 },
  title: { ...typography.h3, color: colors.primary },
  subtitle: {
    ...typography.caption,
    color: colors.accentLight,
    marginTop: 2,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  description: {
    ...typography.body,
    color: colors.secondary,
    marginTop: spacing.md,
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginTop: spacing.base,
  },
});

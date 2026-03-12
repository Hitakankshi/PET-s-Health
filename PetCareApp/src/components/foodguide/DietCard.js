import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Card from '../common/Card';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing } from '../../theme/spacing';

const DietCard = ({ plan }) => {
  if (!plan) return null;

  return (
    <Card style={styles.card}>
      <Text style={styles.stage}>{plan.stage} Diet Plan</Text>
      <Text style={styles.ageRange}>Age: {plan.ageRange}</Text>

      <View style={styles.infoRow}>
        <View style={styles.infoBubble}>
          <Text style={styles.infoValue}>{plan.mealsPerDay}</Text>
          <Text style={styles.infoLabel}>Meals/Day</Text>
        </View>
      </View>

      <Text style={styles.guideline}>{plan.portionGuideline}</Text>

      <Text style={styles.sectionTitle}>Recommended Foods</Text>
      {plan.recommendedFoods.map((food, i) => (
        <Text key={i} style={styles.listItem}>  {food}</Text>
      ))}

      <Text style={styles.sectionTitle}>Foods to Avoid</Text>
      {plan.foodsToAvoid.map((food, i) => (
        <Text key={i} style={styles.avoidItem}>  {food}</Text>
      ))}

      {plan.supplements.length > 0 && (
        <>
          <Text style={styles.sectionTitle}>Supplements</Text>
          {plan.supplements.map((s, i) => (
            <Text key={i} style={styles.listItem}>  {s}</Text>
          ))}
        </>
      )}

      <View style={styles.hydrationBox}>
        <Text style={styles.hydrationTitle}>Hydration Tip</Text>
        <Text style={styles.hydrationText}>{plan.hydrationTip}</Text>
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    margin: spacing.md,
  },
  stage: {
    ...typography.h2,
    color: colors.primaryDark,
  },
  ageRange: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginTop: 2,
  },
  infoRow: {
    flexDirection: 'row',
    marginVertical: spacing.md,
  },
  infoBubble: {
    backgroundColor: colors.primaryLight,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 12,
    alignItems: 'center',
  },
  infoValue: {
    ...typography.h2,
    color: colors.primaryDark,
  },
  infoLabel: {
    ...typography.caption,
    color: colors.primaryDark,
  },
  guideline: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginBottom: spacing.md,
    lineHeight: 20,
  },
  sectionTitle: {
    ...typography.label,
    color: colors.textPrimary,
    marginTop: spacing.sm,
    marginBottom: spacing.xs,
  },
  listItem: {
    ...typography.bodySmall,
    color: colors.textPrimary,
    lineHeight: 22,
  },
  avoidItem: {
    ...typography.bodySmall,
    color: colors.danger,
    lineHeight: 22,
  },
  hydrationBox: {
    backgroundColor: colors.secondary + '10',
    borderRadius: 10,
    padding: spacing.sm + 4,
    marginTop: spacing.md,
  },
  hydrationTitle: {
    ...typography.label,
    color: colors.secondary,
    marginBottom: spacing.xs,
  },
  hydrationText: {
    ...typography.bodySmall,
    color: colors.textPrimary,
    lineHeight: 20,
  },
});

export default DietCard;

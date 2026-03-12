import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Card from '../common/Card';
import SeverityBadge from './SeverityBadge';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing } from '../../theme/spacing';

const ResultCard = ({ condition }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <Card style={styles.card}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={styles.name}>{condition.name}</Text>
          <SeverityBadge severity={condition.severity} />
        </View>
        <Text style={styles.confidence}>{condition.confidence}%</Text>
      </View>

      <Text style={styles.description}>{condition.description}</Text>

      {condition.requiresVet && (
        <View style={styles.vetWarning}>
          <Ionicons name="warning" size={16} color={colors.warning} />
          <Text style={styles.vetWarningText}>Veterinary attention recommended</Text>
        </View>
      )}

      <TouchableOpacity
        style={styles.expandButton}
        onPress={() => setExpanded(!expanded)}
      >
        <Text style={styles.expandText}>
          {expanded ? 'Hide' : 'Show'} Suggested Actions
        </Text>
        <Ionicons
          name={expanded ? 'chevron-up' : 'chevron-down'}
          size={16}
          color={colors.primary}
        />
      </TouchableOpacity>

      {expanded && (
        <View style={styles.actions}>
          {condition.suggestedActions.map((action, index) => (
            <View key={index} style={styles.actionItem}>
              <View style={styles.actionNumber}>
                <Text style={styles.actionNumberText}>{index + 1}</Text>
              </View>
              <Text style={styles.actionText}>{action}</Text>
            </View>
          ))}
        </View>
      )}
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    marginBottom: spacing.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.sm,
  },
  headerLeft: {
    flex: 1,
    gap: spacing.sm,
  },
  name: {
    ...typography.h3,
    color: colors.textPrimary,
  },
  confidence: {
    ...typography.h3,
    color: colors.textSecondary,
  },
  description: {
    ...typography.body,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
  vetWarning: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.warning + '15',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.sm,
    borderRadius: 8,
    marginBottom: spacing.sm,
  },
  vetWarningText: {
    ...typography.bodySmall,
    color: colors.warning,
    fontWeight: '500',
  },
  expandButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    paddingVertical: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  expandText: {
    ...typography.bodySmall,
    color: colors.primary,
    fontWeight: '600',
  },
  actions: {
    gap: spacing.sm,
  },
  actionItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
  },
  actionNumber: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionNumberText: {
    ...typography.caption,
    color: colors.primaryDark,
    fontWeight: '700',
  },
  actionText: {
    ...typography.bodySmall,
    color: colors.textPrimary,
    flex: 1,
    lineHeight: 22,
  },
});

export default ResultCard;

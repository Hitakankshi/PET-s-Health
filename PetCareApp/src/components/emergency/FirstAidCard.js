import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import Card from '../common/Card';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing } from '../../theme/spacing';

const FirstAidCard = ({ emergency, onPress }) => {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
      <Card style={styles.card}>
        <Text style={styles.icon}>{emergency.icon}</Text>
        <Text style={styles.title} numberOfLines={2}>{emergency.title}</Text>
        <Text style={[styles.severity, emergency.severity === 'critical' && styles.critical]}>
          {emergency.severity}
        </Text>
      </Card>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.sm,
  },
  icon: {
    fontSize: 32,
    marginBottom: spacing.sm,
  },
  title: {
    ...typography.bodySmall,
    color: colors.textPrimary,
    fontWeight: '600',
    textAlign: 'center',
  },
  severity: {
    ...typography.caption,
    color: colors.warning,
    fontWeight: '600',
    marginTop: spacing.xs,
    textTransform: 'uppercase',
    fontSize: 10,
  },
  critical: {
    color: colors.danger,
  },
});

export default FirstAidCard;

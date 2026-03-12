import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Card from '../common/Card';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing } from '../../theme/spacing';

const actions = [
  { key: 'scanner', icon: 'scan-circle-outline', label: 'Scan Health', color: colors.secondary, tab: 'Scanner' },
  { key: 'food', icon: 'nutrition-outline', label: 'Food Guide', color: colors.success, tab: 'Food' },
  { key: 'reminder', icon: 'alarm-outline', label: 'Add Reminder', color: colors.accent, screen: 'AddReminder' },
  { key: 'profile', icon: 'paw-outline', label: 'Pet Profile', color: colors.primary, tab: 'Pets' },
];

const QuickActions = ({ navigation }) => {
  const handlePress = (action) => {
    if (action.tab) {
      navigation.navigate(action.tab);
    } else if (action.screen) {
      navigation.navigate('Reminders', { screen: 'AddReminder' });
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Quick Actions</Text>
      <View style={styles.grid}>
        {actions.map((action) => (
          <TouchableOpacity
            key={action.key}
            style={styles.actionButton}
            onPress={() => handlePress(action)}
            activeOpacity={0.7}
          >
            <Card style={styles.actionCard}>
              <View style={[styles.iconCircle, { backgroundColor: action.color + '20' }]}>
                <Ionicons name={action.icon} size={28} color={action.color} />
              </View>
              <Text style={styles.actionLabel}>{action.label}</Text>
            </Card>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.md,
  },
  title: {
    ...typography.h3,
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  actionButton: {
    width: '48%',
  },
  actionCard: {
    alignItems: 'center',
    paddingVertical: spacing.md,
  },
  iconCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  actionLabel: {
    ...typography.bodySmall,
    color: colors.textPrimary,
    fontWeight: '500',
  },
});

export default QuickActions;

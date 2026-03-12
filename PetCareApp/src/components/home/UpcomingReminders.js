import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Card from '../common/Card';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing } from '../../theme/spacing';
import { getRelativeTime } from '../../utils/helpers';
import { REMINDER_TYPES } from '../../utils/constants';

const UpcomingReminders = ({ reminders = [], onSeeAll, petName }) => {
  const displayReminders = reminders.slice(0, 3);

  const getReminderIcon = (type) => {
    const found = REMINDER_TYPES.find((r) => r.value === type);
    return found ? found.icon : 'notifications-outline';
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Upcoming Reminders</Text>
        {reminders.length > 0 && (
          <TouchableOpacity onPress={onSeeAll}>
            <Text style={styles.seeAll}>See All</Text>
          </TouchableOpacity>
        )}
      </View>

      {displayReminders.length === 0 ? (
        <Card style={styles.emptyCard}>
          <Ionicons name="notifications-off-outline" size={24} color={colors.textSecondary} />
          <Text style={styles.emptyText}>No upcoming reminders</Text>
        </Card>
      ) : (
        displayReminders.map((reminder) => (
          <Card key={reminder.id} style={styles.reminderCard}>
            <View style={styles.reminderRow}>
              <View style={styles.iconContainer}>
                <Ionicons name={getReminderIcon(reminder.type)} size={20} color={colors.primary} />
              </View>
              <View style={styles.reminderInfo}>
                <Text style={styles.reminderTitle} numberOfLines={1}>{reminder.title}</Text>
                <Text style={styles.reminderTime}>{getRelativeTime(reminder.dateTime)}</Text>
              </View>
              {reminder.recurring !== 'none' && (
                <Ionicons name="repeat" size={16} color={colors.accent} />
              )}
            </View>
          </Card>
        ))
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  title: {
    ...typography.h3,
    color: colors.textPrimary,
  },
  seeAll: {
    ...typography.bodySmall,
    color: colors.primary,
    fontWeight: '600',
  },
  emptyCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  emptyText: {
    ...typography.bodySmall,
    color: colors.textSecondary,
  },
  reminderCard: {
    marginBottom: spacing.xs,
  },
  reminderRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  reminderInfo: {
    flex: 1,
    marginLeft: spacing.sm,
  },
  reminderTitle: {
    ...typography.label,
    color: colors.textPrimary,
  },
  reminderTime: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: 2,
  },
});

export default UpcomingReminders;

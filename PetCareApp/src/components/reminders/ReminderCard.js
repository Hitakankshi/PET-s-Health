import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Card from '../common/Card';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing } from '../../theme/spacing';
import { getRelativeTime } from '../../utils/helpers';
import { REMINDER_TYPES } from '../../utils/constants';

const ReminderCard = ({ reminder, petName, onComplete, onDelete }) => {
  const typeInfo = REMINDER_TYPES.find((r) => r.value === reminder.type) || REMINDER_TYPES[5];

  return (
    <Card style={[styles.card, reminder.isCompleted && styles.completedCard]}>
      <View style={styles.row}>
        <View style={[styles.iconContainer, reminder.isCompleted && styles.completedIcon]}>
          <Ionicons
            name={typeInfo.icon}
            size={22}
            color={reminder.isCompleted ? colors.textSecondary : colors.primary}
          />
        </View>
        <View style={styles.info}>
          <Text style={[styles.title, reminder.isCompleted && styles.completedText]} numberOfLines={1}>
            {reminder.title}
          </Text>
          {petName && <Text style={styles.petName}>{petName}</Text>}
          <View style={styles.metaRow}>
            <Text style={styles.time}>{getRelativeTime(reminder.dateTime)}</Text>
            {reminder.recurring !== 'none' && (
              <View style={styles.recurBadge}>
                <Ionicons name="repeat" size={12} color={colors.accent} />
                <Text style={styles.recurText}>{reminder.recurring}</Text>
              </View>
            )}
          </View>
        </View>
        <View style={styles.actions}>
          {!reminder.isCompleted && onComplete && (
            <TouchableOpacity onPress={onComplete} style={styles.actionBtn}>
              <Ionicons name="checkmark-circle-outline" size={26} color={colors.success} />
            </TouchableOpacity>
          )}
          {onDelete && (
            <TouchableOpacity onPress={onDelete} style={styles.actionBtn}>
              <Ionicons name="trash-outline" size={20} color={colors.danger} />
            </TouchableOpacity>
          )}
        </View>
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    marginBottom: spacing.sm,
    marginHorizontal: spacing.md,
  },
  completedCard: {
    opacity: 0.6,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  completedIcon: {
    backgroundColor: colors.border,
  },
  info: {
    flex: 1,
    marginLeft: spacing.sm,
  },
  title: {
    ...typography.label,
    color: colors.textPrimary,
  },
  completedText: {
    textDecorationLine: 'line-through',
    color: colors.textSecondary,
  },
  petName: {
    ...typography.caption,
    color: colors.secondary,
    marginTop: 2,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: 3,
  },
  time: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  recurBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: colors.accent + '20',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  recurText: {
    ...typography.caption,
    color: colors.accent,
    fontSize: 11,
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.xs,
  },
  actionBtn: {
    padding: spacing.xs,
  },
});

export default ReminderCard;

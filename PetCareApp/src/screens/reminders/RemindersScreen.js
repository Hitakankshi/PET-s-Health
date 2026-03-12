import React, { useState } from 'react';
import { View, Text, SectionList, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useReminders } from '../../context/ReminderContext';
import { usePets } from '../../context/PetContext';
import Header from '../../components/common/Header';
import ReminderCard from '../../components/reminders/ReminderCard';
import EmptyState from '../../components/common/EmptyState';
import Button from '../../components/common/Button';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing } from '../../theme/spacing';

const RemindersScreen = ({ navigation }) => {
  const { upcomingReminders, completedReminders, completeReminder, deleteReminder } = useReminders();
  const { pets } = usePets();
  const insets = useSafeAreaInsets();
  const [showCompleted, setShowCompleted] = useState(false);

  const getPetName = (petId) => {
    const pet = pets.find((p) => p.id === petId);
    return pet ? pet.name : '';
  };

  const handleDelete = (reminder) => {
    Alert.alert('Delete Reminder', `Delete "${reminder.title}"?`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => deleteReminder(reminder.id) },
    ]);
  };

  const sections = [
    { title: 'Upcoming', data: upcomingReminders },
    ...(showCompleted ? [{ title: 'Completed', data: completedReminders }] : []),
  ];

  const hasAny = upcomingReminders.length > 0 || completedReminders.length > 0;

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <Header
        title="Reminders"
        rightAction={
          <TouchableOpacity
            onPress={() => navigation.navigate('AddReminder')}
            style={styles.addButton}
          >
            <Ionicons name="add-circle" size={32} color={colors.primary} />
          </TouchableOpacity>
        }
      />

      {!hasAny ? (
        <EmptyState
          icon="alarm-outline"
          title="No Reminders"
          message="Set reminders for vaccinations, medicine, feeding, and vet checkups"
        >
          <Button
            title="Add Reminder"
            onPress={() => navigation.navigate('AddReminder')}
            icon={<Ionicons name="add" size={20} color={colors.white} />}
          />
        </EmptyState>
      ) : (
        <>
          <SectionList
            sections={sections}
            keyExtractor={(item) => item.id}
            renderSectionHeader={({ section }) => (
              <Text style={styles.sectionHeader}>{section.title}</Text>
            )}
            renderItem={({ item }) => (
              <ReminderCard
                reminder={item}
                petName={getPetName(item.petId)}
                onComplete={item.isCompleted ? null : () => completeReminder(item.id)}
                onDelete={() => handleDelete(item)}
              />
            )}
            renderSectionFooter={({ section }) =>
              section.data.length === 0 ? (
                <Text style={styles.emptySection}>
                  {section.title === 'Upcoming' ? 'No upcoming reminders' : 'No completed reminders'}
                </Text>
              ) : null
            }
            contentContainerStyle={styles.list}
            showsVerticalScrollIndicator={false}
          />

          {completedReminders.length > 0 && (
            <TouchableOpacity
              style={styles.toggleCompleted}
              onPress={() => setShowCompleted(!showCompleted)}
            >
              <Text style={styles.toggleText}>
                {showCompleted ? 'Hide' : 'Show'} Completed ({completedReminders.length})
              </Text>
            </TouchableOpacity>
          )}
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  list: {
    paddingBottom: spacing.xxl + 40,
  },
  sectionHeader: {
    ...typography.h3,
    color: colors.textPrimary,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.background,
  },
  emptySection: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    textAlign: 'center',
    paddingVertical: spacing.lg,
  },
  addButton: {
    padding: spacing.xs,
  },
  toggleCompleted: {
    position: 'absolute',
    bottom: spacing.md,
    alignSelf: 'center',
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: 20,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  toggleText: {
    ...typography.bodySmall,
    color: colors.primary,
    fontWeight: '600',
  },
});

export default RemindersScreen;

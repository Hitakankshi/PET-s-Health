import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useReminders } from '../../context/ReminderContext';
import { usePets } from '../../context/PetContext';
import Header from '../../components/common/Header';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import DateTimePicker from '../../components/reminders/DateTimePicker';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing } from '../../theme/spacing';
import { REMINDER_TYPES } from '../../utils/constants';
import { validateReminderForm } from '../../utils/validators';

const recurringOptions = [
  { value: 'none', label: 'None' },
  { value: 'daily', label: 'Daily' },
  { value: 'weekly', label: 'Weekly' },
  { value: 'monthly', label: 'Monthly' },
];

const AddReminderScreen = ({ navigation, route }) => {
  const { addReminder } = useReminders();
  const { pets } = usePets();
  const insets = useSafeAreaInsets();

  const [form, setForm] = useState({
    petId: pets.length > 0 ? pets[0].id : '',
    type: 'vaccination',
    title: '',
    description: '',
    dateTime: '',
    recurring: 'none',
  });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: null }));
  };

  const handleSave = async () => {
    const { isValid, errors: validationErrors } = validateReminderForm(form);
    if (!isValid) {
      setErrors(validationErrors);
      return;
    }

    setSaving(true);
    await addReminder(form);
    setSaving(false);
    navigation.goBack();
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <Header title="Add Reminder" onBack={() => navigation.goBack()} />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.label}>Select Pet *</Text>
        {pets.length === 0 ? (
          <Text style={styles.noPets}>No pets added. Please add a pet first.</Text>
        ) : (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.petScroll}>
            {pets.map((pet) => (
              <TouchableOpacity
                key={pet.id}
                style={[styles.petChip, form.petId === pet.id && styles.petChipActive]}
                onPress={() => updateField('petId', pet.id)}
              >
                <Text style={[styles.petChipText, form.petId === pet.id && styles.petChipTextActive]}>
                  {pet.name}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        )}
        {errors.petId && <Text style={styles.error}>{errors.petId}</Text>}

        <Text style={styles.label}>Reminder Type</Text>
        <View style={styles.typeGrid}>
          {REMINDER_TYPES.map((type) => (
            <TouchableOpacity
              key={type.value}
              style={[styles.typeChip, form.type === type.value && styles.typeChipActive]}
              onPress={() => {
                updateField('type', type.value);
                if (!form.title) updateField('title', type.label);
              }}
            >
              <Ionicons
                name={type.icon}
                size={18}
                color={form.type === type.value ? colors.primaryDark : colors.textSecondary}
              />
              <Text style={[styles.typeChipText, form.type === type.value && styles.typeChipTextActive]}>
                {type.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Input
          label="Title *"
          value={form.title}
          onChangeText={(v) => updateField('title', v)}
          placeholder="e.g., Rabies Vaccination"
          error={errors.title}
        />

        <Input
          label="Description"
          value={form.description}
          onChangeText={(v) => updateField('description', v)}
          placeholder="Add notes (optional)"
          multiline
        />

        <DateTimePicker
          label="Date & Time *"
          value={form.dateTime}
          onChange={(v) => updateField('dateTime', v)}
        />
        {errors.dateTime && <Text style={styles.error}>{errors.dateTime}</Text>}

        <Text style={styles.label}>Repeat</Text>
        <View style={styles.recurRow}>
          {recurringOptions.map((opt) => (
            <TouchableOpacity
              key={opt.value}
              style={[styles.recurChip, form.recurring === opt.value && styles.recurChipActive]}
              onPress={() => updateField('recurring', opt.value)}
            >
              <Text style={[styles.recurChipText, form.recurring === opt.value && styles.recurChipTextActive]}>
                {opt.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Button
          title="Save Reminder"
          onPress={handleSave}
          loading={saving}
          size="large"
          style={styles.saveButton}
          disabled={pets.length === 0}
        />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.md,
    paddingBottom: spacing.xxl,
  },
  label: {
    ...typography.label,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
    marginTop: spacing.sm,
  },
  noPets: {
    ...typography.bodySmall,
    color: colors.danger,
    marginBottom: spacing.sm,
  },
  petScroll: {
    marginBottom: spacing.sm,
  },
  petChip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: colors.border,
    marginRight: spacing.sm,
    backgroundColor: colors.surface,
  },
  petChipActive: {
    borderColor: colors.primary,
    backgroundColor: colors.primaryLight,
  },
  petChipText: {
    ...typography.bodySmall,
    color: colors.textSecondary,
  },
  petChipTextActive: {
    color: colors.primaryDark,
    fontWeight: '600',
  },
  typeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  typeChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.sm + 4,
    paddingVertical: spacing.sm,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  typeChipActive: {
    borderColor: colors.primary,
    backgroundColor: colors.primaryLight,
  },
  typeChipText: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  typeChipTextActive: {
    color: colors.primaryDark,
    fontWeight: '600',
  },
  recurRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  recurChip: {
    flex: 1,
    paddingVertical: spacing.sm,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: colors.border,
    alignItems: 'center',
    backgroundColor: colors.surface,
  },
  recurChipActive: {
    borderColor: colors.primary,
    backgroundColor: colors.primaryLight,
  },
  recurChipText: {
    ...typography.bodySmall,
    color: colors.textSecondary,
  },
  recurChipTextActive: {
    color: colors.primaryDark,
    fontWeight: '600',
  },
  error: {
    ...typography.caption,
    color: colors.danger,
    marginTop: -spacing.sm,
    marginBottom: spacing.sm,
  },
  saveButton: {
    marginTop: spacing.lg,
  },
});

export default AddReminderScreen;

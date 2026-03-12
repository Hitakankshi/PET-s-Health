import React, { useState, useEffect } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert, Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as ImagePicker from 'expo-image-picker';
import { usePets } from '../../context/PetContext';
import Header from '../../components/common/Header';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import PetAvatar from '../../components/profile/PetAvatar';
import VaccinationItem from '../../components/profile/VaccinationItem';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing } from '../../theme/spacing';
import { PET_TYPES } from '../../utils/constants';
import { validatePetForm } from '../../utils/validators';

const AddEditPetScreen = ({ navigation, route }) => {
  const petId = route.params?.petId;
  const { pets, addPet, updatePet, addVaccination, removeVaccination } = usePets();
  const existingPet = petId ? pets.find((p) => p.id === petId) : null;
  const insets = useSafeAreaInsets();

  const [form, setForm] = useState({
    name: '',
    type: 'dog',
    breed: '',
    age: '',
    weight: '',
    photo: null,
  });
  const [errors, setErrors] = useState({});
  const [showVaccForm, setShowVaccForm] = useState(false);
  const [vaccForm, setVaccForm] = useState({ name: '', date: '', nextDueDate: '', vetName: '' });

  useEffect(() => {
    if (existingPet) {
      setForm({
        name: existingPet.name,
        type: existingPet.type,
        breed: existingPet.breed,
        age: existingPet.age ? String(existingPet.age) : '',
        weight: existingPet.weight ? String(existingPet.weight) : '',
        photo: existingPet.photo,
      });
    }
  }, [existingPet]);

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission needed', 'Please allow photo access to add a pet photo.');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    });
    if (!result.canceled) {
      setForm((prev) => ({ ...prev, photo: result.assets[0].uri }));
    }
  };

  const handleSave = async () => {
    const { isValid, errors: validationErrors } = validatePetForm(form);
    if (!isValid) {
      setErrors(validationErrors);
      return;
    }

    if (existingPet) {
      await updatePet(petId, form);
    } else {
      await addPet(form);
    }
    navigation.goBack();
  };

  const handleAddVaccination = async () => {
    if (!vaccForm.name.trim()) {
      Alert.alert('Error', 'Vaccination name is required');
      return;
    }
    const dateStr = vaccForm.date.trim() || new Date().toISOString();
    await addVaccination(petId, {
      name: vaccForm.name,
      date: dateStr,
      nextDueDate: vaccForm.nextDueDate || null,
      vetName: vaccForm.vetName || null,
      notes: null,
    });
    setVaccForm({ name: '', date: '', nextDueDate: '', vetName: '' });
    setShowVaccForm(false);
  };

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: null }));
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <Header
        title={existingPet ? 'Edit Pet' : 'Add Pet'}
        onBack={() => navigation.goBack()}
      />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <TouchableOpacity onPress={pickImage} style={styles.avatarContainer}>
          <PetAvatar photo={form.photo} petType={form.type} size={100} />
          <View style={styles.cameraIcon}>
            <Ionicons name="camera" size={18} color={colors.white} />
          </View>
        </TouchableOpacity>

        <Input
          label="Pet Name *"
          value={form.name}
          onChangeText={(v) => updateField('name', v)}
          placeholder="e.g., Buddy"
          error={errors.name}
        />

        <Text style={styles.label}>Pet Type *</Text>
        <View style={styles.typeRow}>
          {PET_TYPES.map((type) => (
            <TouchableOpacity
              key={type}
              style={[styles.typeChip, form.type === type && styles.typeChipActive]}
              onPress={() => updateField('type', type)}
            >
              <Text style={[styles.typeChipText, form.type === type && styles.typeChipTextActive]}>
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Input
          label="Breed"
          value={form.breed}
          onChangeText={(v) => updateField('breed', v)}
          placeholder="e.g., Golden Retriever"
        />

        <View style={styles.row}>
          <View style={styles.half}>
            <Input
              label="Age (years)"
              value={form.age}
              onChangeText={(v) => updateField('age', v)}
              placeholder="e.g., 3"
              keyboardType="numeric"
              error={errors.age}
            />
          </View>
          <View style={styles.half}>
            <Input
              label="Weight (kg)"
              value={form.weight}
              onChangeText={(v) => updateField('weight', v)}
              placeholder="e.g., 25"
              keyboardType="numeric"
              error={errors.weight}
            />
          </View>
        </View>

        {existingPet && (
          <View style={styles.vaccSection}>
            <View style={styles.vaccHeader}>
              <Text style={styles.sectionTitle}>Vaccinations</Text>
              <TouchableOpacity onPress={() => setShowVaccForm(!showVaccForm)}>
                <Ionicons
                  name={showVaccForm ? 'close-circle' : 'add-circle'}
                  size={28}
                  color={colors.primary}
                />
              </TouchableOpacity>
            </View>

            {showVaccForm && (
              <View style={styles.vaccForm}>
                <Input
                  label="Vaccination Name"
                  value={vaccForm.name}
                  onChangeText={(v) => setVaccForm((p) => ({ ...p, name: v }))}
                  placeholder="e.g., Rabies"
                />
                <Input
                  label="Date (YYYY-MM-DD)"
                  value={vaccForm.date}
                  onChangeText={(v) => setVaccForm((p) => ({ ...p, date: v }))}
                  placeholder="e.g., 2024-01-15"
                />
                <Input
                  label="Next Due Date (optional)"
                  value={vaccForm.nextDueDate}
                  onChangeText={(v) => setVaccForm((p) => ({ ...p, nextDueDate: v }))}
                  placeholder="e.g., 2025-01-15"
                />
                <Input
                  label="Vet Name (optional)"
                  value={vaccForm.vetName}
                  onChangeText={(v) => setVaccForm((p) => ({ ...p, vetName: v }))}
                  placeholder="e.g., Dr. Smith"
                />
                <Button title="Add Vaccination" onPress={handleAddVaccination} size="small" />
              </View>
            )}

            {existingPet.vaccinations.map((vacc) => (
              <VaccinationItem
                key={vacc.id}
                vaccination={vacc}
                onDelete={() => removeVaccination(petId, vacc.id)}
              />
            ))}

            {existingPet.vaccinations.length === 0 && !showVaccForm && (
              <Text style={styles.noVacc}>No vaccinations recorded yet</Text>
            )}
          </View>
        )}

        <Button
          title={existingPet ? 'Update Pet' : 'Add Pet'}
          onPress={handleSave}
          size="large"
          style={styles.saveButton}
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
  avatarContainer: {
    alignSelf: 'center',
    marginBottom: spacing.lg,
  },
  cameraIcon: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: colors.primary,
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.white,
  },
  label: {
    ...typography.label,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  typeRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  typeChip: {
    flex: 1,
    paddingVertical: spacing.sm + 2,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: colors.border,
    alignItems: 'center',
    backgroundColor: colors.surface,
  },
  typeChipActive: {
    borderColor: colors.primary,
    backgroundColor: colors.primaryLight,
  },
  typeChipText: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  typeChipTextActive: {
    color: colors.primaryDark,
    fontWeight: '600',
  },
  row: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  half: {
    flex: 1,
  },
  vaccSection: {
    marginTop: spacing.md,
  },
  vaccHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  sectionTitle: {
    ...typography.h3,
    color: colors.textPrimary,
  },
  vaccForm: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: spacing.md,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  noVacc: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    textAlign: 'center',
    paddingVertical: spacing.md,
  },
  saveButton: {
    marginTop: spacing.lg,
  },
});

export default AddEditPetScreen;

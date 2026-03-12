import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';
import { usePets } from '../../context/PetContext';
import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';
import { typography } from '../../theme/typography';
import { Ionicons } from '@expo/vector-icons';

const PetDetailScreen = ({ navigation, route }) => {
  const { petId } = route.params;
  const { pets, removePet, selectPet, getPetHealthHistory } = usePets();
  const [healthHistory, setHealthHistory] = useState([]);
  
  const pet = pets.find(p => p.id === petId);

  useEffect(() => {
    if (pet) {
      selectPet(pet);
      loadHealthHistory();
    }
  }, [pet]);

  const loadHealthHistory = async () => {
    try {
      const history = await getPetHealthHistory(petId);
      setHealthHistory(history);
    } catch (err) {
      console.error('Failed to load health history:', err);
    }
  };

  const handleDelete = () => {
    Alert.alert(
      'Delete Pet',
      `Are you sure you want to delete ${pet.name}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Delete', 
          style: 'destructive',
          onPress: async () => {
            try {
              await removePet(petId);
              navigation.goBack();
            } catch (err) {
              Alert.alert('Error', 'Failed to delete pet');
            }
          }
        },
      ]
    );
  };

  if (!pet) {
    return (
      <View style={styles.container}>
        <Text>Pet not found</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={styles.title}>Pet Details</Text>
        <TouchableOpacity onPress={() => navigation.navigate('EditPet', { petId })}>
          <Ionicons name="create-outline" size={24} color={colors.primary} />
        </TouchableOpacity>
      </View>

      <View style={styles.profileSection}>
        {pet.photoUrl ? (
          <Image source={{ uri: pet.photoUrl }} style={styles.photo} />
        ) : (
          <View style={styles.photoPlaceholder}>
            <Ionicons name="paw" size={60} color={colors.primary} />
          </View>
        )}
        <Text style={styles.petName}>{pet.name}</Text>
        <Text style={styles.petBreed}>{pet.breed}</Text>
        <View style={styles.typeBadge}>
          <Text style={styles.typeText}>{pet.type}</Text>
        </View>
      </View>

      <View style={styles.infoSection}>
        <Text style={styles.sectionTitle}>Basic Information</Text>
        <View style={styles.infoGrid}>
          <View style={styles.infoItem}>
            <Ionicons name="calendar-outline" size={24} color={colors.primary} />
            <Text style={styles.infoLabel}>Age</Text>
            <Text style={styles.infoValue}>{pet.age} years</Text>
          </View>
          <View style={styles.infoItem}>
            <Ionicons name="scale-outline" size={24} color={colors.primary} />
            <Text style={styles.infoLabel}>Weight</Text>
            <Text style={styles.infoValue}>{pet.weight} kg</Text>
          </View>
          <View style={styles.infoItem}>
            <Ionicons name="male-female-outline" size={24} color={colors.primary} />
            <Text style={styles.infoLabel}>Gender</Text>
            <Text style={styles.infoValue}>{pet.gender}</Text>
          </View>
        </View>
      </View>

      <View style={styles.infoSection}>
        <Text style={styles.sectionTitle}>Health History</Text>
        {healthHistory.length === 0 ? (
          <View style={styles.emptyHistory}>
            <Ionicons name="medical-outline" size={40} color={colors.textSecondary} />
            <Text style={styles.emptyHistoryText}>No health records yet</Text>
          </View>
        ) : (
          healthHistory.map((record, index) => (
            <View key={index} style={styles.historyItem}>
              <Ionicons name="scan-outline" size={24} color={colors.primary} />
              <View style={styles.historyContent}>
                <Text style={styles.historyTitle}>{record.type === 'scan' ? 'AI Scan' : 'Vet Visit'}</Text>
                <Text style={styles.historyDate}>
                  {new Date(record.createdAt).toLocaleDateString()}
                </Text>
                {record.detectedDisease && (
                  <Text style={styles.historyDisease}>{record.detectedDisease}</Text>
                )}
              </View>
            </View>
          ))
        )}
      </View>

      <TouchableOpacity style={styles.deleteButton} onPress={handleDelete}>
        <Ionicons name="trash-outline" size={20} color={colors.danger} />
        <Text style={styles.deleteButtonText}>Delete Pet Profile</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.lg,
    paddingTop: spacing.xl,
  },
  title: {
    ...typography.h2,
    color: colors.text,
  },
  profileSection: {
    alignItems: 'center',
    paddingVertical: spacing.lg,
  },
  photo: {
    width: 140,
    height: 140,
    borderRadius: 70,
    marginBottom: spacing.md,
  },
  photoPlaceholder: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  petName: {
    ...typography.h1,
    color: colors.text,
    marginBottom: spacing.xs,
  },
  petBreed: {
    ...typography.body,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
  typeBadge: {
    backgroundColor: colors.primary,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
    borderRadius: 16,
  },
  typeText: {
    color: colors.white,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  infoSection: {
    padding: spacing.lg,
    backgroundColor: colors.surface,
    marginHorizontal: spacing.lg,
    marginBottom: spacing.md,
    borderRadius: 16,
  },
  sectionTitle: {
    ...typography.h3,
    color: colors.text,
    marginBottom: spacing.md,
  },
  infoGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  infoItem: {
    alignItems: 'center',
  },
  infoLabel: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  infoValue: {
    ...typography.body,
    color: colors.text,
    fontWeight: '600',
    marginTop: spacing.xs,
  },
  emptyHistory: {
    alignItems: 'center',
    paddingVertical: spacing.lg,
  },
  emptyHistoryText: {
    ...typography.body,
    color: colors.textSecondary,
    marginTop: spacing.sm,
  },
  historyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  historyContent: {
    marginLeft: spacing.md,
    flex: 1,
  },
  historyTitle: {
    ...typography.body,
    color: colors.text,
    fontWeight: '600',
  },
  historyDate: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  historyDisease: {
    ...typography.caption,
    color: colors.primary,
    marginTop: spacing.xs,
  },
  deleteButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: spacing.lg,
    marginVertical: spacing.lg,
    padding: spacing.md,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.danger,
  },
  deleteButtonText: {
    color: colors.danger,
    marginLeft: spacing.sm,
    fontWeight: '600',
  },
});

export default PetDetailScreen;

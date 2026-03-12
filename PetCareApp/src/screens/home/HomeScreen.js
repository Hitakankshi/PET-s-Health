import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { usePets } from '../../context/PetContext';
import { useAuth } from '../../context/AuthContext';
import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';
import { typography } from '../../theme/typography';
import { Ionicons } from '@expo/vector-icons';

const QUICK_ACTIONS = [
  {
    id: 'scan',
    title: 'Scan Issue',
    icon: 'scan',
    color: colors.primary,
    screen: 'DiseaseScanner',
  },
  {
    id: 'vet',
    title: 'Find Vet',
    icon: 'medical',
    color: '#4CAF50',
    screen: 'VetList',
  },
  {
    id: 'food',
    title: 'Food Guide',
    icon: 'restaurant',
    color: '#FF9800',
    screen: 'FoodGuide',
  },
  {
    id: 'emergency',
    title: 'Emergency',
    icon: 'warning',
    color: colors.danger,
    screen: 'VetList',
    params: { emergency: true },
  },
];

const HomeScreen = ({ navigation }) => {
  const { user } = useAuth();
  const { pets, activePet, fetchPets } = usePets();

  useEffect(() => {
    fetchPets();
  }, []);

  const handleQuickAction = (action) => {
    navigation.navigate(action.screen, action.params || {});
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Hello,</Text>
          <Text style={styles.userName}>{user?.displayName || 'Pet Parent'}</Text>
        </View>
        <TouchableOpacity
          style={styles.profileButton}
          onPress={() => navigation.navigate('Profile', { screen: 'PetList' })}
        >
          <Ionicons name="person" size={24} color={colors.white} />
        </TouchableOpacity>
      </View>

      {/* Active Pet Card */}
      {activePet ? (
        <View style={styles.petCard}>
          <View style={styles.petCardContent}>
            {activePet.photoUrl ? (
              <Image source={{ uri: activePet.photoUrl }} style={styles.petImage} />
            ) : (
              <View style={styles.petImagePlaceholder}>
                <Ionicons name="paw" size={40} color={colors.primary} />
              </View>
            )}
            <View style={styles.petInfo}>
              <Text style={styles.petName}>{activePet.name}</Text>
              <Text style={styles.petDetails}>
                {activePet.breed} • {activePet.age} years
              </Text>
              <View style={styles.petStats}>
                <View style={styles.stat}>
                  <Text style={styles.statValue}>{activePet.weight}kg</Text>
                  <Text style={styles.statLabel}>Weight</Text>
                </View>
                <View style={styles.stat}>
                  <Text style={styles.statValue}>{activePet.gender}</Text>
                  <Text style={styles.statLabel}>Gender</Text>
                </View>
              </View>
            </View>
          </View>
          {pets.length > 1 && (
            <TouchableOpacity
              style={styles.switchPetButton}
              onPress={() => navigation.navigate('Profile', { screen: 'PetList' })}
            >
              <Text style={styles.switchPetText}>Switch Pet</Text>
              <Ionicons name="chevron-forward" size={16} color={colors.primary} />
            </TouchableOpacity>
          )}
        </View>
      ) : (
        <TouchableOpacity
          style={styles.addPetCard}
          onPress={() => navigation.navigate('Profile', { screen: 'AddPet' })}
        >
          <Ionicons name="add-circle" size={48} color={colors.primary} />
          <Text style={styles.addPetTitle}>Add Your First Pet</Text>
          <Text style={styles.addPetText}>
            Create a profile to start tracking health and care
          </Text>
        </TouchableOpacity>
      )}

      {/* Quick Actions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.actionsGrid}>
          {QUICK_ACTIONS.map((action) => (
            <TouchableOpacity
              key={action.id}
              style={styles.actionButton}
              onPress={() => handleQuickAction(action)}
            >
              <View style={[styles.actionIcon, { backgroundColor: `${action.color}20` }]}>
                <Ionicons name={action.icon} size={28} color={action.color} />
              </View>
              <Text style={styles.actionText}>{action.title}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Health Tips */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Daily Health Tip</Text>
        <View style={styles.tipCard}>
          <View style={styles.tipIcon}>
            <Ionicons name="bulb" size={24} color={colors.primary} />
          </View>
          <View style={styles.tipContent}>
            <Text style={styles.tipTitle}>Regular Check-ups</Text>
            <Text style={styles.tipText}>
              Schedule regular vet check-ups every 6 months to catch potential health issues early.
            </Text>
          </View>
        </View>
      </View>

      {/* Features Overview */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>App Features</Text>
        <View style={styles.featuresList}>
          <View style={styles.featureItem}>
            <Ionicons name="scan-outline" size={24} color={colors.primary} />
            <View style={styles.featureContent}>
              <Text style={styles.featureTitle}>AI Disease Scanner</Text>
              <Text style={styles.featureText}>
                Take a photo of any concerning symptoms and get instant AI analysis
              </Text>
            </View>
          </View>
          <View style={styles.featureItem}>
            <Ionicons name="medical-outline" size={24} color={colors.primary} />
            <View style={styles.featureContent}>
              <Text style={styles.featureTitle}>Vet Directory</Text>
              <Text style={styles.featureText}>
                Find nearby veterinarians and emergency clinics
              </Text>
            </View>
          </View>
          <View style={styles.featureItem}>
            <Ionicons name="restaurant-outline" size={24} color={colors.primary} />
            <View style={styles.featureContent}>
              <Text style={styles.featureTitle}>Food Safety Guide</Text>
              <Text style={styles.featureText}>
                Learn which foods are safe and which to avoid for your pet
              </Text>
            </View>
          </View>
        </View>
      </View>

      {/* Bottom Spacing */}
      <View style={{ height: spacing.xl }} />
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
  greeting: {
    ...typography.body,
    color: colors.textSecondary,
  },
  userName: {
    ...typography.h2,
    color: colors.text,
  },
  profileButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  petCard: {
    backgroundColor: colors.surface,
    marginHorizontal: spacing.lg,
    borderRadius: 20,
    padding: spacing.lg,
    shadowColor: colors.text,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  petCardContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  petImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
  },
  petImagePlaceholder: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  petInfo: {
    marginLeft: spacing.md,
    flex: 1,
  },
  petName: {
    ...typography.h2,
    color: colors.text,
  },
  petDetails: {
    ...typography.body,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  petStats: {
    flexDirection: 'row',
    marginTop: spacing.sm,
  },
  stat: {
    marginRight: spacing.lg,
  },
  statValue: {
    ...typography.h3,
    color: colors.primary,
  },
  statLabel: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  switchPetButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.md,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  switchPetText: {
    color: colors.primary,
    fontWeight: '600',
    marginRight: spacing.xs,
  },
  addPetCard: {
    backgroundColor: colors.surface,
    marginHorizontal: spacing.lg,
    borderRadius: 20,
    padding: spacing.xl,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.border,
    borderStyle: 'dashed',
  },
  addPetTitle: {
    ...typography.h3,
    color: colors.text,
    marginTop: spacing.md,
  },
  addPetText: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: spacing.sm,
  },
  section: {
    marginTop: spacing.xl,
    paddingHorizontal: spacing.lg,
  },
  sectionTitle: {
    ...typography.h3,
    color: colors.text,
    marginBottom: spacing.md,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  actionButton: {
    width: '23%',
    alignItems: 'center',
  },
  actionIcon: {
    width: 60,
    height: 60,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  actionText: {
    ...typography.caption,
    color: colors.text,
    fontWeight: '500',
    textAlign: 'center',
  },
  tipCard: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: spacing.md,
    borderLeftWidth: 4,
    borderLeftColor: colors.primary,
  },
  tipIcon: {
    marginRight: spacing.md,
  },
  tipContent: {
    flex: 1,
  },
  tipTitle: {
    ...typography.body,
    color: colors.text,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  tipText: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  featuresList: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: spacing.md,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  featureContent: {
    marginLeft: spacing.md,
    flex: 1,
  },
  featureTitle: {
    ...typography.body,
    color: colors.text,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  featureText: {
    ...typography.caption,
    color: colors.textSecondary,
  },
});

export default HomeScreen;

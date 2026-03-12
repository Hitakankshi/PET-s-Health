import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { speakFoodInfo } from '../../services/speech';
import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';
import { typography } from '../../theme/typography';
import { Ionicons } from '@expo/vector-icons';

const FoodDetailScreen = ({ navigation, route }) => {
  const { food, petType } = route.params;
  const isSafe = food.type === 'safe';

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={styles.title}>Food Details</Text>
        <TouchableOpacity onPress={() => speakFoodInfo(food, food.type)}>
          <Ionicons name="volume-high" size={24} color={colors.primary} />
        </TouchableOpacity>
      </View>

      <View style={[styles.banner, isSafe ? styles.safeBanner : styles.toxicBanner]}>
        <Ionicons
          name={isSafe ? 'checkmark-circle' : 'warning'}
          size={32}
          color={isSafe ? colors.success : colors.danger}
        />
        <Text style={[styles.bannerText, isSafe ? styles.safeText : styles.toxicText]}>
          {isSafe ? 'SAFE FOR PETS' : 'TOXIC - DANGEROUS'}
        </Text>
      </View>

      <View style={styles.content}>
        <View style={styles.foodNameContainer}>
          <Text style={styles.foodName}>{food.name}</Text>
          {!isSafe && food.severity && (
            <View style={[styles.severityBadge, { backgroundColor: colors.danger }]}>
              <Text style={styles.severityText}>{food.severity}</Text>
            </View>
          )}
        </View>

        {isSafe ? (
          // Safe Food Content
          <>
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Serving Suggestion</Text>
              <View style={styles.infoCard}>
                <Ionicons name="restaurant" size={20} color={colors.primary} />
                <Text style={styles.infoText}>{food.serving}</Text>
              </View>
            </View>

            {food.benefits && (
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Health Benefits</Text>
                {food.benefits.map((benefit, index) => (
                  <View key={index} style={styles.benefitItem}>
                    <Ionicons name="checkmark-circle" size={18} color={colors.success} />
                    <Text style={styles.benefitText}>{benefit}</Text>
                  </View>
                ))}
              </View>
            )}

            {food.calories && (
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Nutritional Information</Text>
                <View style={styles.nutritionCard}>
                  <View style={styles.nutritionRow}>
                    <Text style={styles.nutritionLabel}>Calories:</Text>
                    <Text style={styles.nutritionValue}>{food.calories}</Text>
                  </View>
                </View>
              </View>
            )}

            {food.notes && (
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Important Notes</Text>
                <View style={styles.noteCard}>
                  <Ionicons name="information-circle" size={20} color={colors.primary} />
                  <Text style={styles.noteText}>{food.notes}</Text>
                </View>
              </View>
            )}
          </>
        ) : (
          // Toxic Food Content
          <>
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Danger Level</Text>
              <View style={styles.dangerCard}>
                <Ionicons name="skull" size={24} color={colors.danger} />
                <Text style={styles.dangerText}>{food.danger}</Text>
              </View>
            </View>

            {food.symptoms && (
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Symptoms of Poisoning</Text>
                {food.symptoms.map((symptom, index) => (
                  <View key={index} style={styles.symptomItem}>
                    <Ionicons name="alert-circle" size={18} color={colors.danger} />
                    <Text style={styles.symptomText}>{symptom}</Text>
                  </View>
                ))}
              </View>
            )}

            {food.action && (
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>What to Do If Ingested</Text>
                <View style={[styles.actionCard, { backgroundColor: `${colors.danger}15` }]}>
                  <Ionicons name="medical" size={24} color={colors.danger} />
                  <Text style={[styles.actionText, { color: colors.danger }]}>
                    {food.action}
                  </Text>
                </View>
              </View>
            )}

            {food.notes && (
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Additional Information</Text>
                <View style={styles.noteCard}>
                  <Ionicons name="information-circle" size={20} color={colors.primary} />
                  <Text style={styles.noteText}>{food.notes}</Text>
                </View>
              </View>
            )}
          </>
        )}

        {/* Emergency Info */}
        {!isSafe && (
          <View style={styles.emergencySection}>
            <Ionicons name="call" size={24} color={colors.white} />
            <Text style={styles.emergencyText}>
              If you suspect your pet has ingested this food, contact your vet immediately!
            </Text>
          </View>
        )}
      </View>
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
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
    padding: spacing.md,
    borderRadius: 16,
  },
  safeBanner: {
    backgroundColor: `${colors.success}15`,
  },
  toxicBanner: {
    backgroundColor: `${colors.danger}15`,
  },
  bannerText: {
    fontSize: 18,
    fontWeight: '700',
    marginLeft: spacing.sm,
  },
  safeText: {
    color: colors.success,
  },
  toxicText: {
    color: colors.danger,
  },
  content: {
    padding: spacing.lg,
  },
  foodNameContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.lg,
  },
  foodName: {
    ...typography.h1,
    color: colors.text,
    flex: 1,
  },
  severityBadge: {
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
    borderRadius: 8,
  },
  severityText: {
    color: colors.white,
    fontSize: 12,
    fontWeight: '700',
  },
  section: {
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    ...typography.caption,
    color: colors.text,
    fontWeight: '700',
    marginBottom: spacing.sm,
  },
  infoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    padding: spacing.md,
    borderRadius: 12,
  },
  infoText: {
    ...typography.body,
    color: colors.text,
    marginLeft: spacing.sm,
    flex: 1,
  },
  benefitItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    padding: spacing.sm,
    borderRadius: 8,
    marginBottom: spacing.xs,
  },
  benefitText: {
    ...typography.body,
    color: colors.text,
    marginLeft: spacing.sm,
  },
  nutritionCard: {
    backgroundColor: colors.surface,
    padding: spacing.md,
    borderRadius: 12,
  },
  nutritionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  nutritionLabel: {
    ...typography.body,
    color: colors.textSecondary,
  },
  nutritionValue: {
    ...typography.body,
    color: colors.text,
    fontWeight: '600',
  },
  noteCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: colors.surface,
    padding: spacing.md,
    borderRadius: 12,
  },
  noteText: {
    ...typography.body,
    color: colors.textSecondary,
    marginLeft: spacing.sm,
    flex: 1,
  },
  dangerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: `${colors.danger}15`,
    padding: spacing.md,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.danger,
  },
  dangerText: {
    ...typography.body,
    color: colors.danger,
    marginLeft: spacing.sm,
    flex: 1,
  },
  symptomItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    padding: spacing.sm,
    borderRadius: 8,
    marginBottom: spacing.xs,
  },
  symptomText: {
    ...typography.body,
    color: colors.text,
    marginLeft: spacing.sm,
  },
  actionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    borderRadius: 12,
  },
  actionText: {
    ...typography.body,
    fontWeight: '600',
    marginLeft: spacing.sm,
    flex: 1,
  },
  emergencySection: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.danger,
    padding: spacing.md,
    borderRadius: 12,
    marginTop: spacing.lg,
  },
  emergencyText: {
    color: colors.white,
    fontWeight: '600',
    marginLeft: spacing.sm,
    flex: 1,
  },
});

export default FoodDetailScreen;

import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Linking from 'expo-linking';
import Header from '../../components/common/Header';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import { emergencies } from '../../data/emergencies';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing } from '../../theme/spacing';

const FirstAidDetailScreen = ({ navigation, route }) => {
  const { emergencyId } = route.params;
  const emergency = emergencies.find((e) => e.id === emergencyId);
  const insets = useSafeAreaInsets();

  if (!emergency) {
    return (
      <View style={[styles.container, { paddingTop: insets.top }]}>
        <Header title="First Aid" onBack={() => navigation.goBack()} />
        <Text style={styles.notFound}>Emergency guide not found.</Text>
      </View>
    );
  }

  const handleFindVet = () => {
    Linking.openURL('https://www.google.com/maps/search/emergency+veterinary+clinic+near+me');
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <Header title={emergency.title} onBack={() => navigation.goBack()} />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Header card */}
        <Card style={styles.headerCard}>
          <Text style={styles.icon}>{emergency.icon}</Text>
          <Text style={styles.title}>{emergency.title}</Text>
          <View style={[
            styles.severityBadge,
            { backgroundColor: emergency.severity === 'critical' ? colors.danger + '20' : colors.warning + '20' }
          ]}>
            <Text style={[
              styles.severityText,
              { color: emergency.severity === 'critical' ? colors.danger : colors.warning }
            ]}>
              {emergency.severity.toUpperCase()}
            </Text>
          </View>
        </Card>

        {/* Symptoms */}
        <Card style={styles.section}>
          <Text style={styles.sectionTitle}>Symptoms to Watch For</Text>
          {emergency.symptoms.map((symptom, i) => (
            <View key={i} style={styles.symptomRow}>
              <Ionicons name="alert-circle" size={16} color={colors.warning} />
              <Text style={styles.symptomText}>{symptom}</Text>
            </View>
          ))}
        </Card>

        {/* First Aid Steps */}
        <Card style={styles.section}>
          <Text style={styles.sectionTitle}>First Aid Steps</Text>
          {emergency.firstAidSteps.map((step) => (
            <View key={step.step} style={styles.stepCard}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>{step.step}</Text>
              </View>
              <View style={styles.stepContent}>
                <Text style={styles.stepInstruction}>{step.instruction}</Text>
                {step.warning && (
                  <View style={styles.warningBox}>
                    <Ionicons name="warning" size={14} color={colors.warning} />
                    <Text style={styles.warningText}>{step.warning}</Text>
                  </View>
                )}
              </View>
            </View>
          ))}
        </Card>

        {/* Do NOT */}
        <Card style={[styles.section, styles.doNotCard]}>
          <Text style={styles.doNotTitle}>DO NOT</Text>
          {emergency.doNot.map((item, i) => (
            <View key={i} style={styles.doNotRow}>
              <Ionicons name="close-circle" size={16} color={colors.danger} />
              <Text style={styles.doNotText}>{item}</Text>
            </View>
          ))}
        </Card>

        {/* Action buttons */}
        <View style={styles.actions}>
          {emergency.callVetImmediately && (
            <Button
              title="Find Emergency Vet"
              onPress={handleFindVet}
              variant="danger"
              icon={<Ionicons name="location" size={20} color={colors.white} />}
              size="large"
            />
          )}
        </View>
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
  notFound: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
    paddingVertical: spacing.xl,
  },
  headerCard: {
    alignItems: 'center',
    paddingVertical: spacing.lg,
    marginBottom: spacing.md,
  },
  icon: {
    fontSize: 48,
    marginBottom: spacing.sm,
  },
  title: {
    ...typography.h2,
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  severityBadge: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: 12,
  },
  severityText: {
    ...typography.caption,
    fontWeight: '700',
    letterSpacing: 1,
  },
  section: {
    marginBottom: spacing.md,
  },
  sectionTitle: {
    ...typography.h3,
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  symptomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  symptomText: {
    ...typography.body,
    color: colors.textPrimary,
    flex: 1,
  },
  stepCard: {
    flexDirection: 'row',
    marginBottom: spacing.md,
  },
  stepNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.sm,
    marginTop: 2,
  },
  stepNumberText: {
    ...typography.label,
    color: colors.white,
    fontWeight: '700',
  },
  stepContent: {
    flex: 1,
  },
  stepInstruction: {
    ...typography.body,
    color: colors.textPrimary,
    lineHeight: 22,
  },
  warningBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.xs,
    backgroundColor: colors.warning + '10',
    borderRadius: 8,
    padding: spacing.sm,
    marginTop: spacing.xs,
  },
  warningText: {
    ...typography.bodySmall,
    color: colors.warning,
    flex: 1,
    fontWeight: '500',
  },
  doNotCard: {
    borderWidth: 1,
    borderColor: colors.danger + '30',
    backgroundColor: colors.danger + '05',
  },
  doNotTitle: {
    ...typography.h3,
    color: colors.danger,
    marginBottom: spacing.md,
  },
  doNotRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  doNotText: {
    ...typography.body,
    color: colors.textPrimary,
    flex: 1,
  },
  actions: {
    marginTop: spacing.md,
  },
});

export default FirstAidDetailScreen;

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';
import { typography } from '../../theme/typography';
import { Ionicons } from '@expo/vector-icons';

const ScanResultScreen = ({ navigation, route }) => {
  const { imageUri, results, petName } = route.params;

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical':
        return colors.danger;
      case 'high':
        return '#FF6B35';
      case 'moderate':
        return '#F7931E';
      default:
        return colors.success;
    }
  };

  const hasIssues = results && results.length > 0;

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={styles.title}>Scan Results</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.imageContainer}>
        <Image source={{ uri: imageUri }} style={styles.scannedImage} />
        {petName && (
          <View style={styles.petBadge}>
            <Ionicons name="paw" size={12} color={colors.white} />
            <Text style={styles.petBadgeText}>{petName}</Text>
          </View>
        )}
      </View>

      <View style={styles.resultsContainer}>
        {!hasIssues ? (
          <View style={styles.noIssuesContainer}>
            <View style={styles.successIcon}>
              <Ionicons name="checkmark-circle" size={60} color={colors.success} />
            </View>
            <Text style={styles.noIssuesTitle}>No Issues Detected</Text>
            <Text style={styles.noIssuesText}>
              Our AI analysis did not detect any obvious health issues. However, if you notice any concerning symptoms, please consult a veterinarian.
            </Text>
          </View>
        ) : (
          <>
            <View style={styles.alertBanner}>
              <Ionicons name="warning" size={24} color={colors.white} />
              <Text style={styles.alertText}>
                {results.length} Potential Issue{results.length > 1 ? 's' : ''} Detected
              </Text>
            </View>

            {results.map((result, index) => (
              <View key={index} style={styles.resultCard}>
                <View style={styles.resultHeader}>
                  <Text style={styles.diseaseName}>{result.disease.name}</Text>
                  <View style={[
                    styles.severityBadge,
                    { backgroundColor: getSeverityColor(result.disease.severity) }
                  ]}>
                    <Text style={styles.severityText}>
                      {result.disease.severity.toUpperCase()}
                    </Text>
                  </View>
                </View>

                <View style={styles.confidenceBar}>
                  <View style={[
                    styles.confidenceFill,
                    { width: `${result.confidence}%` }
                  ]} />
                  <Text style={styles.confidenceText}>
                    {result.confidence}% Confidence
                  </Text>
                </View>

                <Text style={styles.description}>{result.disease.description}</Text>

                <View style={styles.symptomsSection}>
                  <Text style={styles.sectionTitle}>Symptoms:</Text>
                  <View style={styles.symptomsList}>
                    {result.disease.symptoms.map((symptom, idx) => (
                      <View key={idx} style={styles.symptomTag}>
                        <Text style={styles.symptomText}>{symptom}</Text>
                      </View>
                    ))}
                  </View>
                </View>

                <View style={styles.actionsSection}>
                  <Text style={styles.sectionTitle}>Suggested Actions:</Text>
                  {result.disease.suggestedActions.map((action, idx) => (
                    <View key={idx} style={styles.actionItem}>
                      <Ionicons name="checkmark-circle" size={16} color={colors.primary} />
                      <Text style={styles.actionText}>{action}</Text>
                    </View>
                  ))}
                </View>

                <View style={styles.urgencySection}>
                  <Ionicons name="time" size={16} color={getSeverityColor(result.disease.severity)} />
                  <Text style={[
                    styles.urgencyText,
                    { color: getSeverityColor(result.disease.severity) }
                  ]}>
                    {result.disease.urgency}
                  </Text>
                </View>
              </View>
            ))}
          </>
        )}
      </View>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.vetButton}
          onPress={() => navigation.navigate('VetList', { emergency: hasIssues })}
        >
          <Ionicons name="medical" size={20} color={colors.white} />
          <Text style={styles.vetButtonText}>
            {hasIssues ? 'Find Nearby Vet' : 'Consult a Vet'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.newScanButton}
          onPress={() => navigation.navigate('DiseaseScanner')}
        >
          <Ionicons name="scan" size={20} color={colors.primary} />
          <Text style={styles.newScanButtonText}>New Scan</Text>
        </TouchableOpacity>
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
  imageContainer: {
    position: 'relative',
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  scannedImage: {
    width: '100%',
    height: 200,
    borderRadius: 16,
  },
  petBadge: {
    position: 'absolute',
    bottom: spacing.sm,
    left: spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.7)',
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
    borderRadius: 12,
  },
  petBadgeText: {
    color: colors.white,
    fontSize: 12,
    marginLeft: spacing.xs,
  },
  resultsContainer: {
    padding: spacing.lg,
  },
  noIssuesContainer: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
  },
  successIcon: {
    marginBottom: spacing.md,
  },
  noIssuesTitle: {
    ...typography.h2,
    color: colors.success,
    marginBottom: spacing.sm,
  },
  noIssuesText: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  alertBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.danger,
    padding: spacing.md,
    borderRadius: 12,
    marginBottom: spacing.md,
  },
  alertText: {
    color: colors.white,
    fontWeight: '600',
    marginLeft: spacing.sm,
  },
  resultCard: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: spacing.lg,
    marginBottom: spacing.md,
    shadowColor: colors.text,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  resultHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  diseaseName: {
    ...typography.h3,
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
    fontSize: 10,
    fontWeight: '700',
  },
  confidenceBar: {
    height: 8,
    backgroundColor: colors.border,
    borderRadius: 4,
    marginBottom: spacing.sm,
    overflow: 'hidden',
  },
  confidenceFill: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: 4,
  },
  confidenceText: {
    ...typography.caption,
    color: colors.textSecondary,
    textAlign: 'right',
    marginTop: spacing.xs,
  },
  description: {
    ...typography.body,
    color: colors.text,
    marginBottom: spacing.md,
  },
  symptomsSection: {
    marginBottom: spacing.md,
  },
  sectionTitle: {
    ...typography.caption,
    color: colors.text,
    fontWeight: '600',
    marginBottom: spacing.sm,
  },
  symptomsList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  symptomTag: {
    backgroundColor: colors.background,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
    borderRadius: 8,
  },
  symptomText: {
    fontSize: 12,
    color: colors.textSecondary,
    textTransform: 'capitalize',
  },
  actionsSection: {
    marginBottom: spacing.md,
  },
  actionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  actionText: {
    ...typography.body,
    color: colors.text,
    marginLeft: spacing.xs,
    flex: 1,
  },
  urgencySection: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    padding: spacing.sm,
    borderRadius: 8,
  },
  urgencyText: {
    ...typography.caption,
    fontWeight: '600',
    marginLeft: spacing.xs,
  },
  footer: {
    padding: spacing.lg,
    paddingTop: 0,
  },
  vetButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    padding: spacing.md,
    borderRadius: 12,
    marginBottom: spacing.md,
  },
  vetButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '600',
    marginLeft: spacing.sm,
  },
  newScanButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.primary,
    padding: spacing.md,
    borderRadius: 12,
  },
  newScanButtonText: {
    color: colors.primary,
    fontSize: 16,
    fontWeight: '600',
    marginLeft: spacing.sm,
  },
});

export default ScanResultScreen;

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Linking,
  Alert,
} from 'react-native';
import { getVetById } from '../../data/vets';
import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';
import { typography } from '../../theme/typography';
import { Ionicons } from '@expo/vector-icons';

const VetDetailScreen = ({ navigation, route }) => {
  const { vetId } = route.params;
  const vet = getVetById(vetId);

  if (!vet) {
    return (
      <View style={styles.container}>
        <Text>Veterinarian not found</Text>
      </View>
    );
  }

  const handleCall = () => {
    Linking.openURL(`tel:${vet.phone}`).catch(() => {
      Alert.alert('Error', 'Could not open phone dialer');
    });
  };

  const handleEmail = () => {
    Linking.openURL(`mailto:${vet.email}`).catch(() => {
      Alert.alert('Error', 'Could not open email app');
    });
  };

  const handleDirections = () => {
    const url = `https://maps.google.com/?q=${vet.location.lat},${vet.location.lng}`;
    Linking.openURL(url).catch(() => {
      Alert.alert('Error', 'Could not open maps');
    });
  };

  const handleBookAppointment = () => {
    Alert.alert(
      'Book Appointment',
      `Would you like to book an appointment with ${vet.name}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Call Now',
          onPress: handleCall,
        },
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={styles.title}>Veterinarian Details</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.profileSection}>
        <View style={styles.profileImageContainer}>
          <Text style={styles.profileInitials}>
            {vet.name.split(' ').map(n => n[0]).join('')}
          </Text>
        </View>
        <Text style={styles.vetName}>{vet.name}</Text>
        <Text style={styles.specialty}>{vet.specialty}</Text>
        
        {vet.emergency && (
          <View style={styles.emergencyBadge}>
            <Ionicons name="medical" size={16} color={colors.white} />
            <Text style={styles.emergencyBadgeText}>24/7 Emergency Care</Text>
          </View>
        )}
      </View>

      <View style={styles.ratingSection}>
        <View style={styles.ratingRow}>
          <Ionicons name="star" size={24} color="#FFD700" />
          <Text style={styles.ratingValue}>{vet.rating}</Text>
          <Text style={styles.ratingLabel}>/ 5.0</Text>
        </View>
        <Text style={styles.ratingText}>Excellent rating from pet owners</Text>
      </View>

      <View style={styles.infoSection}>
        <Text style={styles.sectionTitle}>Contact Information</Text>
        
        <TouchableOpacity style={styles.contactButton} onPress={handleCall}>
          <Ionicons name="call" size={20} color={colors.primary} />
          <Text style={styles.contactButtonText}>{vet.phone}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.contactButton} onPress={handleEmail}>
          <Ionicons name="mail" size={20} color={colors.primary} />
          <Text style={styles.contactButtonText}>{vet.email}</Text>
        </TouchableOpacity>

        <View style={styles.contactButton}>
          <Ionicons name="location" size={20} color={colors.primary} />
          <Text style={styles.contactAddress}>{vet.address}</Text>
        </View>
      </View>

      <View style={styles.infoSection}>
        <Text style={styles.sectionTitle}>Working Hours</Text>
        <View style={styles.hoursCard}>
          <Ionicons name="time" size={24} color={colors.primary} />
          <Text style={styles.hoursText}>{vet.availableHours}</Text>
        </View>
        {vet.is24Hour && (
          <View style={styles.twentyFourSevenBadge}>
            <Text style={styles.twentyFourSevenText}>Open 24 Hours</Text>
          </View>
        )}
      </View>

      <View style={styles.infoSection}>
        <Text style={styles.sectionTitle}>Services Offered</Text>
        <View style={styles.servicesGrid}>
          {vet.services.map((service, index) => (
            <View key={index} style={styles.serviceTag}>
              <Ionicons name="checkmark-circle" size={16} color={colors.success} />
              <Text style={styles.serviceText}>{service}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.actionButtons}>
        <TouchableOpacity
          style={[styles.actionButton, styles.callButton]}
          onPress={handleCall}
        >
          <Ionicons name="call" size={20} color={colors.white} />
          <Text style={styles.actionButtonText}>Call Now</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.actionButton, styles.directionsButton]}
          onPress={handleDirections}
        >
          <Ionicons name="navigate" size={20} color={colors.white} />
          <Text style={styles.actionButtonText}>Get Directions</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={styles.bookButton}
        onPress={handleBookAppointment}
      >
        <Ionicons name="calendar" size={20} color={colors.white} />
        <Text style={styles.bookButtonText}>Book Appointment</Text>
      </TouchableOpacity>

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
  title: {
    ...typography.h2,
    color: colors.text,
  },
  profileSection: {
    alignItems: 'center',
    paddingVertical: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  profileImageContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  profileInitials: {
    ...typography.h1,
    color: colors.white,
    fontWeight: '700',
  },
  vetName: {
    ...typography.h2,
    color: colors.text,
  },
  specialty: {
    ...typography.body,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  emergencyBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.danger,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: 20,
    marginTop: spacing.sm,
  },
  emergencyBadgeText: {
    color: colors.white,
    marginLeft: spacing.xs,
    fontWeight: '600',
  },
  ratingSection: {
    alignItems: 'center',
    paddingVertical: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingValue: {
    ...typography.h1,
    color: colors.text,
    marginHorizontal: spacing.xs,
  },
  ratingLabel: {
    ...typography.body,
    color: colors.textSecondary,
  },
  ratingText: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  infoSection: {
    padding: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  sectionTitle: {
    ...typography.caption,
    color: colors.text,
    fontWeight: '700',
    marginBottom: spacing.md,
  },
  contactButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
  },
  contactButtonText: {
    ...typography.body,
    color: colors.primary,
    marginLeft: spacing.sm,
    fontWeight: '600',
  },
  contactAddress: {
    ...typography.body,
    color: colors.text,
    marginLeft: spacing.sm,
    flex: 1,
  },
  hoursCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    padding: spacing.md,
    borderRadius: 12,
  },
  hoursText: {
    ...typography.body,
    color: colors.text,
    marginLeft: spacing.sm,
    flex: 1,
  },
  twentyFourSevenBadge: {
    backgroundColor: colors.success,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: 8,
    alignSelf: 'flex-start',
    marginTop: spacing.sm,
  },
  twentyFourSevenText: {
    color: colors.white,
    fontWeight: '600',
  },
  servicesGrid: {
    gap: spacing.sm,
  },
  serviceTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: 8,
  },
  serviceText: {
    ...typography.body,
    color: colors.text,
    marginLeft: spacing.sm,
  },
  actionButtons: {
    flexDirection: 'row',
    padding: spacing.lg,
    gap: spacing.md,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.md,
    borderRadius: 12,
  },
  callButton: {
    backgroundColor: colors.primary,
  },
  directionsButton: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  actionButtonText: {
    color: colors.white,
    marginLeft: spacing.xs,
    fontWeight: '600',
  },
  bookButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.success,
    marginHorizontal: spacing.lg,
    padding: spacing.md,
    borderRadius: 12,
  },
  bookButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '600',
    marginLeft: spacing.sm,
  },
});

export default VetDetailScreen;

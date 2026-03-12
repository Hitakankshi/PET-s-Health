import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Linking from 'expo-linking';
import * as Haptics from 'expo-haptics';
import Header from '../../components/common/Header';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import FirstAidCard from '../../components/emergency/FirstAidCard';
import EmergencyContactCard from '../../components/emergency/EmergencyContactCard';
import { emergencies } from '../../data/emergencies';
import { getItem, setItem } from '../../services/storage';
import { STORAGE_KEYS } from '../../utils/constants';
import { generateId } from '../../utils/helpers';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing } from '../../theme/spacing';

const EmergencyScreen = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [contacts, setContacts] = useState([]);
  const [showAddContact, setShowAddContact] = useState(false);
  const [contactForm, setContactForm] = useState({ name: '', phone: '', type: 'vet' });

  useEffect(() => {
    loadContacts();
  }, []);

  const loadContacts = async () => {
    const stored = await getItem(STORAGE_KEYS.EMERGENCY_CONTACTS, []);
    setContacts(stored);
  };

  const handleCallVet = async () => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    const defaultContact = contacts.find((c) => c.isDefault);
    if (defaultContact) {
      Linking.openURL(`tel:${defaultContact.phone}`);
    } else if (contacts.length > 0) {
      Linking.openURL(`tel:${contacts[0].phone}`);
    } else {
      Alert.alert(
        'No Emergency Contacts',
        'Please add a vet or emergency contact first.',
        [{ text: 'OK' }]
      );
    }
  };

  const handleAddContact = async () => {
    if (!contactForm.name.trim() || !contactForm.phone.trim()) {
      Alert.alert('Error', 'Name and phone number are required.');
      return;
    }
    const newContact = {
      id: generateId(),
      name: contactForm.name,
      phone: contactForm.phone,
      type: contactForm.type,
      address: null,
      isDefault: contacts.length === 0,
    };
    const updated = [...contacts, newContact];
    setContacts(updated);
    await setItem(STORAGE_KEYS.EMERGENCY_CONTACTS, updated);
    setContactForm({ name: '', phone: '', type: 'vet' });
    setShowAddContact(false);
  };

  const handleDeleteContact = async (id) => {
    Alert.alert('Delete Contact', 'Remove this emergency contact?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          const updated = contacts.filter((c) => c.id !== id);
          setContacts(updated);
          await setItem(STORAGE_KEYS.EMERGENCY_CONTACTS, updated);
        },
      },
    ]);
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <Header title="Emergency Help" onBack={() => navigation.goBack()} />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Call Vet Button */}
        <TouchableOpacity style={styles.callVetBtn} onPress={handleCallVet} activeOpacity={0.8}>
          <Ionicons name="call" size={28} color={colors.white} />
          <Text style={styles.callVetText}>Call Vet Now</Text>
        </TouchableOpacity>

        {/* Emergency Contacts */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Emergency Contacts</Text>
            <TouchableOpacity onPress={() => setShowAddContact(!showAddContact)}>
              <Ionicons
                name={showAddContact ? 'close-circle' : 'add-circle'}
                size={28}
                color={colors.primary}
              />
            </TouchableOpacity>
          </View>

          {showAddContact && (
            <View style={styles.addForm}>
              <Input
                label="Name"
                value={contactForm.name}
                onChangeText={(v) => setContactForm((p) => ({ ...p, name: v }))}
                placeholder="e.g., Dr. Smith Vet Clinic"
              />
              <Input
                label="Phone"
                value={contactForm.phone}
                onChangeText={(v) => setContactForm((p) => ({ ...p, phone: v }))}
                placeholder="e.g., +1-555-0123"
                keyboardType="phone-pad"
              />
              <Button title="Add Contact" onPress={handleAddContact} size="small" />
            </View>
          )}

          {contacts.map((contact) => (
            <EmergencyContactCard
              key={contact.id}
              contact={contact}
              onDelete={() => handleDeleteContact(contact.id)}
            />
          ))}

          {contacts.length === 0 && !showAddContact && (
            <Text style={styles.noContacts}>
              No emergency contacts added. Tap + to add your vet's number.
            </Text>
          )}
        </View>

        {/* First Aid Guides */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>First Aid Guides</Text>
          <View style={styles.firstAidGrid}>
            {emergencies.map((em) => (
              <View key={em.id} style={styles.firstAidItem}>
                <FirstAidCard
                  emergency={em}
                  onPress={() => navigation.navigate('FirstAidDetail', { emergencyId: em.id })}
                />
              </View>
            ))}
          </View>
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
  callVetBtn: {
    backgroundColor: colors.danger,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.md,
    paddingVertical: spacing.lg,
    borderRadius: 16,
    marginBottom: spacing.lg,
    shadowColor: colors.danger,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 6,
  },
  callVetText: {
    ...typography.h2,
    color: colors.white,
  },
  section: {
    marginBottom: spacing.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  sectionTitle: {
    ...typography.h3,
    color: colors.textPrimary,
  },
  addForm: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: spacing.md,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  noContacts: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    textAlign: 'center',
    paddingVertical: spacing.lg,
  },
  firstAidGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  firstAidItem: {
    width: '31%',
  },
});

export default EmergencyScreen;

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Card from '../common/Card';
import PetAvatar from '../profile/PetAvatar';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing } from '../../theme/spacing';
import { getPetTypeEmoji } from '../../utils/helpers';

const PetSummaryCard = ({ pet, onPress }) => {
  if (!pet) return null;

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
      <Card style={styles.card}>
        <View style={styles.row}>
          <PetAvatar photo={pet.photo} petType={pet.type} size={56} />
          <View style={styles.info}>
            <View style={styles.nameRow}>
              <Text style={styles.name}>{pet.name}</Text>
              <Text style={styles.emoji}>{getPetTypeEmoji(pet.type)}</Text>
            </View>
            <Text style={styles.breed}>{pet.breed || pet.type}</Text>
            <View style={styles.statsRow}>
              {pet.age > 0 && (
                <View style={styles.stat}>
                  <Ionicons name="calendar-outline" size={13} color={colors.textSecondary} />
                  <Text style={styles.statText}>{pet.age} yr</Text>
                </View>
              )}
              {pet.weight > 0 && (
                <View style={styles.stat}>
                  <Ionicons name="scale-outline" size={13} color={colors.textSecondary} />
                  <Text style={styles.statText}>{pet.weight} kg</Text>
                </View>
              )}
            </View>
          </View>
          <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
        </View>
      </Card>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    marginBottom: spacing.md,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  info: {
    flex: 1,
    marginLeft: spacing.md,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  name: {
    ...typography.h3,
    color: colors.textPrimary,
  },
  emoji: {
    fontSize: 18,
  },
  breed: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginTop: 2,
  },
  statsRow: {
    flexDirection: 'row',
    gap: spacing.md,
    marginTop: spacing.xs,
  },
  stat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  statText: {
    ...typography.caption,
    color: colors.textSecondary,
  },
});

export default PetSummaryCard;

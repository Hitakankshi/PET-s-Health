import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Card from '../common/Card';
import PetAvatar from './PetAvatar';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing } from '../../theme/spacing';
import { getPetTypeEmoji } from '../../utils/helpers';

const PetCard = ({ pet, isActive, onPress, onLongPress }) => {
  return (
    <TouchableOpacity onPress={onPress} onLongPress={onLongPress} activeOpacity={0.7}>
      <Card style={[styles.card, isActive && styles.activeCard]}>
        <View style={styles.row}>
          <PetAvatar photo={pet.photo} petType={pet.type} size={56} />
          <View style={styles.info}>
            <View style={styles.nameRow}>
              <Text style={styles.name}>{pet.name}</Text>
              <Text style={styles.emoji}>{getPetTypeEmoji(pet.type)}</Text>
              {isActive && (
                <View style={styles.activeBadge}>
                  <Text style={styles.activeBadgeText}>Active</Text>
                </View>
              )}
            </View>
            <Text style={styles.breed}>{pet.breed || 'No breed specified'}</Text>
            <View style={styles.stats}>
              {pet.age > 0 && (
                <Text style={styles.stat}>
                  <Ionicons name="calendar-outline" size={12} color={colors.textSecondary} /> {pet.age} yr
                </Text>
              )}
              {pet.weight > 0 && (
                <Text style={styles.stat}>
                  <Ionicons name="scale-outline" size={12} color={colors.textSecondary} /> {pet.weight} kg
                </Text>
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
    marginHorizontal: spacing.md,
    marginBottom: spacing.sm,
  },
  activeCard: {
    borderWidth: 2,
    borderColor: colors.primary,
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
    fontSize: 16,
  },
  activeBadge: {
    backgroundColor: colors.primaryLight,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: 8,
    marginLeft: spacing.xs,
  },
  activeBadgeText: {
    ...typography.caption,
    color: colors.primaryDark,
    fontWeight: '600',
  },
  breed: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginTop: 2,
  },
  stats: {
    flexDirection: 'row',
    gap: spacing.md,
    marginTop: spacing.xs,
  },
  stat: {
    ...typography.caption,
    color: colors.textSecondary,
  },
});

export default PetCard;

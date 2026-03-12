import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing } from '../../theme/spacing';
import { formatDate } from '../../utils/helpers';

const VaccinationItem = ({ vaccination, onDelete }) => {
  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>
        <Ionicons name="medkit" size={20} color={colors.primary} />
      </View>
      <View style={styles.info}>
        <Text style={styles.name}>{vaccination.name}</Text>
        <Text style={styles.date}>Date: {formatDate(vaccination.date)}</Text>
        {vaccination.nextDueDate && (
          <Text style={styles.nextDue}>Next due: {formatDate(vaccination.nextDueDate)}</Text>
        )}
        {vaccination.vetName && (
          <Text style={styles.vet}>Vet: {vaccination.vetName}</Text>
        )}
      </View>
      {onDelete && (
        <TouchableOpacity onPress={onDelete} style={styles.deleteBtn}>
          <Ionicons name="trash-outline" size={18} color={colors.danger} />
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    borderRadius: 12,
    padding: spacing.sm + 4,
    marginBottom: spacing.sm,
  },
  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  info: {
    flex: 1,
    marginLeft: spacing.sm,
  },
  name: {
    ...typography.label,
    color: colors.textPrimary,
  },
  date: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: 2,
  },
  nextDue: {
    ...typography.caption,
    color: colors.warning,
    marginTop: 2,
  },
  vet: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: 2,
  },
  deleteBtn: {
    padding: spacing.sm,
  },
});

export default VaccinationItem;

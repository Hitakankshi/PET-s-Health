import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Modal, ScrollView, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing } from '../../theme/spacing';

const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

const DateTimePicker = ({ value, onChange, label }) => {
  const [showModal, setShowModal] = useState(false);
  const date = value ? new Date(value) : new Date();

  const [year, setYear] = useState(date.getFullYear());
  const [month, setMonth] = useState(date.getMonth());
  const [day, setDay] = useState(date.getDate());
  const [hour, setHour] = useState(date.getHours());
  const [minute, setMinute] = useState(date.getMinutes());

  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const handleConfirm = () => {
    const selected = new Date(year, month, Math.min(day, daysInMonth), hour, minute);
    onChange(selected.toISOString());
    setShowModal(false);
  };

  const displayValue = value
    ? new Date(value).toLocaleString('en-US', {
        year: 'numeric', month: 'short', day: 'numeric',
        hour: '2-digit', minute: '2-digit',
      })
    : 'Select date & time';

  return (
    <View style={styles.container}>
      {label && <Text style={styles.label}>{label}</Text>}
      <TouchableOpacity style={styles.picker} onPress={() => setShowModal(true)}>
        <Ionicons name="calendar-outline" size={20} color={colors.textSecondary} />
        <Text style={[styles.pickerText, !value && styles.placeholder]}>{displayValue}</Text>
      </TouchableOpacity>

      <Modal visible={showModal} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modal}>
            <View style={styles.modalHeader}>
              <TouchableOpacity onPress={() => setShowModal(false)}>
                <Text style={styles.cancelBtn}>Cancel</Text>
              </TouchableOpacity>
              <Text style={styles.modalTitle}>Select Date & Time</Text>
              <TouchableOpacity onPress={handleConfirm}>
                <Text style={styles.confirmBtn}>Done</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.dateRow}>
              <View style={styles.column}>
                <Text style={styles.colLabel}>Month</Text>
                <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
                  {months.map((m, i) => (
                    <TouchableOpacity
                      key={m}
                      style={[styles.option, month === i && styles.optionActive]}
                      onPress={() => setMonth(i)}
                    >
                      <Text style={[styles.optionText, month === i && styles.optionTextActive]}>{m}</Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </View>

              <View style={styles.column}>
                <Text style={styles.colLabel}>Day</Text>
                <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
                  {Array.from({ length: daysInMonth }, (_, i) => i + 1).map((d) => (
                    <TouchableOpacity
                      key={d}
                      style={[styles.option, day === d && styles.optionActive]}
                      onPress={() => setDay(d)}
                    >
                      <Text style={[styles.optionText, day === d && styles.optionTextActive]}>{d}</Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </View>

              <View style={styles.column}>
                <Text style={styles.colLabel}>Hour</Text>
                <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
                  {Array.from({ length: 24 }, (_, i) => i).map((h) => (
                    <TouchableOpacity
                      key={h}
                      style={[styles.option, hour === h && styles.optionActive]}
                      onPress={() => setHour(h)}
                    >
                      <Text style={[styles.optionText, hour === h && styles.optionTextActive]}>
                        {String(h).padStart(2, '0')}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </View>

              <View style={styles.column}>
                <Text style={styles.colLabel}>Min</Text>
                <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
                  {Array.from({ length: 12 }, (_, i) => i * 5).map((m) => (
                    <TouchableOpacity
                      key={m}
                      style={[styles.option, minute === m && styles.optionActive]}
                      onPress={() => setMinute(m)}
                    >
                      <Text style={[styles.optionText, minute === m && styles.optionTextActive]}>
                        {String(m).padStart(2, '0')}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </View>
            </View>

            <View style={styles.yearRow}>
              <TouchableOpacity onPress={() => setYear((y) => y - 1)}>
                <Ionicons name="chevron-back" size={20} color={colors.primary} />
              </TouchableOpacity>
              <Text style={styles.yearText}>{year}</Text>
              <TouchableOpacity onPress={() => setYear((y) => y + 1)}>
                <Ionicons name="chevron-forward" size={20} color={colors.primary} />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.md,
  },
  label: {
    ...typography.label,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  picker: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 4,
  },
  pickerText: {
    ...typography.body,
    color: colors.textPrimary,
  },
  placeholder: {
    color: colors.disabled,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modal: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: spacing.md,
    maxHeight: '60%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  modalTitle: {
    ...typography.h3,
    color: colors.textPrimary,
  },
  cancelBtn: {
    ...typography.body,
    color: colors.textSecondary,
  },
  confirmBtn: {
    ...typography.body,
    color: colors.primary,
    fontWeight: '600',
  },
  dateRow: {
    flexDirection: 'row',
    gap: spacing.xs,
    marginTop: spacing.md,
  },
  column: {
    flex: 1,
  },
  colLabel: {
    ...typography.caption,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.xs,
  },
  scroll: {
    maxHeight: 200,
  },
  option: {
    paddingVertical: spacing.sm,
    alignItems: 'center',
    borderRadius: 8,
  },
  optionActive: {
    backgroundColor: colors.primaryLight,
  },
  optionText: {
    ...typography.bodySmall,
    color: colors.textPrimary,
  },
  optionTextActive: {
    color: colors.primaryDark,
    fontWeight: '600',
  },
  yearRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing.lg,
    marginTop: spacing.md,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  yearText: {
    ...typography.h3,
    color: colors.textPrimary,
  },
});

export default DateTimePicker;

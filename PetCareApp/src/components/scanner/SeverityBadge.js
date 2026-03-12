import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { SEVERITY_LEVELS } from '../../utils/constants';

const SeverityBadge = ({ severity }) => {
  const info = SEVERITY_LEVELS[severity] || SEVERITY_LEVELS.low;

  return (
    <View style={[styles.badge, { backgroundColor: info.color + '20' }]}>
      <View style={[styles.dot, { backgroundColor: info.color }]} />
      <Text style={[styles.text, { color: info.color }]}>{info.label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 5,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  text: {
    ...typography.caption,
    fontWeight: '600',
  },
});

export default SeverityBadge;

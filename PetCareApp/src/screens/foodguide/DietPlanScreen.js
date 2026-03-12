import React from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { usePets } from '../../context/PetContext';
import Header from '../../components/common/Header';
import DietCard from '../../components/foodguide/DietCard';
import EmptyState from '../../components/common/EmptyState';
import { getDietPlan } from '../../services/foodDatabase';
import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';

const DietPlanScreen = ({ navigation, route }) => {
  const petType = route.params?.petType;
  const { activePet } = usePets();
  const insets = useSafeAreaInsets();

  const pet = activePet;
  const type = petType || pet?.type || 'dog';
  const age = pet?.age || 3;

  const plan = getDietPlan(type, age);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <Header
        title="Diet Plan"
        subtitle={pet ? `For ${pet.name}` : `For ${type}`}
        onBack={() => navigation.goBack()}
      />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {plan ? (
          <DietCard plan={plan} />
        ) : (
          <EmptyState
            icon="nutrition-outline"
            title="No Diet Plan Available"
            message="We don't have a specific diet plan for this configuration yet."
          />
        )}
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
    paddingBottom: spacing.xxl,
  },
});

export default DietPlanScreen;

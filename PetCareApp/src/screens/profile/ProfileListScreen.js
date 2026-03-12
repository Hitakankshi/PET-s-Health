import React from 'react';
import { View, FlatList, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { usePets } from '../../context/PetContext';
import { useApp } from '../../context/AppContext';
import Header from '../../components/common/Header';
import PetCard from '../../components/profile/PetCard';
import EmptyState from '../../components/common/EmptyState';
import Button from '../../components/common/Button';
import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';

const ProfileListScreen = ({ navigation }) => {
  const { pets, deletePet, loading } = usePets();
  const { activePetId, setActivePetId } = useApp();
  const insets = useSafeAreaInsets();

  const handleDelete = (pet) => {
    Alert.alert(
      'Delete Pet',
      `Are you sure you want to delete ${pet.name}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => deletePet(pet.id) },
      ]
    );
  };

  const handleLongPress = (pet) => {
    Alert.alert(
      pet.name,
      'What would you like to do?',
      [
        { text: 'Set as Active', onPress: () => setActivePetId(pet.id) },
        { text: 'Edit', onPress: () => navigation.navigate('AddEditPet', { petId: pet.id }) },
        { text: 'Delete', style: 'destructive', onPress: () => handleDelete(pet) },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <Header
        title="My Pets"
        rightAction={
          <TouchableOpacity
            onPress={() => navigation.navigate('AddEditPet')}
            style={styles.addButton}
          >
            <Ionicons name="add-circle" size={32} color={colors.primary} />
          </TouchableOpacity>
        }
      />

      {pets.length === 0 ? (
        <EmptyState
          icon="paw"
          title="No Pets Yet"
          message="Add your first pet to get started with health tracking"
        >
          <Button
            title="Add Pet"
            onPress={() => navigation.navigate('AddEditPet')}
            icon={<Ionicons name="add" size={20} color={colors.white} />}
          />
        </EmptyState>
      ) : (
        <FlatList
          data={pets}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <PetCard
              pet={item}
              isActive={item.id === activePetId}
              onPress={() => navigation.navigate('PetDetail', { petId: item.id })}
              onLongPress={() => handleLongPress(item)}
            />
          )}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  list: {
    paddingTop: spacing.sm,
    paddingBottom: spacing.xl,
  },
  addButton: {
    padding: spacing.xs,
  },
});

export default ProfileListScreen;

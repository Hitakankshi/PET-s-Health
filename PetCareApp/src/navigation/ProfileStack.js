import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import ProfileListScreen from '../screens/profile/ProfileListScreen';
import AddEditPetScreen from '../screens/profile/AddEditPetScreen';
import PetDetailScreen from '../screens/profile/PetDetailScreen';

const Stack = createStackNavigator();

const ProfileStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="ProfileList" component={ProfileListScreen} />
      <Stack.Screen name="AddEditPet" component={AddEditPetScreen} />
      <Stack.Screen name="PetDetail" component={PetDetailScreen} />
    </Stack.Navigator>
  );
};

export default ProfileStack;

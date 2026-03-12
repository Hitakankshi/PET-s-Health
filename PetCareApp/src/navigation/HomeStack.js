import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from '../screens/home/HomeScreen';
import EmergencyScreen from '../screens/emergency/EmergencyScreen';
import FirstAidDetailScreen from '../screens/emergency/FirstAidDetailScreen';

const Stack = createStackNavigator();

const HomeStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="HomeMain" component={HomeScreen} />
      <Stack.Screen name="Emergency" component={EmergencyScreen} />
      <Stack.Screen name="FirstAidDetail" component={FirstAidDetailScreen} />
    </Stack.Navigator>
  );
};

export default HomeStack;

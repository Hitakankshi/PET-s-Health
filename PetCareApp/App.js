import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import AppNavigator from './src/navigation/AppNavigator';
import { AuthProvider } from './src/context/AuthContext';
import { PetProvider } from './src/context/PetContext';

export default function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <PetProvider>
          <NavigationContainer>
            <StatusBar style="dark" />
            <AppNavigator />
          </NavigationContainer>
        </PetProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
}

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

// Auth Screens
import LoginScreen from '../screens/auth/LoginScreen';
import RegisterScreen from '../screens/auth/RegisterScreen';

// Main Screens
import HomeScreen from '../screens/home/HomeScreen';
import PetListScreen from '../screens/profile/PetListScreen';
import AddPetScreen from '../screens/profile/AddPetScreen';
import PetDetailScreen from '../screens/profile/PetDetailScreen';
import DiseaseScannerScreen from '../screens/scanner/DiseaseScannerScreen';
import ScanResultScreen from '../screens/scanner/ScanResultScreen';
import VetListScreen from '../screens/vet/VetListScreen';
import FoodGuideScreen from '../screens/foodguide/FoodGuideScreen';
import FoodDetailScreen from '../screens/foodguide/FoodDetailScreen';

import { useAuth } from '../context/AuthContext';
import { colors } from '../theme/colors';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// Auth Navigator
const AuthNavigator = () => (
  <Stack.Navigator
    screenOptions={{
      headerShown: false,
      cardStyle: { backgroundColor: colors.background },
    }}
  >
    <Stack.Screen name="Login" component={LoginScreen} />
    <Stack.Screen name="Register" component={RegisterScreen} />
  </Stack.Navigator>
);

// Home Stack Navigator
const HomeStackNavigator = () => (
  <Stack.Navigator
    screenOptions={{
      headerShown: false,
    }}
  >
    <Stack.Screen name="HomeMain" component={HomeScreen} />
    <Stack.Screen name="DiseaseScanner" component={DiseaseScannerScreen} />
    <Stack.Screen name="ScanResult" component={ScanResultScreen} />
    <Stack.Screen name="VetList" component={VetListScreen} />
    <Stack.Screen name="FoodGuide" component={FoodGuideScreen} />
    <Stack.Screen name="FoodDetail" component={FoodDetailScreen} />
  </Stack.Navigator>
);

// Profile Stack Navigator
const ProfileStackNavigator = () => (
  <Stack.Navigator
    screenOptions={{
      headerShown: false,
    }}
  >
    <Stack.Screen name="PetList" component={PetListScreen} />
    <Stack.Screen name="AddPet" component={AddPetScreen} />
    <Stack.Screen name="PetDetail" component={PetDetailScreen} />
  </Stack.Navigator>
);

// Vet Stack Navigator
const VetStackNavigator = () => (
  <Stack.Navigator
    screenOptions={{
      headerShown: false,
    }}
  >
    <Stack.Screen name="VetListMain" component={VetListScreen} />
  </Stack.Navigator>
);

// Food Stack Navigator
const FoodStackNavigator = () => (
  <Stack.Navigator
    screenOptions={{
      headerShown: false,
    }}
  >
    <Stack.Screen name="FoodGuideMain" component={FoodGuideScreen} />
    <Stack.Screen name="FoodDetail" component={FoodDetailScreen} />
  </Stack.Navigator>
);

// Main Tab Navigator
const MainTabNavigator = () => (
  <Tab.Navigator
    screenOptions={({ route }) => ({
      headerShown: false,
      tabBarIcon: ({ focused, color, size }) => {
        let iconName;

        if (route.name === 'Home') {
          iconName = focused ? 'home' : 'home-outline';
        } else if (route.name === 'Profile') {
          iconName = focused ? 'paw' : 'paw-outline';
        } else if (route.name === 'Vets') {
          iconName = focused ? 'medical' : 'medical-outline';
        } else if (route.name === 'Food') {
          iconName = focused ? 'restaurant' : 'restaurant-outline';
        }

        return <Ionicons name={iconName} size={size} color={color} />;
      },
      tabBarActiveTintColor: colors.primary,
      tabBarInactiveTintColor: colors.textSecondary,
      tabBarStyle: {
        backgroundColor: colors.surface,
        borderTopWidth: 0,
        elevation: 8,
        shadowColor: colors.text,
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        paddingBottom: 8,
        paddingTop: 8,
        height: 64,
      },
      tabBarLabelStyle: {
        fontSize: 12,
        fontWeight: '500',
      },
    })}
  >
    <Tab.Screen name="Home" component={HomeStackNavigator} />
    <Tab.Screen name="Food" component={FoodStackNavigator} />
    <Tab.Screen name="Vets" component={VetStackNavigator} />
    <Tab.Screen name="Profile" component={ProfileStackNavigator} />
  </Tab.Navigator>
);

// Root Navigator
const AppNavigator = () => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return null; // Or a loading screen
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {isAuthenticated ? (
          <Stack.Screen name="Main" component={MainTabNavigator} />
        ) : (
          <Stack.Screen name="Auth" component={AuthNavigator} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;

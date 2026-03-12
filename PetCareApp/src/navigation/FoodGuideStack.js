import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import FoodGuideScreen from '../screens/foodguide/FoodGuideScreen';
import FoodDetailScreen from '../screens/foodguide/FoodDetailScreen';
import DietPlanScreen from '../screens/foodguide/DietPlanScreen';

const Stack = createStackNavigator();

const FoodGuideStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="FoodGuideMain" component={FoodGuideScreen} />
      <Stack.Screen name="FoodDetail" component={FoodDetailScreen} />
      <Stack.Screen name="DietPlan" component={DietPlanScreen} />
    </Stack.Navigator>
  );
};

export default FoodGuideStack;

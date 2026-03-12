import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import RemindersScreen from '../screens/reminders/RemindersScreen';
import AddReminderScreen from '../screens/reminders/AddReminderScreen';

const Stack = createStackNavigator();

const RemindersStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="RemindersMain" component={RemindersScreen} />
      <Stack.Screen name="AddReminder" component={AddReminderScreen} />
    </Stack.Navigator>
  );
};

export default RemindersStack;

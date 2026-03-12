import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import ScannerScreen from '../screens/scanner/ScannerScreen';
import ScanResultScreen from '../screens/scanner/ScanResultScreen';

const Stack = createStackNavigator();

const ScannerStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="ScannerMain" component={ScannerScreen} />
      <Stack.Screen name="ScanResult" component={ScanResultScreen} />
    </Stack.Navigator>
  );
};

export default ScannerStack;

import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AdminDashboardScreen from '../screens/AdminDashboardScreen';
import AdminPrenotazioniScreen from '../screens/AdminPrenotazioniScreen';
import AdminUtentiScreen from '../screens/AdminUtentiScreen';
import AdminOrariScreen from '../screens/AdminOrariScreen';

const Stack = createNativeStackNavigator();

export default function AdminStack() {
  return (
    <Stack.Navigator 
      screenOptions={{ 
        headerShown: false,
        gestureEnabled: true 
      }}
    >
      <Stack.Screen 
        name="AdminDashboard" 
        component={AdminDashboardScreen} 
      />
      <Stack.Screen 
        name="AdminPrenotazioni" 
        component={AdminPrenotazioniScreen} 
      />
      <Stack.Screen 
        name="AdminUtenti" 
        component={AdminUtentiScreen} 
      />
      <Stack.Screen 
        name="AdminOrari" 
        component={AdminOrariScreen} 
      />
    </Stack.Navigator>
  );
}

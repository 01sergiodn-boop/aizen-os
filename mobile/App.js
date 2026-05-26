import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import DashboardScreen from './screens/DashboardScreen';
import MonitoringScreen from './screens/MonitoringScreen';
import ReprogrammerScreen from './screens/ReprogrammerScreen';
import SettingsScreen from './screens/SettingsScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={{
            headerStyle: { backgroundColor: '#000000' },
            headerTintColor: '#00D9FF',
            headerTitleStyle: { fontWeight: 'bold', color: '#00D9FF' },
            tabBarStyle: { backgroundColor: '#0a1a2e', borderTopColor: '#00D9FF' },
            tabBarActiveTintColor: '#00D9FF',
            tabBarInactiveTintColor: '#666'
          }}
        >
          <Tab.Screen
            name="Dashboard"
            component={DashboardScreen}
            options={{
              title: 'AIZEN-OS',
              tabBarLabel: 'Dashboard'
            }}
          />
          <Tab.Screen
            name="Monitoring"
            component={MonitoringScreen}
            options={{
              title: 'Monitoramento',
              tabBarLabel: 'Monitor'
            }}
          />
          <Tab.Screen
            name="Reprogrammer"
            component={ReprogrammerScreen}
            options={{
              title: 'Auto-Reprogramação',
              tabBarLabel: 'Gerar'
            }}
          />
          <Tab.Screen
            name="Settings"
            component={SettingsScreen}
            options={{
              title: 'Configurações',
              tabBarLabel: 'Config'
            }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

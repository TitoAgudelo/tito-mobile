import React from 'react';
import { Platform, StyleSheet } from 'react-native';
import { BlurView } from 'expo-blur';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import { HomeScreen } from '@/screens/HomeScreen';
import { ServicesScreen } from '@/screens/ServicesScreen';
import { BookingAssistantScreen } from '@/screens/BookingAssistantScreen';
import { DonateScreen } from '@/screens/DonateScreen';
import { ProfileTab } from '@/screens/ProfileTab';
import { colors } from '@/theme';
import type { TabParamList } from './types';

const Tab = createBottomTabNavigator<TabParamList>();

const TAB_ICONS: Record<keyof TabParamList, keyof typeof Ionicons.glyphMap> = {
  Home: 'home-outline',
  Services: 'briefcase-outline',
  Assistant: 'sparkles-outline',
  Donate: 'heart-outline',
  Profile: 'person-circle-outline',
};

export function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: true,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
        tabBarStyle: styles.tabBar,
        tabBarBackground: () =>
          Platform.OS === 'ios' ? (
            <BlurView intensity={40} tint="dark" style={StyleSheet.absoluteFill} />
          ) : null,
        tabBarLabelStyle: styles.label,
        tabBarIcon: ({ color, size, focused }) => (
          <Ionicons
            name={TAB_ICONS[route.name]}
            size={size}
            color={focused ? colors.accent : color}
          />
        ),
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Services" component={ServicesScreen} options={{ title: 'Hire' }} />
      <Tab.Screen
        name="Assistant"
        component={BookingAssistantScreen}
        options={{ title: 'Assist' }}
      />
      <Tab.Screen name="Donate" component={DonateScreen} options={{ title: 'Donate' }} />
      <Tab.Screen name="Profile" component={ProfileTab} options={{ title: 'More' }} />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    position: 'absolute',
    borderTopColor: colors.border,
    borderTopWidth: StyleSheet.hairlineWidth,
    backgroundColor: Platform.OS === 'ios' ? 'transparent' : colors.surface,
    height: Platform.OS === 'ios' ? 84 : 64,
    paddingTop: 8,
  },
  label: { fontSize: 11, fontWeight: '600' },
});

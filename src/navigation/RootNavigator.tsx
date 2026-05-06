import React from 'react';
import { NavigationContainer, DarkTheme, type LinkingOptions } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import * as Linking from 'expo-linking';
import { StatusBar } from 'expo-status-bar';

import { TabNavigator } from './TabNavigator';
import { AboutScreen } from '@/screens/AboutScreen';
import { ProjectsScreen } from '@/screens/ProjectsScreen';
import { ProjectDetailScreen } from '@/screens/ProjectDetailScreen';
import { RagDemoScreen } from '@/screens/RagDemoScreen';
import { ContactScreen } from '@/screens/ContactScreen';
import { BookingScreen } from '@/screens/BookingScreen';
import { CheckoutScreen } from '@/screens/CheckoutScreen';
import { BookingConfirmationScreen } from '@/screens/BookingConfirmationScreen';
import { DonationCheckoutScreen } from '@/screens/DonationCheckoutScreen';
import { DonationConfirmationScreen } from '@/screens/DonationConfirmationScreen';
import { MyBookingsScreen } from '@/screens/MyBookingsScreen';
import { colors } from '@/theme';
import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

const navTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: colors.bg,
    card: colors.surface,
    border: colors.border,
    primary: colors.accent,
    text: colors.primary,
  },
};

const linking: LinkingOptions<RootStackParamList> = {
  prefixes: [Linking.createURL('/'), 'https://tito.website'],
  config: {
    screens: {
      Tabs: {
        screens: {
          Home: '',
          Services: 'services',
          Assistant: 'assistant',
          Donate: 'donate',
          Profile: 'me',
        },
      },
      About: 'about',
      Projects: 'projects',
      RagDemo: 'rag',
      Contact: 'contact',
      ProjectDetail: 'projects/:id',
      Booking: 'book/:serviceId',
      MyBookings: 'me/bookings',
    },
  },
};

export function RootNavigator() {
  return (
    <NavigationContainer theme={navTheme} linking={linking}>
      <StatusBar style="light" />
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: colors.bg },
          headerTitleStyle: { color: colors.primary, fontWeight: '700' },
          headerTintColor: colors.primary,
          contentStyle: { backgroundColor: colors.bg },
          headerShadowVisible: false,
        }}
      >
        <Stack.Screen name="Tabs" component={TabNavigator} options={{ headerShown: false }} />
        <Stack.Screen name="About" component={AboutScreen} options={{ title: 'About' }} />
        <Stack.Screen name="Projects" component={ProjectsScreen} options={{ title: 'Projects' }} />
        <Stack.Screen name="RagDemo" component={RagDemoScreen} options={{ title: 'RAG Demo' }} />
        <Stack.Screen name="Contact" component={ContactScreen} options={{ title: 'Contact' }} />
        <Stack.Screen
          name="ProjectDetail"
          component={ProjectDetailScreen}
          options={{ title: 'Project' }}
        />
        <Stack.Screen name="Booking" component={BookingScreen} options={{ title: 'Booking' }} />
        <Stack.Screen
          name="Checkout"
          component={CheckoutScreen}
          options={{ title: 'Checkout', gestureEnabled: false }}
        />
        <Stack.Screen
          name="BookingConfirmation"
          component={BookingConfirmationScreen}
          options={{ title: 'Confirmation', headerBackVisible: false, gestureEnabled: false }}
        />
        <Stack.Screen
          name="DonationCheckout"
          component={DonationCheckoutScreen}
          options={{ title: 'Donation', gestureEnabled: false }}
        />
        <Stack.Screen
          name="DonationConfirmation"
          component={DonationConfirmationScreen}
          options={{ title: 'Receipt', headerBackVisible: false, gestureEnabled: false }}
        />
        <Stack.Screen
          name="MyBookings"
          component={MyBookingsScreen}
          options={{ title: 'My bookings' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

import React, { useEffect } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import * as SystemUI from 'expo-system-ui';
import { StripeProvider } from '@stripe/stripe-react-native';
import Constants from 'expo-constants';

import { RootNavigator } from '@/navigation/RootNavigator';
import { colors } from '@/theme';
import { useRecentBookings } from '@/store/recentBookings';
import { ensurePushRegistered } from '@/utils/push';

SystemUI.setBackgroundColorAsync(colors.bg).catch(() => {});

const extra = (Constants.expoConfig?.extra ?? {}) as { stripePublishableKey?: string };
const STRIPE_KEY = extra.stripePublishableKey ?? '';

export default function App() {
  const hydrate = useRecentBookings((s) => s.hydrate);

  useEffect(() => {
    hydrate();
    ensurePushRegistered();
  }, [hydrate]);

  return (
    <GestureHandlerRootView style={{ flex: 1, backgroundColor: colors.bg }}>
      <SafeAreaProvider>
        <StripeProvider
          publishableKey={STRIPE_KEY}
          merchantIdentifier="merchant.website.tito.mobile"
          urlScheme="titomobile"
        >
          <RootNavigator />
        </StripeProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

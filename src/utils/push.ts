import { Platform } from 'react-native';
import * as Device from 'expo-device';
import * as Notifications from 'expo-notifications';
import Constants from 'expo-constants';

import { registerPushToken } from '@/services/pushApi';

let registered = false;

export async function ensurePushRegistered(customerEmail?: string | null): Promise<string | null> {
  if (registered) return null;
  if (!Device.isDevice) {
    // Push notifications don't work in simulators / web — skip gracefully
    registered = true;
    return null;
  }

  try {
    const { status: existing } = await Notifications.getPermissionsAsync();
    let status = existing;
    if (status !== 'granted') {
      const { status: requested } = await Notifications.requestPermissionsAsync();
      status = requested;
    }
    if (status !== 'granted') return null;

    const projectId =
      (Constants.expoConfig?.extra as { eas?: { projectId?: string } } | undefined)?.eas
        ?.projectId ?? Constants.easConfig?.projectId;

    const tokenResponse = await Notifications.getExpoPushTokenAsync(
      projectId ? { projectId } : undefined,
    );
    const token = tokenResponse.data;

    await registerPushToken({
      token,
      platform: Platform.OS === 'ios' ? 'ios' : 'android',
      customer_email: customerEmail ?? null,
    });
    registered = true;
    return token;
  } catch {
    return null;
  }
}

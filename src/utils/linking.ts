import * as Linking from 'expo-linking';
import * as WebBrowser from 'expo-web-browser';

export const SOCIAL = {
  email: 'titoarturoagudelo@gmail.com',
  website: 'https://tito.website',
  github: 'https://github.com/titoagudelo',
  linkedin: 'https://www.linkedin.com/in/tito-agudelo/',
} as const;

export async function openExternal(url: string) {
  try {
    await WebBrowser.openBrowserAsync(url, {
      controlsColor: '#6366F1',
      toolbarColor: '#0A0A0F',
    });
  } catch {
    await Linking.openURL(url);
  }
}

export async function sendEmail(to: string, subject = '', body = '') {
  const url = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  await Linking.openURL(url);
}

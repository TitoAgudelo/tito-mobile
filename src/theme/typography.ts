import { Platform, TextStyle } from 'react-native';

const sans = Platform.select({
  ios: 'System',
  android: 'sans-serif',
  default: 'System',
});

const mono = Platform.select({
  ios: 'Menlo',
  android: 'monospace',
  default: 'Courier New',
});

export const typography = {
  fontFamily: { sans, mono },
  display: {
    fontFamily: sans,
    fontSize: 40,
    fontWeight: '800',
    lineHeight: 46,
    letterSpacing: -1,
  } satisfies TextStyle,
  h1: {
    fontFamily: sans,
    fontSize: 32,
    fontWeight: '700',
    lineHeight: 38,
    letterSpacing: -0.5,
  } satisfies TextStyle,
  h2: {
    fontFamily: sans,
    fontSize: 24,
    fontWeight: '700',
    lineHeight: 30,
    letterSpacing: -0.3,
  } satisfies TextStyle,
  h3: {
    fontFamily: sans,
    fontSize: 18,
    fontWeight: '600',
    lineHeight: 24,
  } satisfies TextStyle,
  body: {
    fontFamily: sans,
    fontSize: 15,
    fontWeight: '400',
    lineHeight: 22,
  } satisfies TextStyle,
  bodySm: {
    fontFamily: sans,
    fontSize: 13,
    fontWeight: '400',
    lineHeight: 19,
  } satisfies TextStyle,
  caption: {
    fontFamily: sans,
    fontSize: 12,
    fontWeight: '500',
    lineHeight: 16,
  } satisfies TextStyle,
  monoLabel: {
    fontFamily: mono,
    fontSize: 11,
    fontWeight: '500',
    letterSpacing: 1.2,
  } satisfies TextStyle,
} as const;

export type Typography = typeof typography;

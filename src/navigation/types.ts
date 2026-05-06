import type { NavigatorScreenParams } from '@react-navigation/native';

export type TabParamList = {
  Home: undefined;
  Services: undefined;
  Assistant: undefined;
  Donate: undefined;
  Profile: undefined;
};

/** Pre-fill payload from the AI Booking Assistant. */
export type BookingDraft = {
  requestedSlot?: string | null;
  notes?: string;
  name?: string;
  email?: string;
};

export type RootStackParamList = {
  Tabs: NavigatorScreenParams<TabParamList>;
  About: undefined;
  Projects: undefined;
  RagDemo: undefined;
  Contact: undefined;
  ProjectDetail: { id: string };
  Booking: { serviceId: string; draft?: BookingDraft };
  Checkout: {
    bookingId: string;
    clientSecret: string;
    publishableKey: string;
    customerEmail: string;
    amountCents: number;
    currency: string;
    serviceTitle: string;
  };
  BookingConfirmation: { bookingId: string };
  DonationCheckout: {
    donationId: string;
    clientSecret: string;
    amountCents: number;
    currency: string;
  };
  DonationConfirmation: {
    donationId: string;
    amountCents: number;
    currency: string;
  };
  MyBookings: undefined;
};

import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';

export type RecentBooking = {
  id: string;
  serviceTitle: string;
  amountCents: number;
  currency: string;
  createdAt: string;
};

const KEY = 'tito.recentBookings.v1';
const MAX = 20;

type RecentBookingsState = {
  items: RecentBooking[];
  hydrated: boolean;
  hydrate: () => Promise<void>;
  add: (booking: RecentBooking) => Promise<void>;
  remove: (id: string) => Promise<void>;
  clear: () => Promise<void>;
};

export const useRecentBookings = create<RecentBookingsState>((set, get) => ({
  items: [],
  hydrated: false,
  hydrate: async () => {
    try {
      const raw = await AsyncStorage.getItem(KEY);
      const items: RecentBooking[] = raw ? JSON.parse(raw) : [];
      set({ items, hydrated: true });
    } catch {
      set({ hydrated: true });
    }
  },
  add: async (booking) => {
    const next = [booking, ...get().items.filter((b) => b.id !== booking.id)].slice(0, MAX);
    set({ items: next });
    await AsyncStorage.setItem(KEY, JSON.stringify(next));
  },
  remove: async (id) => {
    const next = get().items.filter((b) => b.id !== id);
    set({ items: next });
    await AsyncStorage.setItem(KEY, JSON.stringify(next));
  },
  clear: async () => {
    set({ items: [] });
    await AsyncStorage.removeItem(KEY);
  },
}));

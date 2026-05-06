import { create } from 'zustand';
import { sendContactMessage, type ContactPayload } from '@/services/contact';

type Status = 'idle' | 'submitting' | 'success' | 'error';

type ContactState = {
  form: ContactPayload;
  status: Status;
  error?: string;
  setField: <K extends keyof ContactPayload>(key: K, value: ContactPayload[K]) => void;
  reset: () => void;
  submit: () => Promise<void>;
};

const EMPTY: ContactPayload = { name: '', email: '', subject: '', message: '' };

export const useContactStore = create<ContactState>((set, get) => ({
  form: EMPTY,
  status: 'idle',
  setField: (key, value) =>
    set((s) => ({ form: { ...s.form, [key]: value }, status: 'idle', error: undefined })),
  reset: () => set({ form: EMPTY, status: 'idle', error: undefined }),
  submit: async () => {
    set({ status: 'submitting', error: undefined });
    try {
      await sendContactMessage(get().form);
      set({ status: 'success', form: EMPTY });
    } catch (err) {
      set({ status: 'error', error: (err as Error).message });
    }
  },
}));

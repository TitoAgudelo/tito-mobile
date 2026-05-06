import { create } from 'zustand';
import { askRag, type RagAnswer } from '@/services/rag';

type Status = 'idle' | 'loading' | 'success' | 'error';

type Message = {
  id: string;
  question: string;
  answer?: RagAnswer;
};

type RagState = {
  history: Message[];
  status: Status;
  error?: string;
  ask: (question: string) => Promise<void>;
  clear: () => void;
};

export const useRagStore = create<RagState>((set, get) => ({
  history: [],
  status: 'idle',
  ask: async (question) => {
    const trimmed = question.trim();
    if (!trimmed) return;
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    set({
      history: [...get().history, { id, question: trimmed }],
      status: 'loading',
      error: undefined,
    });
    try {
      const answer = await askRag(trimmed);
      set({
        history: get().history.map((m) => (m.id === id ? { ...m, answer } : m)),
        status: 'success',
      });
    } catch (err) {
      set({ status: 'error', error: (err as Error).message });
    }
  },
  clear: () => set({ history: [], status: 'idle', error: undefined }),
}));

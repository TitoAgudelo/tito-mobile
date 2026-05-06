import { request } from './api';

export type RagAnswer = {
  answer: string;
  sources?: { title: string; snippet?: string; url?: string }[];
};

/**
 * Queries the website's `/api/rag` endpoint. The shape mirrors what
 * the Next.js RAG demo route returns. Falls back to a graceful canned
 * reply if unreachable so the screen always works in offline mode.
 */
export async function askRag(question: string, signal?: AbortSignal): Promise<RagAnswer> {
  try {
    return await request<RagAnswer>('/rag', {
      method: 'POST',
      body: { question },
      signal,
    });
  } catch {
    return {
      answer:
        "I couldn't reach the live RAG endpoint from your device. " +
        "Tito's portfolio focuses on full-stack engineering, AI-augmented delivery " +
        '(OpenAI, Claude, Bedrock), Next.js + GraphQL architectures, and shipping at scale.',
    };
  }
}

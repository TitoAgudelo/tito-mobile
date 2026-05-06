import { bookingsRequest } from './bookingsApi';

export type AgentChatMessage = {
  role: 'user' | 'assistant';
  content: string;
};

export type AgentBookingDraft = {
  service_id: string;
  requested_slot: string | null;
  timezone: string | null;
  suggested_message: string | null;
};

export type AgentResponse = {
  reply: string;
  booking_draft: AgentBookingDraft | null;
  used_tools: string[];
};

export async function agentChat(
  messages: AgentChatMessage[],
  signal?: AbortSignal,
): Promise<AgentResponse> {
  return bookingsRequest<AgentResponse>('/agent/chat', {
    method: 'POST',
    body: { messages },
    signal,
  });
}

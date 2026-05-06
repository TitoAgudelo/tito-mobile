import { request } from './api';

export type ContactPayload = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export async function sendContactMessage(payload: ContactPayload): Promise<{ ok: true }> {
  await request<unknown>('/contact', { method: 'POST', body: payload });
  return { ok: true };
}

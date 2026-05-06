import { bookingsRequest } from './bookingsApi';

export type RegisterPushInput = {
  token: string;
  platform: 'ios' | 'android';
  customer_email?: string | null;
};

export async function registerPushToken(input: RegisterPushInput): Promise<void> {
  await bookingsRequest<unknown>('/push/register', {
    method: 'POST',
    body: input,
  });
}

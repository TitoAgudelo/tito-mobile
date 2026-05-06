import { bookingsRequest } from './bookingsApi';

export type DonationStatus = 'pending' | 'paid' | 'failed' | 'refunded';

export type Donation = {
  id: string;
  donor_name: string | null;
  donor_email: string | null;
  message: string | null;
  amount_cents: number;
  currency: string;
  status: DonationStatus;
  created_at: string;
  updated_at: string;
};

export type CreateDonationInput = {
  amount_cents: number;
  currency?: string;
  donor_name?: string | null;
  donor_email?: string | null;
  message?: string | null;
};

export type CreateDonationResponse = {
  donation: Donation;
  payment_intent_client_secret: string;
  publishable_key: string;
};

export async function createDonation(
  input: CreateDonationInput,
  signal?: AbortSignal,
): Promise<CreateDonationResponse> {
  return bookingsRequest<CreateDonationResponse>('/donations', {
    method: 'POST',
    body: { currency: 'usd', ...input },
    signal,
  });
}

export async function fetchDonation(id: string, signal?: AbortSignal): Promise<Donation> {
  return bookingsRequest<Donation>(`/donations/${encodeURIComponent(id)}`, {
    method: 'GET',
    signal,
  });
}

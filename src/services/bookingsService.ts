import { bookingsRequest } from './bookingsApi';

export type BookingStatus = 'pending' | 'paid' | 'failed' | 'canceled' | 'refunded';

export type Booking = {
  id: string;
  service_id: string;
  customer_name: string;
  customer_email: string;
  customer_notes: string | null;
  requested_slot: string | null;
  timezone: string | null;
  amount_cents: number;
  currency: string;
  status: BookingStatus;
  created_at: string;
  updated_at: string;
};

export type CreateBookingInput = {
  service_id: string;
  customer_name: string;
  customer_email: string;
  customer_notes?: string | null;
  requested_slot?: string | null;
  timezone?: string | null;
};

export type CreateBookingResponse = {
  booking: Booking;
  payment_intent_client_secret: string;
  publishable_key: string;
  customer_email: string;
};

export async function createBooking(
  input: CreateBookingInput,
  signal?: AbortSignal,
): Promise<CreateBookingResponse> {
  return bookingsRequest<CreateBookingResponse>('/bookings', {
    method: 'POST',
    body: input,
    signal,
  });
}

export async function fetchBooking(id: string, signal?: AbortSignal): Promise<Booking> {
  return bookingsRequest<Booking>(`/bookings/${encodeURIComponent(id)}`, {
    method: 'GET',
    signal,
  });
}

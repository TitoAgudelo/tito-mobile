import { bookingsRequest } from './bookingsApi';

export type AvailabilitySlot = {
  start: string;
  end: string;
};

export type AvailabilityResponse = {
  timezone: string;
  slots: AvailabilitySlot[];
};

export async function fetchAvailability(
  days = 14,
  signal?: AbortSignal,
): Promise<AvailabilityResponse> {
  return bookingsRequest<AvailabilityResponse>(`/availability?days=${days}`, {
    method: 'GET',
    signal,
  });
}

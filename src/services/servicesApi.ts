import { bookingsRequest } from './bookingsApi';

export type ServiceKind = 'consultation' | 'review' | 'project' | 'retainer';

export type Service = {
  id: string;
  title: string;
  kind: ServiceKind;
  summary: string;
  description: string;
  duration_minutes: number | null;
  price_cents: number;
  currency: string;
  deliverables: string[];
  is_active: boolean;
  created_at: string;
};

export async function fetchServices(signal?: AbortSignal): Promise<Service[]> {
  return bookingsRequest<Service[]>('/services', { method: 'GET', signal });
}

export async function fetchService(id: string, signal?: AbortSignal): Promise<Service> {
  return bookingsRequest<Service>(`/services/${encodeURIComponent(id)}`, { method: 'GET', signal });
}

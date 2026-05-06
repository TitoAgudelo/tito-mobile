import Constants from 'expo-constants';

const DEFAULT_BASE_URL = 'http://localhost:8000';

const extra = (Constants.expoConfig?.extra ?? {}) as { bookingsApiUrl?: string };
export const BOOKINGS_API_BASE_URL = extra.bookingsApiUrl ?? DEFAULT_BASE_URL;

export class BookingsApiError extends Error {
  constructor(message: string, public status?: number, public body?: unknown) {
    super(message);
    this.name = 'BookingsApiError';
  }
}

type RequestOptions = Omit<RequestInit, 'body'> & {
  body?: unknown;
  timeoutMs?: number;
};

/** Fetch wrapper for the FastAPI booking service — separate base URL from the website API. */
export async function bookingsRequest<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { body, timeoutMs = 12_000, headers, ...rest } = options;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const res = await fetch(`${BOOKINGS_API_BASE_URL}${path}`, {
      ...rest,
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        ...headers,
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });

    const text = await res.text();
    const parsed = text ? safeJsonParse(text) : undefined;

    if (!res.ok) {
      throw new BookingsApiError(
        extractMessage(parsed) ?? `Request failed with status ${res.status}`,
        res.status,
        parsed,
      );
    }
    return parsed as T;
  } catch (err) {
    if (err instanceof BookingsApiError) throw err;
    if ((err as Error).name === 'AbortError') {
      throw new BookingsApiError('Request timed out. Please try again.', 408);
    }
    throw new BookingsApiError((err as Error).message || 'Network error', 0);
  } finally {
    clearTimeout(timer);
  }
}

function safeJsonParse(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}

function extractMessage(parsed: unknown): string | undefined {
  if (parsed && typeof parsed === 'object' && 'detail' in parsed) {
    const detail = (parsed as { detail: unknown }).detail;
    if (typeof detail === 'string') return detail;
    if (Array.isArray(detail) && detail[0]?.msg) return String(detail[0].msg);
  }
  return undefined;
}

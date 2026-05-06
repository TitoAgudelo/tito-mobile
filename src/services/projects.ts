import { ApiError, request } from './api';
import { PROJECTS } from '@/data/content';

export type Project = {
  id: string;
  title: string;
  role: string;
  summary: string;
  description: string;
  stack: string[];
  highlights: string[];
  url?: string;
};

/**
 * Loads featured projects. Falls back to bundled content if the API
 * is unreachable, keeping the app fully usable offline.
 */
export async function fetchProjects(signal?: AbortSignal): Promise<Project[]> {
  try {
    const remote = await request<Project[]>('/projects', { method: 'GET', signal });
    if (Array.isArray(remote) && remote.length > 0) return remote;
    return PROJECTS;
  } catch (err) {
    if (err instanceof ApiError && err.status === 408) throw err;
    return PROJECTS;
  }
}

export async function fetchProjectById(
  id: string,
  signal?: AbortSignal,
): Promise<Project | undefined> {
  const all = await fetchProjects(signal);
  return all.find((p) => p.id === id);
}

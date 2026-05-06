import { fetchProjects, type Project } from '@/services/projects';
import { useAsync } from './useAsync';

export function useProjects() {
  const result = useAsync<Project[]>((signal) => fetchProjects(signal), []);
  return result;
}

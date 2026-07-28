import Project from '../models/Project';
import type { IProject } from '../models/Project';

export async function getAllProjects(category?: string): Promise<IProject[]> {
  const filter = category ? { category } : {};
  return Project.find(filter).sort({ order: 1 });
}

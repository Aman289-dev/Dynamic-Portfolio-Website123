import type { Request, Response, NextFunction } from 'express';
import * as projectService from '../services/projectService';

export async function getProjects(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const category = typeof req.query.category === 'string' ? req.query.category : undefined;
    const projects = await projectService.getAllProjects(category);
    res.json({ success: true, data: projects });
  } catch (err) {
    next(err);
  }
}

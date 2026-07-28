import type { Request, Response, NextFunction } from 'express';
import * as contentService from '../services/contentService';

export async function getContent(_req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const content = await contentService.getContent();
    res.json({ success: true, data: content });
  } catch (err) {
    next(err);
  }
}

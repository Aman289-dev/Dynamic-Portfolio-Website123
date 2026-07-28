import type { Request, Response, NextFunction } from 'express';
import * as serviceService from '../services/serviceService';

export async function getServices(_req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const services = await serviceService.getAllServices();
    res.json({ success: true, data: services });
  } catch (err) {
    next(err);
  }
}

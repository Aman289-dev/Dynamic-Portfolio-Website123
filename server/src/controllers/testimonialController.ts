import type { Request, Response, NextFunction } from 'express';
import * as testimonialService from '../services/testimonialService';

export async function getTestimonials(_req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const testimonials = await testimonialService.getAllTestimonials();
    res.json({ success: true, data: testimonials });
  } catch (err) {
    next(err);
  }
}

import Testimonial from '../models/Testimonial';
import type { ITestimonial } from '../models/Testimonial';

export async function getAllTestimonials(): Promise<ITestimonial[]> {
  return Testimonial.find().sort({ createdAt: -1 });
}

import Service from '../models/Service';
import type { IService } from '../models/Service';

export async function getAllServices(): Promise<IService[]> {
  return Service.find().sort({ order: 1 });
}

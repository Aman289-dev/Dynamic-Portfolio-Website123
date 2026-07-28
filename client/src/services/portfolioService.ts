import apiClient from './apiClient';
import type { ApiResponse, SiteContent, ServiceItem, ProjectItem, TestimonialItem, ContactFormData } from '../types';

export async function fetchContentRequest(): Promise<SiteContent> {
  const { data } = await apiClient.get<ApiResponse<SiteContent>>('/content');
  return data.data!;
}

export async function fetchServicesRequest(): Promise<ServiceItem[]> {
  const { data } = await apiClient.get<ApiResponse<ServiceItem[]>>('/services');
  return data.data!;
}

export async function fetchProjectsRequest(category?: string): Promise<ProjectItem[]> {
  const params = category ? { category } : {};
  const { data } = await apiClient.get<ApiResponse<ProjectItem[]>>('/projects', { params });
  return data.data!;
}

export async function fetchTestimonialsRequest(): Promise<TestimonialItem[]> {
  const { data } = await apiClient.get<ApiResponse<TestimonialItem[]>>('/testimonials');
  return data.data!;
}

export async function submitContactRequest(formData: ContactFormData): Promise<void> {
  await apiClient.post<ApiResponse>('/contact', formData);
}

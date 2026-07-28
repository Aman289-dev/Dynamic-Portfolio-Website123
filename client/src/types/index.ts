// Standard response envelope returned by the Express backend.
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  statusCode?: number;
}

export interface SocialLink {
  platform: string;
  url: string;
}

export interface SiteContent {
  _id: string;
  heroTitle: string;
  heroSubtitle: string;
  heroCtaText: string;
  aboutTitle: string;
  aboutBody: string;
  contactEmail: string;
  contactPhone: string;
  contactAddress: string;
  socialLinks: SocialLink[];
}

export interface ServiceItem {
  _id: string;
  title: string;
  description: string;
  icon: string;
  order: number;
}

export interface ProjectItem {
  _id: string;
  title: string;
  description: string;
  category: string;
  imageUrl: string;
  tags: string[];
  link: string;
  featured: boolean;
  order: number;
}

export interface TestimonialItem {
  _id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  avatarUrl: string;
  rating: number;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}


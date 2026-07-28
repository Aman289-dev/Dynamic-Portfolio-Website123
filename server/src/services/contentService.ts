import Content from '../models/Content';
import type { IContent } from '../models/Content';

export async function getContent(): Promise<IContent> {
  let content = await Content.findOne();
  if (!content) {
    content = await Content.create({
      heroTitle: 'We Build Digital Experiences',
      heroSubtitle: 'Award-winning design & development studio',
      heroCtaText: 'View Our Work',
      aboutTitle: 'About Us',
      aboutBody: 'We are a full-service digital agency specializing in crafting beautiful, functional digital products. Our team of designers, developers, and strategists work together to bring your vision to life.',
      contactEmail: 'hello@studio.com',
      contactPhone: '+1 (555) 123-4567',
      contactAddress: '123 Innovation Drive, San Francisco, CA 94102',
      socialLinks: [
        { platform: 'Twitter', url: 'https://twitter.com' },
        { platform: 'LinkedIn', url: 'https://linkedin.com' },
        { platform: 'GitHub', url: 'https://github.com' },
      ],
    });
  }
  return content;
}

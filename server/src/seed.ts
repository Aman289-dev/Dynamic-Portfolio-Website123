import Content from './models/Content';
import Service from './models/Service';
import Project from './models/Project';
import Testimonial from './models/Testimonial';

export async function seed(): Promise<void> {
  // Only seed if collections are empty
  const contentCount = await Content.countDocuments();
  if (contentCount === 0) {
    await Content.create({
      heroTitle: 'We Build Digital Experiences',
      heroSubtitle: 'Award-winning design & development studio crafting next-generation digital products for forward-thinking brands.',
      heroCtaText: 'View Our Work',
      aboutTitle: 'Who We Are',
      aboutBody: 'We are a full-service digital agency with over a decade of experience transforming ideas into impactful digital solutions. Our multidisciplinary team of designers, developers, and strategists collaborates closely with each client to deliver products that are as beautiful as they are functional. From startups to Fortune 500 companies, we bring the same level of passion and precision to every project.',
      contactEmail: 'hello@pixelcraft.studio',
      contactPhone: '+1 (415) 987-6543',
      contactAddress: '450 Market Street, Suite 800, San Francisco, CA 94102',
      socialLinks: [
        { platform: 'Twitter', url: 'https://twitter.com/pixelcraft' },
        { platform: 'LinkedIn', url: 'https://linkedin.com/company/pixelcraft' },
        { platform: 'GitHub', url: 'https://github.com/pixelcraft' },
        { platform: 'Dribbble', url: 'https://dribbble.com/pixelcraft' },
      ],
    });
    console.log('[SEED] Content document created');
  }

  const serviceCount = await Service.countDocuments();
  if (serviceCount === 0) {
    await Service.insertMany([
      { title: 'Web Design', description: 'Stunning, responsive websites that captivate your audience and drive conversions through modern design principles.', icon: 'Palette', order: 1 },
      { title: 'Mobile Development', description: 'Native and cross-platform mobile applications built for performance, scalability, and seamless user experiences.', icon: 'Smartphone', order: 2 },
      { title: 'SEO Optimization', description: 'Data-driven SEO strategies that boost organic traffic, improve rankings, and maximize your online visibility.', icon: 'BarChart3', order: 3 },
      { title: 'Brand Identity', description: 'Comprehensive branding solutions including logos, typography systems, and visual guidelines that tell your story.', icon: 'Sparkles', order: 4 },
      { title: 'UI/UX Design', description: 'User-centered interface design backed by research, prototyping, and usability testing for intuitive digital products.', icon: 'PenTool', order: 5 },
      { title: 'Digital Marketing', description: 'Integrated marketing campaigns across social media, email, and paid channels to grow your audience and revenue.', icon: 'Megaphone', order: 6 },
    ]);
    console.log('[SEED] Services created');
  }

  const projectCount = await Project.countDocuments();
  if (projectCount === 0) {
    await Project.insertMany([
      { title: 'FinTrack Dashboard', description: 'A comprehensive financial analytics dashboard with real-time data visualization and reporting tools.', category: 'Web', imageUrl: 'https://picsum.photos/seed/fintrack/800/600', tags: ['React', 'Node.js', 'D3.js'], link: 'https://example.com/fintrack', featured: true, order: 1 },
      { title: 'HealthPulse App', description: 'Cross-platform health tracking application with wearable device integration and personalized insights.', category: 'Mobile', imageUrl: 'https://picsum.photos/seed/healthpulse/800/600', tags: ['React Native', 'Firebase', 'HealthKit'], link: 'https://example.com/healthpulse', featured: true, order: 2 },
      { title: 'Luxe Brand Refresh', description: 'Complete brand identity redesign for a luxury fashion retailer including logo, packaging, and digital assets.', category: 'Branding', imageUrl: 'https://picsum.photos/seed/luxebrand/800/600', tags: ['Figma', 'Illustrator', 'Motion'], link: 'https://example.com/luxe', featured: false, order: 3 },
      { title: 'EcoMarket Platform', description: 'Sustainable e-commerce marketplace connecting eco-conscious consumers with environmentally responsible brands.', category: 'Web', imageUrl: 'https://picsum.photos/seed/ecomarket/800/600', tags: ['Next.js', 'Stripe', 'PostgreSQL'], link: 'https://example.com/ecomarket', featured: false, order: 4 },
      { title: 'TravelMate Companion', description: 'AI-powered travel planning app with itinerary generation, local recommendations, and offline maps.', category: 'Mobile', imageUrl: 'https://picsum.photos/seed/travelmate/800/600', tags: ['Flutter', 'OpenAI', 'Maps SDK'], link: 'https://example.com/travelmate', featured: true, order: 5 },
      { title: 'Artisan Coffee Co.', description: 'Brand identity and packaging design system for an artisan coffee roaster expanding to retail markets.', category: 'Branding', imageUrl: 'https://picsum.photos/seed/artisancoffee/800/600', tags: ['Branding', 'Packaging', 'Print'], link: 'https://example.com/artisan', featured: false, order: 6 },
    ]);
    console.log('[SEED] Projects created');
  }

  const testimonialCount = await Testimonial.countDocuments();
  if (testimonialCount === 0) {
    await Testimonial.insertMany([
      { name: 'Sarah Mitchell', role: 'CEO', company: 'TechVentures Inc.', quote: 'PixelCraft transformed our outdated platform into a modern, user-friendly experience. Our engagement metrics increased by 340% within three months of launch.', avatarUrl: 'https://picsum.photos/seed/sarah/100/100', rating: 5 },
      { name: 'James Chen', role: 'Product Director', company: 'NovaSoft Solutions', quote: 'The team\'s attention to detail and technical expertise is unmatched. They delivered our complex SaaS dashboard ahead of schedule and under budget.', avatarUrl: 'https://picsum.photos/seed/james/100/100', rating: 5 },
      { name: 'Maria Rodriguez', role: 'Marketing VP', company: 'GreenLeaf Brands', quote: 'Working with PixelCraft on our rebrand was a game-changer. The new identity perfectly captures our values and has resonated incredibly well with our target audience.', avatarUrl: 'https://picsum.photos/seed/maria/100/100', rating: 5 },
      { name: 'David Park', role: 'Founder', company: 'Streamline Fitness', quote: 'From concept to App Store launch in just four months. The mobile app PixelCraft built for us has a 4.8-star rating and over 50K downloads in its first quarter.', avatarUrl: 'https://picsum.photos/seed/david/100/100', rating: 4 },
    ]);
    console.log('[SEED] Testimonials created');
  }
}

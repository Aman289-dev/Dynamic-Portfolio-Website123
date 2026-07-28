import { Code2, Palette, BarChart3, Sparkles, PenTool, Megaphone, Smartphone, type LucideIcon } from 'lucide-react';
import { useAppSelector } from '../store/hooks';
import SectionHeading from './SectionHeading';
import AnimatedCard from './AnimatedCard';
import LoadingSpinner from './LoadingSpinner';

const ICON_MAP: Record<string, LucideIcon> = {
  Code2,
  Palette,
  BarChart3,
  Sparkles,
  PenTool,
  Megaphone,
  Smartphone,
};

export default function ServicesSection() {
  const { items, loading } = useAppSelector((s) => s.services);

  if (loading) return <LoadingSpinner />;

  return (
    <section
      id="services"
      className="bg-[#0F172A] px-6 py-24"
      data-icod-id="src_components_servicessection_tsx_aab9">
      <div
        className="mx-auto max-w-7xl"
        data-icod-id="src_components_servicessection_tsx_3300">
        <SectionHeading title="Our Services" subtitle="Comprehensive digital solutions tailored to elevate your brand and drive growth." />

        <div
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          data-icod-id="src_components_servicessection_tsx_2aac">
          {items.map((service, i) => {
            const Icon = ICON_MAP[service.icon] || Code2;
            return (
              <AnimatedCard key={service._id} delay={i * 0.1}>
                <div
                  className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#3B82F6]/20 to-[#06B6D4]/20 text-[#3B82F6]"
                  data-icod-id={`src_components_servicessection_tsx_3b74_${service._id}`}>
                  <Icon size={24} />
                </div>
                <h3
                  className="mb-2 text-xl font-semibold text-[#F8FAFC]"
                  data-icod-id={`src_components_servicessection_tsx_a308_${service._id}`}>{service.title}</h3>
                <p
                  className="text-[#94A3B8]"
                  data-icod-id={`src_components_servicessection_tsx_eb97_${service._id}`}>{service.description}</p>
              </AnimatedCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}

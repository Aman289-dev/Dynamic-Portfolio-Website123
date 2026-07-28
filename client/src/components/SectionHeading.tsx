import { motion } from 'framer-motion';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
}

export default function SectionHeading({ title, subtitle }: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6 }}
      className="mb-12 text-center"
    >
      <h2
        className="text-3xl font-bold text-[#F8FAFC] md:text-4xl"
        data-icod-id="src_components_sectionheading_tsx_c2eb">
        {title}
      </h2>
      <div
        className="mx-auto mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-[#3B82F6] to-[#06B6D4]"
        data-icod-id="src_components_sectionheading_tsx_5454" />
      {subtitle && (
        <p
          className="mx-auto mt-4 max-w-2xl text-[#94A3B8]"
          data-icod-id="src_components_sectionheading_tsx_94ef">{subtitle}</p>
      )}
    </motion.div>
  );
}

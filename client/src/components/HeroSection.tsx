import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { useAppSelector } from '../store/hooks';

export default function HeroSection() {
  const { data } = useAppSelector((s) => s.content);

  if (!data) return null;

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#0F172A] px-6 pt-20"
      data-icod-id="src_components_herosection_tsx_f886">
      {/* Animated background shapes */}
      <motion.div
        animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/4 left-1/4 h-72 w-72 rounded-full bg-[#3B82F6]/10 blur-3xl"
      />
      <motion.div
        animate={{ x: [0, -25, 0], y: [0, 30, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute right-1/4 bottom-1/4 h-96 w-96 rounded-full bg-[#06B6D4]/10 blur-3xl"
      />
      <motion.div
        animate={{ scale: [1, 1.2, 1], rotate: [0, 180, 360] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        className="absolute top-1/2 left-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#3B82F6]/5"
      />
      <div
        className="relative z-10 max-w-4xl text-center"
        data-icod-id="src_components_herosection_tsx_1d57">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl font-bold leading-tight text-[#F8FAFC] md:text-7xl"
        >
          <span
            className="bg-gradient-to-r from-[#3B82F6] to-[#06B6D4] bg-clip-text text-transparent"
            data-icod-id="src_components_herosection_tsx_653a">
            {data.heroTitle}
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mx-auto mt-6 max-w-2xl text-lg text-[#94A3B8] md:text-xl"
        >
          {data.heroSubtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-10"
        >
          <button
            onClick={() => document.querySelector('#portfolio')?.scrollIntoView({ behavior: 'smooth' })}
            className="rounded-full bg-gradient-to-r from-[#3B82F6] to-[#06B6D4] px-8 py-3 font-semibold text-white shadow-lg transition-transform hover:scale-105 hover:shadow-[0_0_30px_rgba(59,130,246,0.4)]"
            data-icod-id="src_components_herosection_tsx_ba2b">
            {data.heroCtaText}
          </button>
        </motion.div>
      </div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ delay: 1, duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-[#94A3B8]"
      >
        <ArrowDown size={24} />
      </motion.div>
    </section>
  );
}

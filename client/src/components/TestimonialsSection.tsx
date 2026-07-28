import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { useAppSelector } from '../store/hooks';
import SectionHeading from './SectionHeading';
import LoadingSpinner from './LoadingSpinner';

export default function TestimonialsSection() {
  const { items, loading } = useAppSelector((s) => s.testimonials);
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % items.length);
  }, [items.length]);

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + items.length) % items.length);
  }, [items.length]);

  useEffect(() => {
    if (paused || items.length === 0) return;
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [paused, next, items.length]);

  if (loading) return <LoadingSpinner />;
  if (items.length === 0) return null;

  const testimonial = items[current];

  return (
    <section
      id="testimonials"
      className="bg-[#0F172A] px-6 py-24"
      data-icod-id="src_components_testimonialssection_tsx_f454">
      <div
        className="mx-auto max-w-4xl"
        data-icod-id="src_components_testimonialssection_tsx_b047">
        <SectionHeading title="What Clients Say" subtitle="Don't just take our word for it — hear from the brands we've helped grow." />

        <div
          className="relative rounded-2xl border border-[#334155] bg-[#1E293B] p-8 md:p-12"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          data-icod-id="src_components_testimonialssection_tsx_dd53">
          {/* Navigation arrows */}
          <button
            onClick={prev}
            className="absolute top-1/2 left-4 -translate-y-1/2 rounded-full border border-[#334155] bg-[#0F172A] p-2 text-[#94A3B8] transition-colors hover:border-[#3B82F6] hover:text-[#F8FAFC]"
            aria-label="Previous testimonial"
            data-icod-id="src_components_testimonialssection_tsx_5cb8">
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={next}
            className="absolute top-1/2 right-4 -translate-y-1/2 rounded-full border border-[#334155] bg-[#0F172A] p-2 text-[#94A3B8] transition-colors hover:border-[#3B82F6] hover:text-[#F8FAFC]"
            aria-label="Next testimonial"
            data-icod-id="src_components_testimonialssection_tsx_1311">
            <ChevronRight size={20} />
          </button>

          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.4 }}
              className="text-center"
            >
              {/* Stars */}
              <div
                className="mb-6 flex justify-center gap-1"
                data-icod-id="src_components_testimonialssection_tsx_9a8e">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={20}
                    className={i < testimonial.rating ? 'fill-yellow-400 text-yellow-400' : 'text-[#334155]'}
                  />
                ))}
              </div>

              {/* Quote */}
              <p
                className="mb-8 text-lg leading-relaxed text-[#F8FAFC] md:text-xl italic"
                data-icod-id="src_components_testimonialssection_tsx_ff32">
                &ldquo;{testimonial.quote}&rdquo;
              </p>

              {/* Avatar + info */}
              <div
                className="flex flex-col items-center gap-3"
                data-icod-id="src_components_testimonialssection_tsx_0432">
                <img
                  src={testimonial.avatarUrl}
                  alt={testimonial.name}
                  className="h-14 w-14 rounded-full border-2 border-[#3B82F6]"
                  data-icod-id="src_components_testimonialssection_tsx_5a5b" />
                <div data-icod-id="src_components_testimonialssection_tsx_75f1">
                  <p
                    className="font-semibold text-[#F8FAFC]"
                    data-icod-id="src_components_testimonialssection_tsx_ecdf">{testimonial.name}</p>
                  <p
                    className="text-sm text-[#94A3B8]"
                    data-icod-id="src_components_testimonialssection_tsx_3a3d">
                    {testimonial.role} at {testimonial.company}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Dots */}
          <div
            className="mt-8 flex justify-center gap-2"
            data-icod-id="src_components_testimonialssection_tsx_3a67">
            {items.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`h-2 rounded-full transition-all ${
                  i === current ? 'w-8 bg-[#3B82F6]' : 'w-2 bg-[#334155]'
                }`}
                aria-label={`Go to testimonial ${i + 1}`}
                data-icod-id={`src_components_testimonialssection_tsx_9810_${i}`} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

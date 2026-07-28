import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { useAppSelector } from '../store/hooks';
import SectionHeading from './SectionHeading';
import LoadingSpinner from './LoadingSpinner';

export default function PortfolioSection() {
  const { items, loading } = useAppSelector((s) => s.projects);
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = useMemo(() => {
    const cats = new Set(items.map((p) => p.category));
    return ['All', ...Array.from(cats)];
  }, [items]);

  const filtered = activeCategory === 'All' ? items : items.filter((p) => p.category === activeCategory);

  if (loading) return <LoadingSpinner />;

  return (
    <section
      id="portfolio"
      className="bg-[#0F172A] px-6 py-24"
      data-icod-id="src_components_portfoliosection_tsx_eef2">
      <div
        className="mx-auto max-w-7xl"
        data-icod-id="src_components_portfoliosection_tsx_789f">
        <SectionHeading title="Our Portfolio" subtitle="Explore our latest projects across web, mobile, and branding." />

        {/* Filter tabs */}
        <div
          className="mb-10 flex flex-wrap justify-center gap-3"
          data-icod-id="src_components_portfoliosection_tsx_871b">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full px-6 py-2 text-sm font-medium transition-all ${
                activeCategory === cat
                  ? 'bg-gradient-to-r from-[#3B82F6] to-[#06B6D4] text-white shadow-lg'
                  : 'border border-[#334155] bg-[#1E293B] text-[#94A3B8] hover:border-[#3B82F6] hover:text-[#F8FAFC]'
              }`}
              data-icod-id={`src_components_portfoliosection_tsx_1ac9_${cat}`}>
              {cat}
            </button>
          ))}
        </div>

        {/* Project grid */}
        <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.div
                layout
                key={project._id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group relative overflow-hidden rounded-2xl border border-[#334155] bg-[#1E293B]"
              >
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  data-icod-id={`src_components_portfoliosection_tsx_8d27_${project._id}`} />
                <div
                  className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-[#0F172A] via-[#0F172A]/80 to-transparent p-6 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  data-icod-id={`src_components_portfoliosection_tsx_58e5_${project._id}`}>
                  <h3
                    className="text-xl font-bold text-[#F8FAFC]"
                    data-icod-id={`src_components_portfoliosection_tsx_5f2e_${project._id}`}>{project.title}</h3>
                  <p
                    className="mt-1 text-sm text-[#94A3B8]"
                    data-icod-id={`src_components_portfoliosection_tsx_fc6b_${project._id}`}>{project.description}</p>
                  <div
                    className="mt-3 flex flex-wrap gap-2"
                    data-icod-id={`src_components_portfoliosection_tsx_7018_${project._id}`}>
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-[#3B82F6]/20 px-3 py-1 text-xs text-[#3B82F6]"
                        data-icod-id={`src_components_portfoliosection_tsx_4d7a_${project._id}_${tag}`}>
                        {tag}
                      </span>
                    ))}
                  </div>
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-[#06B6D4] hover:underline"
                    data-icod-id={`src_components_portfoliosection_tsx_5522_${project._id}`}>
                    View Project <ExternalLink size={14} />
                  </a>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <nav
        className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-[#0F172A]/95 shadow-lg backdrop-blur-md' : 'bg-transparent'
        }`}
        data-icod-id="src_components_navbar_tsx_7b79">
        <div
          className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4"
          data-icod-id="src_components_navbar_tsx_17d9">
          <a
            href="#home"
            onClick={(e) => { e.preventDefault(); scrollTo('#home'); }}
            className="text-2xl font-bold text-[#F8FAFC]"
            data-icod-id="src_components_navbar_tsx_4cc9">
            Pixel<span className="text-[#3B82F6]" data-icod-id="src_components_navbar_tsx_e441">Craft</span>
          </a>

          {/* Desktop nav */}
          <div
            className="hidden items-center gap-8 md:flex"
            data-icod-id="src_components_navbar_tsx_833e">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => { e.preventDefault(); scrollTo(link.href); }}
                className="text-sm font-medium text-[#94A3B8] transition-colors hover:text-[#3B82F6]"
                data-icod-id={`src_components_navbar_tsx_7eb3_${link.href}`}>
                {link.label}
              </a>
            ))}
          </div>

          {/* Mobile toggle */}
          <button
            className="text-[#F8FAFC] md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            data-icod-id="src_components_navbar_tsx_27a4">
            {mobileOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>
      {/* Mobile menu overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-8 bg-[#0F172A] md:hidden"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => { e.preventDefault(); scrollTo(link.href); }}
                className="text-2xl font-semibold text-[#F8FAFC] transition-colors hover:text-[#3B82F6]"
                data-icod-id={`src_components_navbar_tsx_50ed_${link.href}`}>
                {link.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

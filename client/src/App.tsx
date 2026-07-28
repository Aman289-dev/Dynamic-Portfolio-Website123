import { useEffect } from 'react';
import { Toaster } from 'react-hot-toast';
import { useAppDispatch } from './store/hooks';
import { fetchContent } from './store/slices/contentSlice';
import { fetchServices } from './store/slices/servicesSlice';
import { fetchProjects } from './store/slices/projectsSlice';
import { fetchTestimonials } from './store/slices/testimonialsSlice';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ServicesSection from './components/ServicesSection';
import PortfolioSection from './components/PortfolioSection';
import TestimonialsSection from './components/TestimonialsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(fetchContent());
    dispatch(fetchServices());
    dispatch(fetchProjects());
    dispatch(fetchTestimonials());
  }, [dispatch]);

  return (
    <div
      className="min-h-screen bg-[#0F172A] text-[#F8FAFC]"
      data-icod-id="src_app_tsx_d46b">
      <Toaster
        position="top-right"
        toastOptions={{
          style: { background: '#1E293B', color: '#F8FAFC', border: '1px solid #334155' },
        }}
      />
      <Navbar />
      <HeroSection />
      <ServicesSection />
      <PortfolioSection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
    </div>
  );
}

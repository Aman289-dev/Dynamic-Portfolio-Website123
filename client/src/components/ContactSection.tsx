import { useState, type FormEvent } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAppSelector } from '../store/hooks';
import { submitContactRequest } from '../services/portfolioService';
import SectionHeading from './SectionHeading';

export default function ContactSection() {
  const { data } = useAppSelector((s) => s.content);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitting, setSubmitting] = useState(false);

  if (!data) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.subject.trim() || !form.message.trim()) {
      toast.error('All fields are required');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email)) {
      toast.error('Please enter a valid email address');
      return;
    }

    setSubmitting(true);
    try {
      await submitContactRequest(form);
      toast.success('Message sent successfully!');
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch {
      toast.error('Failed to send message. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const updateField = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <section
      id="contact"
      className="bg-[#0F172A] px-6 py-24"
      data-icod-id="src_components_contactsection_tsx_2351">
      <div
        className="mx-auto max-w-7xl"
        data-icod-id="src_components_contactsection_tsx_8ddd">
        <SectionHeading title="Get In Touch" subtitle="Ready to start your next project? We'd love to hear from you." />

        <div
          className="grid gap-12 lg:grid-cols-2"
          data-icod-id="src_components_contactsection_tsx_8324">
          {/* Contact info */}
          <div
            className="space-y-8"
            data-icod-id="src_components_contactsection_tsx_2af4">
            <div
              className="flex items-start gap-4"
              data-icod-id="src_components_contactsection_tsx_28ef">
              <div
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#3B82F6]/20 to-[#06B6D4]/20 text-[#3B82F6]"
                data-icod-id="src_components_contactsection_tsx_2068">
                <Mail size={22} />
              </div>
              <div data-icod-id="src_components_contactsection_tsx_6d1c">
                <h3
                  className="font-semibold text-[#F8FAFC]"
                  data-icod-id="src_components_contactsection_tsx_e48f">Email</h3>
                <p
                  className="text-[#94A3B8]"
                  data-icod-id="src_components_contactsection_tsx_f002">{data.contactEmail}</p>
              </div>
            </div>

            <div
              className="flex items-start gap-4"
              data-icod-id="src_components_contactsection_tsx_684c">
              <div
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#3B82F6]/20 to-[#06B6D4]/20 text-[#3B82F6]"
                data-icod-id="src_components_contactsection_tsx_20c4">
                <Phone size={22} />
              </div>
              <div data-icod-id="src_components_contactsection_tsx_9e44">
                <h3
                  className="font-semibold text-[#F8FAFC]"
                  data-icod-id="src_components_contactsection_tsx_1b5a">Phone</h3>
                <p
                  className="text-[#94A3B8]"
                  data-icod-id="src_components_contactsection_tsx_947f">{data.contactPhone}</p>
              </div>
            </div>

            <div
              className="flex items-start gap-4"
              data-icod-id="src_components_contactsection_tsx_3fae">
              <div
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#3B82F6]/20 to-[#06B6D4]/20 text-[#3B82F6]"
                data-icod-id="src_components_contactsection_tsx_23d9">
                <MapPin size={22} />
              </div>
              <div data-icod-id="src_components_contactsection_tsx_8801">
                <h3
                  className="font-semibold text-[#F8FAFC]"
                  data-icod-id="src_components_contactsection_tsx_c1b8">Address</h3>
                <p
                  className="text-[#94A3B8]"
                  data-icod-id="src_components_contactsection_tsx_e43b">{data.contactAddress}</p>
              </div>
            </div>

            {/* Social links */}
            <div className="pt-4" data-icod-id="src_components_contactsection_tsx_9f28">
              <h3
                className="mb-4 font-semibold text-[#F8FAFC]"
                data-icod-id="src_components_contactsection_tsx_1ce3">Follow Us</h3>
              <div
                className="flex gap-4"
                data-icod-id="src_components_contactsection_tsx_7833">
                {data.socialLinks.map((link) => (
                  <a
                    key={link.platform}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg border border-[#334155] bg-[#1E293B] px-4 py-2 text-sm text-[#94A3B8] transition-all hover:border-[#3B82F6] hover:text-[#3B82F6]"
                    data-icod-id={`src_components_contactsection_tsx_f94b_${link.platform}`}>
                    {link.platform}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact form */}
          <form
            onSubmit={handleSubmit}
            className="space-y-5 rounded-2xl border border-[#334155] bg-[#1E293B] p-8"
            data-icod-id="src_components_contactsection_tsx_efa8">
            <div data-icod-id="src_components_contactsection_tsx_d66b">
              <label
                htmlFor="name"
                className="mb-1 block text-sm font-medium text-[#94A3B8]"
                data-icod-id="src_components_contactsection_tsx_a0e8">Name</label>
              <input
                id="name"
                type="text"
                value={form.name}
                onChange={(e) => updateField('name', e.target.value)}
                className="w-full rounded-lg border border-[#334155] bg-[#0F172A] px-4 py-3 text-[#F8FAFC] placeholder-[#64748B] outline-none transition-colors focus:border-[#3B82F6]"
                placeholder="Your name"
                data-icod-id="src_components_contactsection_tsx_cef6" />
            </div>

            <div data-icod-id="src_components_contactsection_tsx_811b">
              <label
                htmlFor="email"
                className="mb-1 block text-sm font-medium text-[#94A3B8]"
                data-icod-id="src_components_contactsection_tsx_c936">Email</label>
              <input
                id="email"
                type="email"
                value={form.email}
                onChange={(e) => updateField('email', e.target.value)}
                className="w-full rounded-lg border border-[#334155] bg-[#0F172A] px-4 py-3 text-[#F8FAFC] placeholder-[#64748B] outline-none transition-colors focus:border-[#3B82F6]"
                placeholder="your@email.com"
                data-icod-id="src_components_contactsection_tsx_91f5" />
            </div>

            <div data-icod-id="src_components_contactsection_tsx_38ca">
              <label
                htmlFor="subject"
                className="mb-1 block text-sm font-medium text-[#94A3B8]"
                data-icod-id="src_components_contactsection_tsx_959b">Subject</label>
              <input
                id="subject"
                type="text"
                value={form.subject}
                onChange={(e) => updateField('subject', e.target.value)}
                className="w-full rounded-lg border border-[#334155] bg-[#0F172A] px-4 py-3 text-[#F8FAFC] placeholder-[#64748B] outline-none transition-colors focus:border-[#3B82F6]"
                placeholder="Project inquiry"
                data-icod-id="src_components_contactsection_tsx_7fab" />
            </div>

            <div data-icod-id="src_components_contactsection_tsx_4970">
              <label
                htmlFor="message"
                className="mb-1 block text-sm font-medium text-[#94A3B8]"
                data-icod-id="src_components_contactsection_tsx_1331">Message</label>
              <textarea
                id="message"
                rows={5}
                value={form.message}
                onChange={(e) => updateField('message', e.target.value)}
                className="w-full resize-none rounded-lg border border-[#334155] bg-[#0F172A] px-4 py-3 text-[#F8FAFC] placeholder-[#64748B] outline-none transition-colors focus:border-[#3B82F6]"
                placeholder="Tell us about your project..."
                data-icod-id="src_components_contactsection_tsx_966b" />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#3B82F6] to-[#06B6D4] px-8 py-3 font-semibold text-white shadow-lg transition-transform hover:scale-105 hover:shadow-[0_0_30px_rgba(59,130,246,0.4)] disabled:opacity-60"
              data-icod-id="src_components_contactsection_tsx_94ab">
              {submitting ? 'Sending...' : 'Send Message'} <Send size={16} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

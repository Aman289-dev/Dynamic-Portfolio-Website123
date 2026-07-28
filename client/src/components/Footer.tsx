import { useAppSelector } from '../store/hooks';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  const { data } = useAppSelector((s) => s.content);

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer
      className="border-t border-[#334155] bg-[#0F172A] px-6 py-16"
      data-icod-id="src_components_footer_tsx_15c5">
      <div
        className="mx-auto max-w-7xl"
        data-icod-id="src_components_footer_tsx_e032">
        <div
          className="grid gap-12 md:grid-cols-3"
          data-icod-id="src_components_footer_tsx_f1ef">
          {/* Brand */}
          <div data-icod-id="src_components_footer_tsx_705b">
            <a
              href="#home"
              onClick={(e) => { e.preventDefault(); scrollTo('#home'); }}
              className="text-2xl font-bold text-[#F8FAFC]"
              data-icod-id="src_components_footer_tsx_7d94">
              Pixel<span className="text-[#3B82F6]" data-icod-id="src_components_footer_tsx_ff8a">Craft</span>
            </a>
            <p
              className="mt-4 text-sm leading-relaxed text-[#94A3B8]"
              data-icod-id="src_components_footer_tsx_816a">
              Award-winning digital studio crafting beautiful, functional experiences that drive results.
            </p>
          </div>

          {/* Nav links */}
          <div data-icod-id="src_components_footer_tsx_3e31">
            <h4
              className="mb-4 font-semibold text-[#F8FAFC]"
              data-icod-id="src_components_footer_tsx_0a4c">Quick Links</h4>
            <ul className="space-y-2" data-icod-id="src_components_footer_tsx_42f7">
              {NAV_LINKS.map((link) => (
                <li
                  key={link.href}
                  data-icod-id={`src_components_footer_tsx_8946_${link.href}`}>
                  <a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); scrollTo(link.href); }}
                    className="text-sm text-[#94A3B8] transition-colors hover:text-[#3B82F6]"
                    data-icod-id={`src_components_footer_tsx_3c92_${link.href}`}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div data-icod-id="src_components_footer_tsx_e7da">
            <h4
              className="mb-4 font-semibold text-[#F8FAFC]"
              data-icod-id="src_components_footer_tsx_3c2d">Connect</h4>
            <div
              className="flex flex-wrap gap-3"
              data-icod-id="src_components_footer_tsx_6935">
              {data?.socialLinks.map((link) => (
                <a
                  key={link.platform}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-[#334155] bg-[#1E293B] px-4 py-2 text-sm text-[#94A3B8] transition-all hover:border-[#3B82F6] hover:text-[#3B82F6]"
                  data-icod-id="src_components_footer_tsx_08d2">
                  {link.platform}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div
          className="mt-12 border-t border-[#334155] pt-8 text-center text-sm text-[#64748B]"
          data-icod-id="src_components_footer_tsx_b105">
          &copy; {new Date().getFullYear()} PixelCraft Studio. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

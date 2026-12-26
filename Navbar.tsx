import { useEffect, useState } from 'react';
import { Menu, X, MapPin, Phone, Calendar } from 'lucide-react';
import { CAFE_INFO } from '../data/cafeData';
import { BrandMark } from './BrandMark';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Menu', href: '#menu' },
  { label: 'About', href: '#about' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Visit Us', href: '#visit' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#FAF6EE]/95 backdrop-blur-md border-b border-[#DDD3C2]/90 shadow-[0_6px_28px_rgba(43,33,26,0.06)] py-2.5'
            : 'bg-gradient-to-b from-[#1E1712]/72 via-[#1E1712]/36 to-transparent py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-4">
          <a
            href="#home"
            aria-label="Bel-ami Franco-Pondicherrian Café — Back to top"
            className="shrink-0 focus-visible:outline-[#FAF6EE]"
          >
            <BrandMark tone={scrolled ? 'dark' : 'light'} size="sm" />
          </a>

          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-[13px] tracking-[0.04em] font-medium transition-colors duration-200 relative group ${
                  scrolled
                    ? 'text-[#2B211A] hover:text-[#465B3A]'
                    : 'text-[#FAF6EE]/92 hover:text-white'
                }`}
              >
                {link.label}
                <span
                  className={`absolute left-0 -bottom-1 h-[1.5px] w-0 group-hover:w-full transition-all duration-250 ${
                    scrolled ? 'bg-[#465B3A]' : 'bg-[#FAF6EE]'
                  }`}
                />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={CAFE_INFO.links.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              className={`hidden sm:inline-flex items-center gap-2 px-4 py-2 text-[12.5px] font-medium tracking-[0.04em] rounded-full transition-all duration-250 ${
                scrolled
                  ? 'bg-[#465B3A] text-[#FAF6EE] hover:bg-[#34462A] shadow-sm'
                  : 'bg-[#FAF6EE] text-[#2B211A] hover:bg-[#F2ECE0] shadow-md'
              }`}
            >
              <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
              Get Directions
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              className={`lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full transition-colors ${
                scrolled
                  ? 'text-[#2B211A] hover:bg-[#EAE1D2]'
                  : 'text-[#FAF6EE] bg-[#1E1712]/35 hover:bg-[#1E1712]/55 backdrop-blur-sm'
              }`}
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div
        id="mobile-nav-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        className={`fixed inset-0 z-50 lg:hidden transition-opacity duration-300 ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          className="absolute inset-0 bg-[#1E1712]/55 backdrop-blur-xs"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />

        <div
          className={`absolute top-0 right-0 h-full w-full max-w-[340px] bg-[#FAF6EE] shadow-2xl flex flex-col justify-between p-6 transition-transform duration-300 ease-out ${
            mobileOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div>
            <div className="flex items-center justify-between pb-6 border-b border-[#DDD3C2]">
              <BrandMark tone="dark" size="sm" />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full text-[#2B211A] hover:bg-[#EAE1D2] transition-colors"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <nav className="mt-6 flex flex-col" aria-label="Mobile menu links">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-3.5 text-[22px] font-serif text-[#2B211A] hover:text-[#465B3A] border-b border-[#EAE1D2]/70 transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="pt-6 space-y-2.5">
            <a
              href={CAFE_INFO.links.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-[#465B3A] text-[#FAF6EE] text-[13.5px] font-medium hover:bg-[#34462A] transition-colors"
            >
              <MapPin className="w-4 h-4" aria-hidden="true" />
              Get Directions
            </a>
            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={`tel:${CAFE_INFO.contact.phoneRaw}`}
                className="inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-full border border-[#DDD3C2] bg-[#F2ECE0] text-[#2B211A] text-[13px] font-medium hover:border-[#465B3A] transition-colors"
              >
                <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                Call
              </a>
              <a
                href={CAFE_INFO.links.reserveTable}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-full border border-[#DDD3C2] bg-[#F2ECE0] text-[#2B211A] text-[13px] font-medium hover:border-[#465B3A] transition-colors"
              >
                <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                Reserve
              </a>
            </div>
            <p className="pt-2 text-center text-[11.5px] text-[#5C4E42]">
              {CAFE_INFO.address.full}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

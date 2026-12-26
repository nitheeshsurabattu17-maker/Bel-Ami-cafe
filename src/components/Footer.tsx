import { MapPin, Phone, Instagram, Calendar } from 'lucide-react';
import { CAFE_INFO } from '../data/cafeData';
import { BrandMark } from './BrandMark';

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Menu', href: '#menu' },
  { label: 'About', href: '#about' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Visit Us', href: '#visit' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#1E1712] text-[#E7DFD2]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-16 pb-10">
        <div className="grid sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#FAF6EE]/12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a href="#home" aria-label="Bel-ami — Back to top" className="inline-block">
              <BrandMark tone="light" size="md" showSubtitle={true} />
            </a>
            <p className="mt-4 text-[13.5px] leading-[1.7] text-[#C9BEB0] max-w-xs">
              Franco-Pondicherrian cuisine, Creole heritage, and Vietnamese freshness in a calm
              first-floor bistro in White Town, Puducherry.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={CAFE_INFO.links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Bel-ami on Instagram"
                className="w-9 h-9 rounded-full border border-[#FAF6EE]/20 flex items-center justify-center text-[#E7DFD2] hover:bg-[#FAF6EE]/10 hover:text-white transition-colors"
              >
                <Instagram className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={`tel:${CAFE_INFO.contact.phoneRaw}`}
                aria-label="Call Bel-ami"
                className="w-9 h-9 rounded-full border border-[#FAF6EE]/20 flex items-center justify-center text-[#E7DFD2] hover:bg-[#FAF6EE]/10 hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={CAFE_INFO.links.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Get directions on Google Maps"
                className="w-9 h-9 rounded-full border border-[#FAF6EE]/20 flex items-center justify-center text-[#E7DFD2] hover:bg-[#FAF6EE]/10 hover:text-white transition-colors"
              >
                <MapPin className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={CAFE_INFO.links.reserveTable}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Reserve a table"
                className="w-9 h-9 rounded-full border border-[#FAF6EE]/20 flex items-center justify-center text-[#E7DFD2] hover:bg-[#FAF6EE]/10 hover:text-white transition-colors"
              >
                <Calendar className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-[11px] uppercase tracking-[0.2em] text-[#C9BEB0] font-medium mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-[13.5px]">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#EDE5D8]/85 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Address & Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-[11px] uppercase tracking-[0.2em] text-[#C9BEB0] font-medium mb-4">
              Visit &amp; Contact
            </h3>
            <p className="text-[13.5px] leading-[1.68] text-[#EDE5D8]/85">
              {CAFE_INFO.address.street}
              <br />
              {CAFE_INFO.address.neighborhood}, {CAFE_INFO.address.city} {CAFE_INFO.address.postalCode}
              <br />
              <span className="text-[#B8AB9B]">1st Floor · {CAFE_INFO.address.plusCode}</span>
            </p>
            <div className="mt-4 space-y-1.5 text-[13.5px]">
              <a
                href={`tel:${CAFE_INFO.contact.phoneRaw}`}
                className="block text-[#EDE5D8] hover:text-white transition-colors"
              >
                {CAFE_INFO.contact.phoneDisplay}
              </a>
              <a
                href={CAFE_INFO.links.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#D8B99B] hover:text-white underline underline-offset-4 transition-colors"
              >
                Google Maps Directions
              </a>
            </div>
          </div>

          {/* Hours Summary */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-[11px] uppercase tracking-[0.2em] text-[#C9BEB0] font-medium mb-4">
              Hours (Google)
            </h3>
            <p className="text-[13px] leading-[1.7] text-[#EDE5D8]/85">
              Wed – Mon
              <br />
              9:30 AM – 10:00 PM
            </p>
            <p className="mt-2 text-[13px] text-[#D8A394]">Tuesday: Closed</p>
            <p className="mt-3 text-[11.5px] leading-[1.5] text-[#A89B8B]">
              Holiday hours may vary. See full schedule in Visit Us.
            </p>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-[12px] text-[#A89B8B]">
          <p>
            © {year} {CAFE_INFO.brandName} · Franco-Pondicherrian Café, Puducherry.
          </p>
          <p>
            Business details sourced from{' '}
            <a
              href={CAFE_INFO.links.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-[#FAF6EE] transition-colors"
            >
              Google Maps
            </a>{' '}
            &amp; the café’s Jan 2025 printed menu.
          </p>
        </div>
      </div>
    </footer>
  );
}

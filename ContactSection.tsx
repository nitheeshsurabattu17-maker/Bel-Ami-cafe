import { useState, type FormEvent } from 'react';
import {
  Phone,
  Instagram,
  MapPin,
  Calendar,
  Copy,
  Check,
  Mail,
  MessageCircle,
  ExternalLink,
} from 'lucide-react';
import { CAFE_INFO } from '../data/cafeData';
import { useReveal } from '../hooks/useReveal';

export function ContactSection() {
  const { ref, isVisible } = useReveal();
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleCopyInquiry = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim() || !message.trim()) {
      setError('Please complete your name, phone or email, and message before copying.');
      return;
    }
    setError(null);

    const formatted = `Hello Bel-ami,\n\nMy name is ${name.trim()} (${contact.trim()}).\n\n${message.trim()}\n\nThank you!`;

    try {
      await navigator.clipboard.writeText(formatted);
      setCopied(true);
      setTimeout(() => setCopied(false), 3500);
    } catch {
      setError('Could not access clipboard automatically. Please call us directly at +91 95141 99901.');
    }
  };

  return (
    <section
      id="contact"
      className="py-20 sm:py-28 bg-[#F2ECE0] border-t border-[#DDD3C2]/75"
    >
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-5 sm:px-8 reveal ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Verified Contact Channels */}
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#A8543F] font-medium mb-3">
              Connect With Us
            </span>
            <h2 className="text-[2.3rem] sm:text-[3rem] leading-[1.08] text-[#2B211A]">
              Say <em className="italic text-[#465B3A]">Bonjour</em>
            </h2>
            <p className="mt-3 text-[14.5px] leading-[1.7] text-[#5C4E42] max-w-lg">
              For today’s specials, group tables, or dietary questions, reach Bel-ami directly by
              phone, send a DM on Instagram, or reserve a table through our verified booking page.
            </p>

            <div className="mt-8 grid sm:grid-cols-2 gap-4">
              {/* Click-to-call */}
              <a
                href={`tel:${CAFE_INFO.contact.phoneRaw}`}
                className="group p-5 rounded-[10px] bg-[#FAF6EE] border border-[#DDD3C2] hover:border-[#465B3A] transition-all duration-200 hover:-translate-y-0.5"
              >
                <div className="w-9 h-9 rounded-full bg-[#E6ECE1] text-[#465B3A] flex items-center justify-center mb-3">
                  <Phone className="w-4 h-4" aria-hidden="true" />
                </div>
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#7A6A5D]">Call Us</p>
                <p className="mt-1 font-serif text-[1.25rem] font-semibold text-[#2B211A] group-hover:text-[#465B3A] transition-colors">
                  {CAFE_INFO.contact.phoneDisplay}
                </p>
                <p className="mt-1 text-[12px] text-[#5C4E42]">Tap to call directly</p>
              </a>

              {/* Official Instagram */}
              <a
                href={CAFE_INFO.links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-5 rounded-[10px] bg-[#FAF6EE] border border-[#DDD3C2] hover:border-[#A8543F] transition-all duration-200 hover:-translate-y-0.5"
              >
                <div className="w-9 h-9 rounded-full bg-[#F3E4DE] text-[#A8543F] flex items-center justify-center mb-3">
                  <Instagram className="w-4 h-4" aria-hidden="true" />
                </div>
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#7A6A5D]">Instagram</p>
                <p className="mt-1 font-serif text-[1.25rem] font-semibold text-[#2B211A] group-hover:text-[#A8543F] transition-colors">
                  {CAFE_INFO.links.instagramHandle}
                </p>
                <p className="mt-1 text-[12px] text-[#5C4E42] inline-flex items-center gap-1">
                  Updates &amp; DMs <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </p>
              </a>

              {/* Verified Google Reserve */}
              <a
                href={CAFE_INFO.links.reserveTable}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-5 rounded-[10px] bg-[#FAF6EE] border border-[#DDD3C2] hover:border-[#465B3A] transition-all duration-200 hover:-translate-y-0.5"
              >
                <div className="w-9 h-9 rounded-full bg-[#E6ECE1] text-[#465B3A] flex items-center justify-center mb-3">
                  <Calendar className="w-4 h-4" aria-hidden="true" />
                </div>
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#7A6A5D]">
                  Reservations
                </p>
                <p className="mt-1 font-serif text-[1.25rem] font-semibold text-[#2B211A] group-hover:text-[#465B3A] transition-colors">
                  Reserve a Table
                </p>
                <p className="mt-1 text-[12px] text-[#5C4E42]">
                  {CAFE_INFO.reservationPartners.join(', ')}
                </p>
              </a>

              {/* Google Maps */}
              <a
                href={CAFE_INFO.links.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-5 rounded-[10px] bg-[#FAF6EE] border border-[#DDD3C2] hover:border-[#465B3A] transition-all duration-200 hover:-translate-y-0.5"
              >
                <div className="w-9 h-9 rounded-full bg-[#E6ECE1] text-[#465B3A] flex items-center justify-center mb-3">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                </div>
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#7A6A5D]">Directions</p>
                <p className="mt-1 font-serif text-[1.25rem] font-semibold text-[#2B211A] group-hover:text-[#465B3A] transition-colors">
                  White Town Bistro
                </p>
                <p className="mt-1 text-[12px] text-[#5C4E42]">2, La Bourdonnais St · 1st Floor</p>
              </a>

              {/* Optional verified email (only renders if configured in cafeData.ts) */}
              {CAFE_INFO.links.email && (
                <a
                  href={`mailto:${CAFE_INFO.links.email}`}
                  className="group p-5 rounded-[10px] bg-[#FAF6EE] border border-[#DDD3C2] hover:border-[#465B3A] transition-all duration-200"
                >
                  <Mail className="w-4 h-4 text-[#465B3A] mb-2" aria-hidden="true" />
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#7A6A5D]">Email</p>
                  <p className="mt-1 text-[13.5px] font-medium text-[#2B211A]">
                    {CAFE_INFO.links.email}
                  </p>
                </a>
              )}

              {/* Optional verified WhatsApp (only renders if configured in cafeData.ts) */}
              {CAFE_INFO.links.whatsapp && (
                <a
                  href={CAFE_INFO.links.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-5 rounded-[10px] bg-[#FAF6EE] border border-[#DDD3C2] hover:border-[#465B3A] transition-all duration-200"
                >
                  <MessageCircle className="w-4 h-4 text-[#465B3A] mb-2" aria-hidden="true" />
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#7A6A5D]">WhatsApp</p>
                  <p className="mt-1 text-[13.5px] font-medium text-[#2B211A]">Message on WhatsApp</p>
                </a>
              )}
            </div>
          </div>

          {/* Honest Quick Message Builder (no fake submission) */}
          <div className="lg:col-span-6 bg-[#FAF6EE] border border-[#DDD3C2] rounded-[12px] p-6 sm:p-8 shadow-[0_14px_36px_rgba(43,33,26,0.05)]">
            <h3 className="font-serif text-[1.75rem] text-[#2B211A]">Prepare a Message</h3>
            <p className="mt-1.5 text-[13.5px] leading-[1.6] text-[#5C4E42]">
              Bel-ami does not list a public email address, so this helper drafts your note to copy
              and send via Instagram DM — or call us directly for the fastest reply.
            </p>

            <form onSubmit={handleCopyInquiry} noValidate className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-[12px] uppercase tracking-[0.1em] text-[#4C3F35] font-medium mb-1.5"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Ananya"
                  className="w-full px-4 py-2.5 rounded-[6px] bg-[#FAF6EE] border border-[#CFC4B1] text-[#2B211A] text-[14px] placeholder:text-[#9A8B7D] focus:border-[#465B3A] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-info"
                  className="block text-[12px] uppercase tracking-[0.1em] text-[#4C3F35] font-medium mb-1.5"
                >
                  Phone or Email
                </label>
                <input
                  id="contact-info"
                  type="text"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="How should Bel-ami reach you?"
                  className="w-full px-4 py-2.5 rounded-[6px] bg-[#FAF6EE] border border-[#CFC4B1] text-[#2B211A] text-[14px] placeholder:text-[#9A8B7D] focus:border-[#465B3A] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-[12px] uppercase tracking-[0.1em] text-[#4C3F35] font-medium mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Table inquiry, dietary preferences, or today’s specials..."
                  className="w-full px-4 py-2.5 rounded-[6px] bg-[#FAF6EE] border border-[#CFC4B1] text-[#2B211A] text-[14px] placeholder:text-[#9A8B7D] focus:border-[#465B3A] focus:outline-none resize-none"
                />
              </div>

              {error && (
                <p role="alert" className="text-[12.5px] text-[#8C4130]">
                  {error}
                </p>
              )}

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#465B3A] text-[#FAF6EE] text-[13px] font-medium hover:bg-[#34462A] transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4" aria-hidden="true" />
                      Copied to Clipboard
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      Copy Message for DM
                    </>
                  )}
                </button>

                <a
                  href={CAFE_INFO.links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[#DDD3C2] text-[#2B211A] text-[13px] font-medium hover:border-[#A8543F] hover:text-[#A8543F] transition-colors"
                >
                  <Instagram className="w-4 h-4" aria-hidden="true" />
                  Open Instagram
                </a>
              </div>

              {copied && (
                <p className="text-[12.5px] text-[#34462A]">
                  Message copied! Paste it into a DM to{' '}
                  <a
                    href={CAFE_INFO.links.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline font-medium"
                  >
                    {CAFE_INFO.links.instagramHandle}
                  </a>{' '}
                  or call {CAFE_INFO.contact.phoneDisplay}.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

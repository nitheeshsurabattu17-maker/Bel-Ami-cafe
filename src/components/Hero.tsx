import { MapPin, Star, ArrowDown, UtensilsCrossed, Calendar } from 'lucide-react';
import { CAFE_INFO } from '../data/cafeData';
import { BrandMark } from './BrandMark';

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[100svh] w-full flex flex-col justify-end overflow-hidden bg-[#1E1712]"
    >
      {/* Authentic Bel-ami first-floor dining room photograph */}
      <img
        src="/images/interior-nook.webp"
        alt="Inside Bel-ami Franco-Pondicherrian Café in White Town, showing the hand-painted lotus mural, green leather armchairs, glowing table lamps, and evening dining tables"
        fetchPriority="high"
        className="absolute inset-0 w-full h-full object-cover object-center hero-ken-burns"
      />

      {/* Refined scrim for contrast without obscuring the photography */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#1A130E]/88 via-[#1A130E]/38 to-[#1A130E]/42"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#1A130E]/68 via-transparent to-transparent"
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 pt-32 pb-16 sm:pb-20 md:pb-24">
        <div className="max-w-2xl">
          {/* Verified location & rating bar */}
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#F2ECE0]/90 font-medium">
              <span className="w-6 h-px bg-[#FAF6EE]/60" aria-hidden="true" />
              White Town · Puducherry
            </span>

            <a
              href="#reviews"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF6EE]/14 backdrop-blur-md border border-[#FAF6EE]/28 text-[#FAF6EE] text-[12px] font-medium hover:bg-[#FAF6EE]/24 transition-colors"
              aria-label={`Rated ${CAFE_INFO.rating.score} out of 5 based on ${CAFE_INFO.rating.totalReviews} Google reviews`}
            >
              <Star className="w-3.5 h-3.5 fill-[#E3B25C] text-[#E3B25C]" aria-hidden="true" />
              <span>{CAFE_INFO.rating.score.toFixed(1)}</span>
              <span className="text-[#FAF6EE]/65">·</span>
              <span className="text-[#FAF6EE]/90">{CAFE_INFO.rating.totalReviews} Google reviews</span>
            </a>
          </div>

          <h1 className="sr-only">Bel-ami — Franco-Pondicherrian Café in White Town, Pondicherry</h1>
          <div className="mb-5" aria-hidden="true">
            <BrandMark tone="light" size="lg" showSubtitle={true} />
          </div>

          <p className="font-serif italic text-[1.45rem] sm:text-[1.75rem] md:text-[2rem] leading-[1.3] text-[#FAF6EE] mb-4 max-w-xl">
            {CAFE_INFO.tagline}
          </p>

          <p className="text-[14.5px] sm:text-[15.5px] leading-[1.68] text-[#EDE5D8]/90 max-w-lg mb-8">
            {CAFE_INFO.shortDescription}
          </p>

          {/* Primary Actions */}
          <div className="flex flex-wrap items-center gap-3.5">
            <a
              href="#menu"
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#FAF6EE] text-[#2B211A] text-[13.5px] font-medium tracking-[0.03em] hover:bg-[#F2ECE0] shadow-lg transition-all duration-200 hover:-translate-y-0.5"
            >
              <UtensilsCrossed className="w-4 h-4 text-[#465B3A]" aria-hidden="true" />
              Explore Menu
            </a>

            <a
              href={CAFE_INFO.links.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full border border-[#FAF6EE]/55 bg-[#1E1712]/35 backdrop-blur-sm text-[#FAF6EE] text-[13.5px] font-medium tracking-[0.03em] hover:bg-[#FAF6EE]/18 transition-all duration-200 hover:-translate-y-0.5"
            >
              <MapPin className="w-4 h-4" aria-hidden="true" />
              Get Directions
            </a>

            <a
              href={CAFE_INFO.links.reserveTable}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3 py-2 text-[13px] font-medium text-[#FAF6EE]/90 hover:text-white underline underline-offset-4 decoration-[#FAF6EE]/45 hover:decoration-[#FAF6EE] transition-colors"
            >
              <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
              Reserve a Table
            </a>
          </div>
        </div>

        {/* Bottom quick meta line & scroll indicator */}
        <div className="mt-12 pt-6 border-t border-[#FAF6EE]/18 flex flex-wrap items-center justify-between gap-4 text-[12px] text-[#EDE5D8]/80">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1.5">
            <span>2, La Bourdonnais St · 1st Floor</span>
            <span className="hidden sm:inline text-[#FAF6EE]/35">•</span>
            <span>Open Wed–Mon · 9:30 AM – 10:00 PM (Tue Closed)*</span>
          </div>

          <a
            href="#about"
            className="inline-flex items-center gap-2 text-[#FAF6EE]/85 hover:text-white transition-colors"
          >
            <span className="tracking-[0.14em] uppercase text-[10.5px]">Discover</span>
            <ArrowDown className="w-3.5 h-3.5 animate-bounce" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

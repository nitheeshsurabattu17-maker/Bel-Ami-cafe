import { useRef } from 'react';
import { Star, ExternalLink, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { CAFE_INFO, GOOGLE_REVIEWS, REVIEW_TOPICS } from '../data/cafeData';
import { useReveal } from '../hooks/useReveal';

function Stars({ rating, size = 'sm' }: { rating: number; size?: 'sm' | 'md' }) {
  const cls = size === 'md' ? 'w-5 h-5' : 'w-3.5 h-3.5';
  return (
    <div className="inline-flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          className={`${cls} ${
            n <= Math.round(rating)
              ? 'fill-[#C88D3B] text-[#C88D3B]'
              : 'fill-[#DDD3C2]/50 text-[#DDD3C2]'
          }`}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

export function ReviewsSection() {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const { ref, isVisible } = useReveal();

  const scrollTrack = (direction: 'prev' | 'next') => {
    const el = scrollRef.current;
    if (!el) return;
    const step = Math.min(420, el.clientWidth * 0.85);
    el.scrollBy({ left: direction === 'next' ? step : -step, behavior: 'smooth' });
  };

  return (
    <section
      id="reviews"
      className="py-20 sm:py-28 bg-[#F2ECE0] border-y border-[#DDD3C2]/75"
    >
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-5 sm:px-8 reveal ${isVisible ? 'is-visible' : ''}`}
      >
        {/* Header & Verified Google Rating Breakdown */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start mb-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#A8543F] font-medium mb-3">
              Verified Google Reviews
            </span>
            <h2 className="text-[2.3rem] sm:text-[3rem] leading-[1.08] text-[#2B211A]">
              Loved by <em className="italic text-[#465B3A]">Locals &amp; Travellers</em>
            </h2>
            <p className="mt-3 text-[14.5px] leading-[1.68] text-[#5C4E42] max-w-xl">
              Selected verbatim reviews directly from Bel-ami’s Google Maps listing. Read all{' '}
              {CAFE_INFO.rating.totalReviews} guest reviews directly on Google.
            </p>

            {/* Verified Review Topic Chips */}
            <div className="mt-6 flex flex-wrap gap-2">
              {REVIEW_TOPICS.map((topic) => (
                <span
                  key={topic.label}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF6EE] border border-[#DDD3C2] text-[12px] text-[#4C3F35]"
                >
                  <span>{topic.label}</span>
                  <span className="text-[#8C7B6C] tabular-nums">{topic.count}</span>
                </span>
              ))}
            </div>
          </div>

          {/* Exact Google Star Summary Card */}
          <div className="lg:col-span-5 bg-[#FAF6EE] border border-[#DDD3C2] rounded-[10px] p-6 sm:p-7 shadow-[0_12px_30px_rgba(43,33,26,0.05)]">
            <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#EAE1D2]">
              <div>
                <div className="flex items-baseline gap-2">
                  <span className="font-serif text-[3.25rem] leading-none font-semibold text-[#2B211A] tabular-nums">
                    {CAFE_INFO.rating.score.toFixed(1)}
                  </span>
                  <span className="text-[14px] text-[#5C4E42]">/ 5.0</span>
                </div>
                <div className="mt-2 flex items-center gap-2">
                  <Stars rating={CAFE_INFO.rating.score} size="md" />
                </div>
                <p className="mt-1.5 text-[12.5px] text-[#5C4E42]">
                  Based on {CAFE_INFO.rating.totalReviews} Google reviews
                </p>
              </div>

              <a
                href={CAFE_INFO.links.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#465B3A] text-[#FAF6EE] text-[12px] font-medium hover:bg-[#34462A] transition-colors shrink-0"
              >
                Read More
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-4 space-y-2" aria-label="Star rating distribution">
              {CAFE_INFO.rating.breakdown.map((row) => {
                const pct = Math.round((row.count / CAFE_INFO.rating.totalReviews) * 100);
                return (
                  <div key={row.stars} className="flex items-center gap-3 text-[12px]">
                    <span className="w-7 text-[#4C3F35] tabular-nums">{row.stars}★</span>
                    <div className="flex-1 h-2 rounded-full bg-[#EAE1D2] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#465B3A]"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <span className="w-8 text-right text-[#5C4E42] tabular-nums">{row.count}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Carousel Controls */}
        <div className="flex items-center justify-between mb-5">
          <p className="text-[12px] uppercase tracking-[0.16em] text-[#5C4E42]">
            {GOOGLE_REVIEWS.length} Featured Google Reviews
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollTrack('prev')}
              aria-label="Scroll to previous reviews"
              className="w-9 h-9 rounded-full border border-[#DDD3C2] bg-[#FAF6EE] text-[#2B211A] hover:border-[#465B3A] flex items-center justify-center transition-colors"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack('next')}
              aria-label="Scroll to next reviews"
              className="w-9 h-9 rounded-full border border-[#DDD3C2] bg-[#FAF6EE] text-[#2B211A] hover:border-[#465B3A] flex items-center justify-center transition-colors"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Review Carousel / Grid */}
        <div
          ref={scrollRef}
          className="flex gap-5 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-2 -mx-5 px-5 sm:mx-0 sm:px-0"
        >
          {GOOGLE_REVIEWS.map((review) => (
            <article
              key={review.id}
              className="snap-start shrink-0 w-[86vw] sm:w-[370px] lg:w-[390px] flex flex-col bg-[#FAF6EE] border border-[#DDD3C2] rounded-[10px] p-6 sm:p-7 shadow-[0_10px_28px_rgba(43,33,26,0.04)]"
            >
              <div className="flex items-start justify-between gap-3 mb-4">
                <Stars rating={review.rating} />
                <Quote className="w-5 h-5 text-[#A8543F]/45 shrink-0" aria-hidden="true" />
              </div>

              <blockquote className="text-[14px] leading-[1.72] text-[#3B3028] flex-1">
                “{review.text}”
              </blockquote>

              <div className="mt-6 pt-4 border-t border-[#EAE1D2]">
                <div className="flex items-baseline justify-between gap-2">
                  <p className="font-serif text-[1.25rem] font-semibold text-[#2B211A]">
                    {review.author}
                  </p>
                  <span className="text-[11.5px] text-[#7A6A5D] shrink-0">
                    {review.relativeDate}
                  </span>
                </div>
                <p className="text-[11.5px] text-[#5C4E42]">{review.badge}</p>
                {(review.mealType || review.pricePerPerson) && (
                  <p className="mt-2 text-[11px] uppercase tracking-[0.08em] text-[#465B3A]">
                    {[review.mealType, review.pricePerPerson].filter(Boolean).join(' · ')}
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href={CAFE_INFO.links.googleMaps}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2B211A] text-[#FAF6EE] text-[13.5px] font-medium hover:bg-[#465B3A] transition-colors shadow-sm"
          >
            Read More on Google
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

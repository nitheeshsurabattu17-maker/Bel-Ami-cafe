import { useMemo, useState } from 'react';
import { Expand, ArrowUpRight } from 'lucide-react';
import {
  CAFE_INFO,
  GALLERY_CATEGORIES,
  GALLERY_PHOTOS,
  type GalleryCategory,
} from '../data/cafeData';
import { useReveal } from '../hooks/useReveal';
import { Lightbox } from './Lightbox';

export function GallerySection() {
  const [activeFilter, setActiveFilter] = useState<GalleryCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const { ref, isVisible } = useReveal();

  const filteredPhotos = useMemo(() => {
    if (activeFilter === 'all') return GALLERY_PHOTOS;
    return GALLERY_PHOTOS.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  const slides = useMemo(
    () =>
      filteredPhotos.map((photo) => ({
        src: photo.src,
        alt: photo.alt,
        caption: photo.caption,
        label: GALLERY_CATEGORIES.find((c) => c.id === photo.category)?.label,
      })),
    [filteredPhotos]
  );

  return (
    <section id="gallery" className="py-20 sm:py-28 bg-[#FAF6EE]">
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-5 sm:px-8 reveal ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#A8543F] font-medium mb-3">
              Photography from Bel-ami
            </span>
            <h2 className="text-[2.3rem] sm:text-[3rem] leading-[1.08] text-[#2B211A]">
              Food &amp; <em className="italic text-[#465B3A]">Ambience Gallery</em>
            </h2>
            <p className="mt-3 text-[14.5px] leading-[1.68] text-[#5C4E42]">
              Authentic photographs from Bel-ami’s Google Maps listing — from our red doorway on La
              Bourdonnais Street and lotus-mural dining room to signature dishes.
            </p>
          </div>

          <a
            href={CAFE_INFO.links.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="self-start lg:self-end inline-flex items-center gap-1.5 text-[13px] font-medium text-[#465B3A] hover:text-[#2B211A] underline underline-offset-4 decoration-[#465B3A]/40 transition-colors"
          >
            Follow {CAFE_INFO.links.instagramHandle}
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Gallery categories"
          className="flex flex-wrap items-center gap-2 mb-9"
        >
          {GALLERY_CATEGORIES.map((cat) => {
            const active = activeFilter === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setActiveFilter(cat.id);
                  setLightboxIndex(null);
                }}
                className={`px-4 py-2 rounded-full text-[13px] font-medium transition-all duration-200 ${
                  active
                    ? 'bg-[#2B211A] text-[#FAF6EE]'
                    : 'bg-[#F2ECE0] text-[#4C3F35] border border-[#DDD3C2] hover:border-[#2B211A]/50'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Curated Masonry Layout */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 sm:gap-5 space-y-4 sm:space-y-5">
          {filteredPhotos.map((photo, idx) => (
            <figure
              key={photo.id}
              className="break-inside-avoid group relative overflow-hidden rounded-[8px] bg-[#E8DFCE] shadow-[0_10px_28px_rgba(43,33,26,0.06)]"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="block w-full text-left relative focus-visible:outline-offset-[-3px]"
                aria-label={`View larger photo: ${photo.caption}`}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className={`w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.035] ${
                    photo.aspect === 'landscape' ? 'aspect-[4/3]' : 'aspect-[4/5]'
                  }`}
                />

                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#1A130E]/78 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />

                <div className="absolute top-3 right-3 w-9 h-9 rounded-full bg-[#FAF6EE]/90 text-[#2B211A] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-1 group-hover:translate-y-0 shadow-sm">
                  <Expand className="w-4 h-4" aria-hidden="true" />
                </div>

                <figcaption className="absolute inset-x-0 bottom-0 p-4 text-[#FAF6EE] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <p className="text-[12.5px] leading-[1.45] line-clamp-2">{photo.caption}</p>
                </figcaption>
              </button>
            </figure>
          ))}
        </div>
      </div>

      <Lightbox
        slides={slides}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </section>
  );
}

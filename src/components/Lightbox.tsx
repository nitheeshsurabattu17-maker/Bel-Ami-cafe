import { useEffect, useRef } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export interface LightboxSlide {
  src: string;
  alt: string;
  caption: string;
  label?: string;
}

interface LightboxProps {
  slides: LightboxSlide[];
  index: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export function Lightbox({ slides, index, onClose, onChangeIndex }: LightboxProps) {
  const touchStartX = useRef<number | null>(null);

  const isOpen = index !== null && slides[index] !== undefined;
  const hasMultiple = slides.length > 1;

  useEffect(() => {
    if (!isOpen || index === null) return;

    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (hasMultiple && e.key === 'ArrowRight') {
        onChangeIndex((index + 1) % slides.length);
      }
      if (hasMultiple && e.key === 'ArrowLeft') {
        onChangeIndex((index - 1 + slides.length) % slides.length);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, index, hasMultiple, onClose, onChangeIndex, slides.length]);

  if (!isOpen || index === null) return null;

  const slide = slides[index];

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!hasMultiple || touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 48) {
      if (delta < 0) onChangeIndex((index + 1) % slides.length);
      else onChangeIndex((index - 1 + slides.length) % slides.length);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={slide.alt}
      className="fixed inset-0 z-50 flex flex-col bg-[#16100C]/95 backdrop-blur-sm"
      onClick={onClose}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Top Bar */}
      <div
        className="flex items-center justify-between px-5 sm:px-8 py-4 text-[#FAF6EE]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 text-[12.5px] tracking-[0.08em] uppercase text-[#E7DFD2]/85">
          {slide.label && <span>{slide.label}</span>}
          {hasMultiple && (
            <span className="tabular-nums text-[#E7DFD2]/60">
              {index + 1} / {slides.length}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close image viewer"
          className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#FAF6EE]/10 text-[#FAF6EE] hover:bg-[#FAF6EE]/20 transition-colors"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>

      {/* Main Image */}
      <div
        className="flex-1 min-h-0 relative flex items-center justify-center px-4 sm:px-16 pb-4"
        onClick={onClose}
      >
        {hasMultiple && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onChangeIndex((index - 1 + slides.length) % slides.length);
            }}
            aria-label="Previous photo"
            className="hidden sm:inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#FAF6EE]/10 text-[#FAF6EE] hover:bg-[#FAF6EE]/22 transition-colors absolute left-5 z-10"
          >
            <ChevronLeft className="w-6 h-6" aria-hidden="true" />
          </button>
        )}

        <img
          src={slide.src}
          alt={slide.alt}
          onClick={(e) => e.stopPropagation()}
          className="max-h-full max-w-full object-contain rounded-[4px] shadow-2xl select-none"
        />

        {hasMultiple && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onChangeIndex((index + 1) % slides.length);
            }}
            aria-label="Next photo"
            className="hidden sm:inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#FAF6EE]/10 text-[#FAF6EE] hover:bg-[#FAF6EE]/22 transition-colors absolute right-5 z-10"
          >
            <ChevronRight className="w-6 h-6" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Caption & Mobile Nav */}
      <div
        className="px-5 sm:px-8 pb-6 pt-2 text-center max-w-2xl mx-auto w-full"
        onClick={(e) => e.stopPropagation()}
      >
        <p className="text-[13.5px] sm:text-[14px] leading-[1.6] text-[#EDE5D8]/90">
          {slide.caption}
        </p>

        {hasMultiple && (
          <div className="mt-4 flex sm:hidden items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onChangeIndex((index - 1 + slides.length) % slides.length)}
              aria-label="Previous photo"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#FAF6EE]/14 text-[#FAF6EE]"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <span className="text-[12px] text-[#E7DFD2]/70 tabular-nums">
              Swipe or tap · {index + 1}/{slides.length}
            </span>
            <button
              type="button"
              onClick={() => onChangeIndex((index + 1) % slides.length)}
              aria-label="Next photo"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#FAF6EE]/14 text-[#FAF6EE]"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

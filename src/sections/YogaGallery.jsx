import { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import {
  GALLERY_FILTERS,
  GALLERY_ITEMS,
  GALLERY_MANDATORY_NOTICE,
} from '../data/gallery';
import { SectionHeading } from '../components/SectionHeading';
import ImageWithFallback from '../components/ImageWithFallback';
import DemoNotice from '../components/DemoNotice';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import { useGalleryNavigation } from '../hooks/useGalleryNavigation';

export default function YogaGallery() {
  const [selectedCategory, setSelectedCategory] = useState('All Images');
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const closeBtnRef = useRef(null);

  const filtered =
    selectedCategory === 'All Images'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  const isOpen = lightboxIndex !== null && filtered[lightboxIndex] !== undefined;
  useBodyScrollLock(isOpen);

  const { goPrev, goNext } = useGalleryNavigation({
    isOpen,
    total: filtered.length,
    currentIndex: lightboxIndex ?? 0,
    onChangeIndex: setLightboxIndex,
    onClose: () => setLightboxIndex(null),
  });

  useEffect(() => {
    if (isOpen) {
      closeBtnRef.current?.focus();
    }
  }, [isOpen]);

  const currentItem = isOpen ? filtered[lightboxIndex] : null;

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="leo-section bg-[#F0E9DB]/60 border-b border-[#E0DACF]"
    >
      <div className="leo-container">
        <SectionHeading
          label="MOMENTS WITHIN THE CIRCLE · 56 CURATED VISUALS"
          title="Movement, Awareness and Beautiful Spaces."
          description="Browse a photographic and conceptual visual archive organised across traditional yoga, studio architecture, meditation, workshops and Tamil Nadu dawn landscapes."
        />

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter gallery images by category"
          className="mt-8 flex flex-wrap gap-2"
        >
          {GALLERY_FILTERS.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat}
              onClick={() => {
                setSelectedCategory(cat);
                setLightboxIndex(null);
              }}
              className={`min-h-[42px] rounded-full px-4 py-1.5 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#292B48] text-[#FAF8F2]'
                  : 'border border-[#E0DACF] bg-[#FAF8F2] text-[#292B48] hover:border-[#91452F]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Artistic Asymmetric Editorial Exhibition Grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 items-center">
          {filtered.map((item, idx) => {
            const isCircle = item.layout === 'circle';
            const isPortrait = item.layout === 'portrait';
            return (
              <figure
                key={item.id}
                data-aos="fade-up"
                data-aos-delay={Math.min((idx % 4) * 50, 150)}
                className={`m-0 group ${isCircle ? 'flex flex-col items-center text-center' : ''}`}
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Inspect ${item.title} in gallery lightbox`}
                  className={`block w-full overflow-hidden border border-[#E0DACF] bg-[#FAF8F2] transition-all duration-300 hover:border-[#91452F] cursor-pointer ${
                    isCircle
                      ? 'mx-auto w-56 h-56 sm:w-60 sm:h-60 rounded-full'
                      : 'rounded-xl'
                  }`}
                >
                  <ImageWithFallback
                    src={item.src}
                    alt={item.alt}
                    aspectRatio={
                      isCircle
                        ? '1 / 1'
                        : isPortrait
                        ? '3 / 4'
                        : item.isIllustration
                        ? '6 / 5'
                        : '16 / 11'
                    }
                    imgClassName={item.isIllustration ? 'object-contain p-3' : 'object-cover group-hover:scale-105 transition-transform duration-500'}
                  />
                </button>
                <figcaption className="mt-2.5 text-xs">
                  <span className="block font-medium text-[#292B48]">{item.title}</span>
                  <span className="text-[#6C6973]">
                    {item.category} · {item.license}
                  </span>
                </figcaption>
              </figure>
            );
          })}
        </div>

        <DemoNotice className="mt-10">{GALLERY_MANDATORY_NOTICE}</DemoNotice>
      </div>

      {/* Accessible Gallery Lightbox */}
      {isOpen && currentItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C2037]/90 p-4 backdrop-blur-xs"
          onClick={() => setLightboxIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`Gallery preview: ${currentItem.title}`}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl rounded-2xl border border-[#4D506D] bg-[#FAF8F2] p-5 sm:p-7 shadow-2xl"
          >
            <div className="mb-4 flex items-center justify-between gap-4 border-b border-[#E0DACF] pb-3">
              <div>
                <p className="editorial-label text-[#91452F] m-0">
                  {currentItem.category} · {lightboxIndex + 1} / {filtered.length}
                </p>
                <h3 className="font-display text-xl sm:text-2xl text-[#292B48]">
                  {currentItem.title}
                </h3>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close gallery lightbox"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E0DACF] bg-[#FFFFFF] text-[#292B48] hover:bg-[#292B48] hover:text-[#FAF8F2] cursor-pointer"
              >
                <X className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
              </button>
            </div>

            <div className="relative overflow-hidden rounded-xl border border-[#E0DACF] bg-[#FFFFFF]">
              <img
                src={currentItem.src}
                alt={currentItem.alt}
                className="max-h-[60vh] w-full object-contain mx-auto"
              />
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs text-[#6C6973]">
                <span>Source Attribution: {currentItem.creator}</span> ·{' '}
                <span>Licence: {currentItem.license}</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous gallery image"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#E0DACF] bg-[#FFFFFF] px-4 py-2 text-xs font-semibold text-[#292B48] hover:border-[#292B48] cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next gallery image"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#E0DACF] bg-[#FFFFFF] px-4 py-2 text-xs font-semibold text-[#292B48] hover:border-[#292B48] cursor-pointer"
                >
                  <span>Next</span>
                  <ChevronRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

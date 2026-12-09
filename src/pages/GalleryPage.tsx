import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, ImagePlus, X } from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import { UI_COPY } from '../data/uiTranslations';
import type { GalleryCategory, GalleryItem } from '../types/academy';
import { ResilientImage } from '../components/ResilientImage';

const CATEGORIES: Array<'All' | GalleryCategory> = [
  'All',
  'Training',
  'Matches',
  'Awards',
  'Events',
  'Education',
];

export function GalleryPage() {
  const { lang, siteData, navigate, authUser } = useAcademy();
  const t = UI_COPY[lang];
  const [selectedCategory, setSelectedCategory] = useState<'All' | GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const items =
    selectedCategory === 'All'
      ? siteData.gallery
      : siteData.gallery.filter((item) => item.category === selectedCategory);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % items.length));
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + items.length) % items.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, items.length]);

  const activeItem: GalleryItem | null =
    lightboxIndex !== null && items[lightboxIndex] ? items[lightboxIndex] : null;

  return (
    <div>
      {/* Header */}
      <section className="bg-[#172B26] text-[#F4EBDD] py-16 lg:py-20 border-b border-[#C69B51]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs uppercase tracking-[0.22em] text-[#C69B51] font-semibold">
              {t.sections.galleryEyebrow}
            </p>
            <h1 className="font-display text-4xl lg:text-5xl font-semibold text-[#F4EBDD]">
              {t.galleryPage.heading}
            </h1>
            <p className="text-base text-[#F4EBDD]/80 leading-relaxed">
              {t.galleryPage.subheading}
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/academy-dashboard')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-[#C69B51]/60 text-xs font-medium text-[#C69B51] hover:bg-[#C69B51]/10 cursor-pointer self-start whitespace-nowrap"
          >
            <ImagePlus className="w-4 h-4" />
            <span>
              {authUser
                ? lang === 'mr'
                  ? 'गॅलरी व्यवस्थापित करा'
                  : 'Manage Gallery'
                : lang === 'mr'
                  ? 'अधिकृत अपलोड (डॅशबोर्ड)'
                  : 'Authorized Upload'}
            </span>
          </button>
        </div>
      </section>

      {/* Filter Tabs & Grid */}
      <section className="py-12 lg:py-16 bg-[#F4EBDD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label={lang === 'mr' ? 'गॅलरी विभाग' : 'Gallery categories'}
            className="flex flex-wrap items-center gap-2 p-1.5 bg-[#FAF5EC] border border-[#172B26]/12 rounded-lg w-fit"
          >
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              const label = cat === 'All' ? t.galleryPage.all : t.galleryPage.categories[cat];
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setSelectedCategory(cat);
                    setLightboxIndex(null);
                  }}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#172B26] text-[#F4EBDD]'
                      : 'text-[#242824]/80 hover:text-[#172B26]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          {items.length === 0 ? (
            <div className="p-12 rounded-xl bg-[#FAF5EC] border border-[#172B26]/12 text-center">
              <p className="text-base text-[#242824]/75">
                {lang === 'mr'
                  ? 'या विभागात अद्याप छायाचित्रे जोडलेली नाहीत.'
                  : 'No photographs have been uploaded in this category yet.'}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
              {items.map((item, idx) => (
                <article
                  key={item.id}
                  className="rounded-xl overflow-hidden bg-[#FAF5EC] border border-[#172B26]/12 flex flex-col"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    className="group relative aspect-[4/3] w-full overflow-hidden bg-[#172B26] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C69B51]"
                  >
                    <ResilientImage
                      src={item.imageUrl}
                      alt={item.title[lang]}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </button>
                  <div className="p-6 space-y-2 flex-1 flex flex-col justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-xs text-[#879A8C] tabular-nums">
                        <span className="text-[#A8492D] font-medium">
                          {t.galleryPage.categories[item.category]}
                        </span>
                        <span aria-hidden="true">·</span>
                        <time dateTime={item.createdAt}>{item.createdAt}</time>
                      </div>
                      <h2 className="font-display text-xl font-semibold text-[#172B26]">
                        {item.title[lang]}
                      </h2>
                      <p className="text-sm text-[#242824]/80 leading-relaxed">
                        {item.description[lang]}
                      </p>
                    </div>
                    {item.isPlaceholder && (
                      <p className="pt-3 text-xs text-[#A8492D] font-medium border-t border-[#172B26]/10">
                        {t.galleryPage.placeholderNotice}
                      </p>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Accessible Lightbox Modal */}
      {activeItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title[lang]}
          className="fixed inset-0 z-50 bg-[#172B26]/95 flex items-center justify-center p-4 sm:p-6"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#FAF5EC] rounded-xl overflow-hidden border border-[#C69B51]/45"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 bg-[#172B26] text-[#F4EBDD] border-b border-[#C69B51]/25">
              <p className="text-xs text-[#C69B51] font-medium">
                {t.galleryPage.categories[activeItem.category]} · {lightboxIndex + 1} / {items.length}
              </p>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label={t.galleryPage.closeLightbox}
                className="w-9 h-9 rounded-md flex items-center justify-center text-[#F4EBDD] hover:text-[#C69B51] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative bg-[#172B26] max-h-[65vh] flex items-center justify-center overflow-hidden">
              <img
                src={activeItem.imageUrl}
                alt={activeItem.title[lang]}
                referrerPolicy="no-referrer"
                className="max-h-[65vh] w-auto object-contain"
              />
              {items.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex - 1 + items.length) % items.length)
                    }
                    aria-label="Previous photo"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#172B26]/85 text-[#F4EBDD] border border-[#C69B51]/40 flex items-center justify-center hover:border-[#C69B51] cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex((lightboxIndex + 1) % items.length)}
                    aria-label="Next photo"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#172B26]/85 text-[#F4EBDD] border border-[#C69B51]/40 flex items-center justify-center hover:border-[#C69B51] cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-6 space-y-2">
              <h3 className="font-display text-2xl font-semibold text-[#172B26]">
                {activeItem.title[lang]}
              </h3>
              <p className="text-sm text-[#242824]/85 leading-relaxed">
                {activeItem.description[lang]}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

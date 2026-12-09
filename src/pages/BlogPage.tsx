import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Copy, Share2 } from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import { GENUINE_SELECTION_IMAGE } from '../data/seedData';
import { UI_COPY } from '../data/uiTranslations';
import { ResilientImage } from '../components/ResilientImage';

export function BlogPage({ slug }: { slug?: string }) {
  const { lang, siteData, navigate } = useAcademy();
  const t = UI_COPY[lang];
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [copied, setCopied] = useState(false);

  const published = useMemo(
    () => siteData.blogs.filter((b) => b.status === 'published'),
    [siteData.blogs]
  );

  // Individual Article View
  if (slug) {
    const article = published.find((b) => b.slug === slug);
    if (!article) {
      return (
        <section className="py-20 bg-[#F4EBDD] min-h-[60vh]">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center space-y-4">
            <h1 className="font-display text-3xl font-semibold text-[#172B26]">
              {lang === 'mr' ? 'लेख सापडला नाही' : 'Article Not Found'}
            </h1>
            <button
              type="button"
              onClick={() => navigate('/blog')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#172B26] text-[#F4EBDD] text-sm font-medium cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{t.cta.backToBlog}</span>
            </button>
          </div>
        </section>
      );
    }

    const related = published.filter((b) => b.id !== article.id).slice(0, 2);
    const shareUrl = typeof window !== 'undefined' ? window.location.href : '';

    const handleCopy = async () => {
      try {
        await navigator.clipboard.writeText(shareUrl);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2500);
      } catch {
        // Fallback ignored cleanly
      }
    };

    return (
      <article className="bg-[#F4EBDD] pb-20">
        <header className="bg-[#172B26] text-[#F4EBDD] py-14 lg:py-20 border-b border-[#C69B51]/25">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
            <button
              type="button"
              onClick={() => navigate('/blog')}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#C69B51] hover:underline cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{t.cta.backToBlog}</span>
            </button>

            <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#F4EBDD]/75 tabular-nums">
              <span className="text-[#C69B51] font-medium">{article.category[lang]}</span>
              <span aria-hidden="true">·</span>
              <time dateTime={article.publishedAt}>{article.publishedAt}</time>
              <span aria-hidden="true">·</span>
              <span>{article.authorName}</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#F4EBDD] leading-tight">
              {article.title[lang]}
            </h1>

            <p className="text-base sm:text-lg text-[#F4EBDD]/85 leading-relaxed">
              {article.summary[lang]}
            </p>
          </div>
        </header>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
          <div className="rounded-xl overflow-hidden border border-[#C69B51]/40 bg-[#172B26] aspect-[16/9]">
            <ResilientImage
              src={article.featuredImage || GENUINE_SELECTION_IMAGE}
              alt={article.title[lang]}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-6">
          {article.body[lang].split('\n\n').map((paragraph, index) => (
            <p
              key={index}
              className={`text-base sm:text-lg text-[#242824]/90 leading-[1.8] ${
                index === 0 && lang === 'en'
                  ? 'first-letter:font-display first-letter:text-5xl first-letter:font-semibold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-[#172B26]'
                  : ''
              }`}
            >
              {paragraph}
            </p>
          ))}

          {/* Social Sharing */}
          <div className="pt-8 mt-10 border-t border-[#172B26]/15 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#879A8C] font-semibold">
              <Share2 className="w-4 h-4 text-[#A8492D]" />
              <span>{t.blogPage.shareArticle}</span>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`https://wa.me/?text=${encodeURIComponent(
                  `${article.title[lang]} — ${shareUrl}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-md border border-[#172B26]/20 bg-[#FAF5EC] text-xs font-medium text-[#172B26] hover:border-[#A8492D]"
              >
                WhatsApp
              </a>
              <button
                type="button"
                onClick={() => void handleCopy()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-[#172B26]/20 bg-[#FAF5EC] text-xs font-medium text-[#172B26] hover:border-[#A8492D] cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-[#172B26]" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? t.blogPage.linkCopied : t.blogPage.copyLink}</span>
              </button>
            </div>
          </div>

          {/* Related Articles */}
          {related.length > 0 && (
            <section className="pt-10 mt-10 border-t border-[#172B26]/15 space-y-6">
              <h2 className="font-display text-2xl lg:text-3xl font-semibold text-[#172B26]">
                {t.blogPage.relatedArticles}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {related.map((rel) => (
                  <article
                    key={rel.id}
                    className="p-5 rounded-xl bg-[#FAF5EC] border border-[#172B26]/12 space-y-2.5"
                  >
                    <p className="text-xs text-[#879A8C] tabular-nums">
                      {rel.category[lang]} · {rel.publishedAt}
                    </p>
                    <h3 className="font-display text-xl font-semibold text-[#172B26]">
                      {rel.title[lang]}
                    </h3>
                    <button
                      type="button"
                      onClick={() => navigate(`/blog/${rel.slug}`)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#A8492D] hover:underline cursor-pointer"
                    >
                      <span>{t.cta.readMore}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </article>
                ))}
              </div>
            </section>
          )}
        </div>
      </article>
    );
  }

  // Blog Listing View
  const categories = Array.from(new Set(published.map((b) => b.category[lang])));
  const filtered =
    selectedCategory === 'ALL'
      ? published
      : published.filter((b) => b.category[lang] === selectedCategory);
  const featured = filtered.find((b) => b.featured) || filtered[0];
  const rest = featured ? filtered.filter((b) => b.id !== featured.id) : [];

  return (
    <div>
      <section className="bg-[#172B26] text-[#F4EBDD] py-16 lg:py-20 border-b border-[#C69B51]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="text-xs uppercase tracking-[0.22em] text-[#C69B51] font-semibold">
            {t.sections.blogEyebrow}
          </p>
          <h1 className="font-display text-4xl lg:text-5xl font-semibold text-[#F4EBDD]">
            {t.blogPage.heading}
          </h1>
          <p className="text-base text-[#F4EBDD]/80 max-w-2xl leading-relaxed">
            {t.blogPage.subheading}
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-[#F4EBDD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {categories.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 p-1.5 bg-[#FAF5EC] border border-[#172B26]/12 rounded-lg w-fit">
              <button
                type="button"
                onClick={() => setSelectedCategory('ALL')}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md cursor-pointer ${
                  selectedCategory === 'ALL'
                    ? 'bg-[#172B26] text-[#F4EBDD]'
                    : 'text-[#242824]/80 hover:text-[#172B26]'
                }`}
              >
                {t.galleryPage.all}
              </button>
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-[#172B26] text-[#F4EBDD]'
                      : 'text-[#242824]/80 hover:text-[#172B26]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}

          {!featured ? (
            <div className="p-12 rounded-xl bg-[#FAF5EC] border border-[#172B26]/12 text-center">
              <p className="text-base text-[#242824]/80">{t.blogPage.noArticles}</p>
            </div>
          ) : (
            <>
              {/* Featured Article */}
              <article className="rounded-xl overflow-hidden bg-[#FAF5EC] border border-[#C69B51]/40 grid grid-cols-1 lg:grid-cols-12 items-stretch">
                <div className="lg:col-span-6 aspect-[16/10] lg:aspect-auto bg-[#172B26]">
                  <ResilientImage
                    src={featured.featuredImage || GENUINE_SELECTION_IMAGE}
                    alt={featured.title[lang]}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="lg:col-span-6 p-7 lg:p-10 flex flex-col justify-center space-y-4">
                  <div className="flex items-center gap-2 text-xs text-[#879A8C] tabular-nums">
                    <span className="text-[#A8492D] font-semibold uppercase tracking-wider">
                      {t.blogPage.featuredLabel}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{featured.category[lang]}</span>
                    <span aria-hidden="true">·</span>
                    <time dateTime={featured.publishedAt}>{featured.publishedAt}</time>
                  </div>
                  <h2 className="font-display text-2xl lg:text-4xl font-semibold text-[#172B26] leading-snug">
                    {featured.title[lang]}
                  </h2>
                  <p className="text-base text-[#242824]/85 leading-relaxed">
                    {featured.summary[lang]}
                  </p>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => navigate(`/blog/${featured.slug}`)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#172B26] text-[#F4EBDD] text-sm font-semibold hover:bg-[#243d36] cursor-pointer"
                    >
                      <span>{t.cta.readMore}</span>
                      <ArrowRight className="w-4 h-4 text-[#C69B51]" />
                    </button>
                  </div>
                </div>
              </article>

              {/* Secondary Articles Grid */}
              {rest.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                  {rest.map((post) => (
                    <article
                      key={post.id}
                      className="rounded-xl overflow-hidden bg-[#FAF5EC] border border-[#172B26]/12 flex flex-col justify-between"
                    >
                      <div>
                        <div className="aspect-[4/3] bg-[#172B26]">
                          <ResilientImage
                            src={post.featuredImage || GENUINE_SELECTION_IMAGE}
                            alt={post.title[lang]}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="p-6 space-y-2.5">
                          <div className="flex items-center gap-2 text-xs text-[#879A8C] tabular-nums">
                            <span className="text-[#A8492D] font-medium">{post.category[lang]}</span>
                            <span aria-hidden="true">·</span>
                            <time dateTime={post.publishedAt}>{post.publishedAt}</time>
                          </div>
                          <h3 className="font-display text-xl lg:text-2xl font-semibold text-[#172B26]">
                            {post.title[lang]}
                          </h3>
                          <p className="text-sm text-[#242824]/80 leading-relaxed line-clamp-3">
                            {post.summary[lang]}
                          </p>
                        </div>
                      </div>
                      <div className="px-6 pb-6">
                        <button
                          type="button"
                          onClick={() => navigate(`/blog/${post.slug}`)}
                          className="inline-flex items-center gap-2 text-sm font-semibold text-[#A8492D] hover:underline cursor-pointer"
                        >
                          <span>{t.cta.readMore}</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
}

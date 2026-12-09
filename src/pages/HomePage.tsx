import React from 'react';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Flame,
  HeartHandshake,
  Instagram,
  MapPin,
  Phone,
} from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import {
  GENUINE_BANNER_SQUAD_IMAGE,
  GENUINE_CREST_IMAGE,
  GENUINE_SELECTION_IMAGE,
  HERO_ARENA_IMAGE,
} from '../data/seedData';
import { UI_COPY } from '../data/uiTranslations';
import { AchievementMarquee } from '../components/AchievementMarquee';
import { DirectorPortrait } from '../components/DirectorPortrait';
import { ResilientImage } from '../components/ResilientImage';
import { ScheduleCards } from '../components/ScheduleCards';
import { Tilt3DCard } from '../components/Tilt3DCard';

export function HomePage() {
  const { lang, siteData, navigate } = useAcademy();
  const t = UI_COPY[lang];
  const s = siteData.settings;
  const publishedBlogs = siteData.blogs.filter((b) => b.status === 'published').slice(0, 3);
  const previewGallery = siteData.gallery.slice(0, 4);

  return (
    <div>
      {/* 2. HERO SECTION WITH 3D ACADEMY IDENTITY CARD */}
      <section className="relative bg-[#172B26] text-[#F4EBDD] overflow-hidden">
        <div className="absolute inset-0">
          <ResilientImage
            src={HERO_ARENA_IMAGE}
            alt={s.academyName[lang]}
            loading="eager"
            className="w-full h-full object-cover opacity-55"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#172B26]/95 via-[#172B26]/82 to-[#172B26]/55"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-8 space-y-6">
              <p className="text-xs sm:text-sm uppercase tracking-[0.2em] text-[#C69B51] font-medium">
                {s.trustName[lang]} · Pune, Maharashtra
              </p>

              <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.5rem] font-semibold text-[#F4EBDD] leading-[1.14] max-w-3xl">
                {s.heroHeadline[lang]}
              </h1>

              <p className="text-base sm:text-lg text-[#F4EBDD]/85 leading-relaxed max-w-2xl">
                {s.heroSubheadline[lang]}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => navigate('/about')}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-md bg-[#C69B51] text-[#172B26] font-semibold text-sm hover:bg-[#d6ad63] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>{t.cta.exploreAcademy}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/contact#enquiry')}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-md border border-[#C69B51]/70 text-[#F4EBDD] font-medium text-sm hover:bg-[#C69B51]/15 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>{t.cta.enquireTrials}</span>
                </button>
              </div>
            </div>

            {/* 3D Interactive Crest & Sanskrit Motto Card */}
            <div className="lg:col-span-4 flex justify-start lg:justify-end perspective-1200">
              <Tilt3DCard
                intensity={7}
                className="bg-[#172B26]/92 border border-[#C69B51]/55 rounded-xl p-6 sm:p-7 max-w-sm w-full text-center space-y-4"
              >
                <img
                  src={GENUINE_CREST_IMAGE}
                  alt={s.academyName[lang]}
                  className="w-32 h-32 sm:w-36 sm:h-36 mx-auto rounded-full object-cover border-2 border-[#C69B51]/80"
                />
                <div className="space-y-1.5">
                  <p className="font-display text-xl font-semibold text-[#F4EBDD]">
                    {s.academyName[lang]}
                  </p>
                  <p className="text-xs text-[#C69B51] font-medium tracking-wide">
                    {s.mottoSanskrit}
                  </p>
                </div>
              </Tilt3DCard>
            </div>
          </div>
        </div>
      </section>

      {/* CONTINUOUS RUNNING STUDENT ACHIEVEMENT STRIPE */}
      <AchievementMarquee />

      {/* 3. SHORT INTRODUCTION TO THE ACADEMY */}
      <section className="py-16 lg:py-24 bg-[#F4EBDD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center space-y-5">
              <p className="text-xs uppercase tracking-[0.2em] text-[#A8492D] font-semibold">
                {t.sections.heritageEyebrow}
              </p>
              <h2 className="font-display text-3xl lg:text-4xl font-semibold text-[#172B26] leading-tight">
                {s.introHeading[lang]}
              </h2>
              <p className="text-base text-[#242824]/85 leading-relaxed max-w-2xl">
                {s.introBody[lang]}
              </p>
              <div className="pt-2 flex flex-wrap gap-6 text-sm font-medium text-[#172B26]">
                <button
                  type="button"
                  onClick={() => navigate('/about')}
                  className="inline-flex items-center gap-2 text-[#A8492D] hover:underline cursor-pointer"
                >
                  <span>{t.cta.exploreAcademy}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 perspective-1200">
              <Tilt3DCard intensity={4} className="h-72 lg:h-full min-h-[290px] rounded-xl overflow-hidden border border-[#C69B51]/45">
                <ResilientImage
                  src={GENUINE_BANNER_SQUAD_IMAGE}
                  alt={s.academyName[lang]}
                  className="w-full h-full object-cover"
                />
              </Tilt3DCard>
            </div>
          </div>
        </div>
      </section>

      {/* 4. MISSION AND VISION */}
      <section className="py-14 lg:py-20 bg-[#FAF5EC] border-y border-[#172B26]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 perspective-1200">
            <Tilt3DCard intensity={4} className="p-8 rounded-xl bg-[#F4EBDD] border border-[#C69B51]/40 space-y-4">
              <div className="flex items-center gap-3 text-[#A8492D]">
                <Flame className="w-5 h-5" aria-hidden="true" />
                <span className="text-xs uppercase tracking-widest font-semibold">01</span>
              </div>
              <h2 className="font-display text-2xl lg:text-3xl font-semibold text-[#172B26]">
                {t.sections.missionTitle}
              </h2>
              <p className="text-base text-[#242824]/85 leading-relaxed">{s.mission[lang]}</p>
            </Tilt3DCard>

            <Tilt3DCard intensity={4} className="p-8 rounded-xl bg-[#F4EBDD] border border-[#C69B51]/40 space-y-4">
              <div className="flex items-center gap-3 text-[#172B26]">
                <BookOpen className="w-5 h-5 text-[#C69B51]" aria-hidden="true" />
                <span className="text-xs uppercase tracking-widest font-semibold text-[#879A8C]">02</span>
              </div>
              <h2 className="font-display text-2xl lg:text-3xl font-semibold text-[#172B26]">
                {t.sections.visionTitle}
              </h2>
              <p className="text-base text-[#242824]/85 leading-relaxed">{s.vision[lang]}</p>
            </Tilt3DCard>
          </div>
        </div>
      </section>

      {/* 5. ACADEMY IMPACT STATISTICS (Verified Factual Pillars) */}
      <section className="py-16 lg:py-20 bg-[#172B26] text-[#F4EBDD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10 space-y-2">
            <p className="text-xs uppercase tracking-[0.2em] text-[#C69B51] font-medium">
              {t.sections.impactEyebrow}
            </p>
            <h2 className="font-display text-3xl lg:text-4xl font-semibold text-[#F4EBDD]">
              {t.sections.impactTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 perspective-1200">
            {s.impactHighlights.map((item) => (
              <Tilt3DCard
                key={item.id}
                intensity={5}
                className="p-6 rounded-xl border border-[#C69B51]/35 bg-[#172B26] space-y-2"
              >
                <p className="font-display text-3xl font-semibold text-[#C69B51] tabular-nums">
                  {item.value[lang]}
                </p>
                <h3 className="text-base font-semibold text-[#F4EBDD]">{item.label[lang]}</h3>
                <p className="text-xs sm:text-sm text-[#F4EBDD]/75 leading-relaxed">
                  {item.detail[lang]}
                </p>
              </Tilt3DCard>
            ))}
          </div>
        </div>
      </section>

      {/* 6. TRAINING AND EDUCATION PROGRAMMES */}
      <section className="py-16 lg:py-24 bg-[#F4EBDD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs uppercase tracking-[0.2em] text-[#A8492D] font-semibold">
                {t.sections.programmesEyebrow}
              </p>
              <h2 className="font-display text-3xl lg:text-4xl font-semibold text-[#172B26]">
                {t.sections.programmesTitle}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/programmes')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-[#172B26]/25 text-sm font-medium text-[#172B26] hover:border-[#A8492D] hover:text-[#A8492D] transition-colors cursor-pointer self-start whitespace-nowrap"
            >
              <span>{t.nav.programmes}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 perspective-1200">
            {siteData.programmes.map((prog) => (
              <Tilt3DCard
                key={prog.id}
                intensity={4}
                className="p-7 rounded-xl bg-[#FAF5EC] border border-[#172B26]/12 space-y-3"
              >
                <div className="flex items-center justify-between text-xs font-medium text-[#879A8C] tabular-nums">
                  <span>{prog.number}</span>
                  <span className="text-[#A8492D] uppercase tracking-wider">
                    {prog.pillar === 'kabaddi'
                      ? lang === 'mr'
                        ? 'कबड्डी'
                        : 'Kabaddi'
                      : prog.pillar === 'education'
                        ? lang === 'mr'
                          ? 'शिक्षण'
                          : 'Education'
                        : lang === 'mr'
                          ? 'सक्षमीकरण'
                          : 'Empowerment'}
                  </span>
                </div>
                <h3 className="font-display text-xl lg:text-2xl font-semibold text-[#172B26]">
                  {prog.title[lang]}
                </h3>
                <p className="text-sm text-[#242824]/80 leading-relaxed">{prog.summary[lang]}</p>
              </Tilt3DCard>
            ))}
          </div>
        </div>
      </section>

      {/* 7. MEET OUR DIRECTOR */}
      <section className="py-16 lg:py-24 bg-[#FAF5EC] border-y border-[#172B26]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-5 perspective-1200">
              <DirectorPortrait className="h-full min-h-[380px] max-h-[520px]" />
            </div>
            <div className="lg:col-span-7 flex flex-col justify-center space-y-5">
              <p className="text-xs uppercase tracking-[0.2em] text-[#A8492D] font-semibold">
                {t.sections.directorEyebrow}
              </p>
              <h2 className="font-display text-3xl lg:text-4xl font-semibold text-[#172B26] leading-tight">
                {s.directorName[lang]}
              </h2>
              <p className="font-display text-xl italic text-[#A8492D]">
                {s.directorHeadline[lang]}
              </p>
              <p className="text-base text-[#242824]/85 leading-relaxed max-w-2xl">
                {s.directorIntro[lang]}
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => navigate('/director')}
                  className="inline-flex items-center gap-2.5 px-6 py-3 rounded-md bg-[#172B26] text-[#F4EBDD] text-sm font-semibold hover:bg-[#243d36] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>{t.cta.readMoreDirector}</span>
                  <ArrowRight className="w-4 h-4 text-[#C69B51]" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. DAILY TRAINING ROUTINE */}
      <section className="py-16 lg:py-24 bg-[#F4EBDD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs uppercase tracking-[0.2em] text-[#A8492D] font-semibold">
                {t.sections.routineEyebrow}
              </p>
              <h2 className="font-display text-3xl lg:text-4xl font-semibold text-[#172B26]">
                {t.sections.routineTitle}
              </h2>
              <p className="text-base text-[#242824]/80 leading-relaxed">
                {t.sections.routineSubtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/timings')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-[#172B26]/25 text-sm font-medium text-[#172B26] hover:border-[#A8492D] hover:text-[#A8492D] transition-colors cursor-pointer self-start whitespace-nowrap"
            >
              <span>{t.cta.viewFullSchedule}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <ScheduleCards />
        </div>
      </section>

      {/* 9. PHOTO GALLERY PREVIEW */}
      <section className="py-16 lg:py-24 bg-[#FAF5EC] border-y border-[#172B26]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs uppercase tracking-[0.2em] text-[#A8492D] font-semibold">
                {t.sections.galleryEyebrow}
              </p>
              <h2 className="font-display text-3xl lg:text-4xl font-semibold text-[#172B26]">
                {t.sections.galleryTitle}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/gallery')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#A8492D] hover:underline cursor-pointer whitespace-nowrap"
            >
              <span>{t.cta.viewAllGallery}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 perspective-1200">
            {previewGallery.map((item) => (
              <Tilt3DCard
                key={item.id}
                intensity={5}
                className="rounded-xl overflow-hidden bg-[#F4EBDD] border border-[#172B26]/12"
              >
                <button
                  type="button"
                  onClick={() => navigate('/gallery')}
                  className="group text-left w-full cursor-pointer"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-[#172B26]">
                    <ResilientImage
                      src={item.imageUrl}
                      alt={item.title[lang]}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-4 space-y-1.5">
                    <p className="text-xs text-[#879A8C]">
                      {t.galleryPage.categories[item.category]}
                    </p>
                    <h3 className="font-display text-lg font-semibold text-[#172B26] line-clamp-2">
                      {item.title[lang]}
                    </h3>
                  </div>
                </button>
              </Tilt3DCard>
            ))}
          </div>
        </div>
      </section>

      {/* 10. LATEST NEWS AND BLOG ARTICLES */}
      <section className="py-16 lg:py-24 bg-[#F4EBDD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs uppercase tracking-[0.2em] text-[#A8492D] font-semibold">
                {t.sections.blogEyebrow}
              </p>
              <h2 className="font-display text-3xl lg:text-4xl font-semibold text-[#172B26]">
                {t.sections.blogTitle}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/blog')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#A8492D] hover:underline cursor-pointer whitespace-nowrap"
            >
              <span>{t.cta.viewAllNews}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 perspective-1200">
            {publishedBlogs.map((post) => (
              <Tilt3DCard
                key={post.id}
                intensity={4}
                className="rounded-xl overflow-hidden bg-[#FAF5EC] border border-[#172B26]/12 flex flex-col justify-between"
              >
                <article className="h-full flex flex-col justify-between">
                  <div>
                    <div className="aspect-[16/10] bg-[#172B26] overflow-hidden">
                      <ResilientImage
                        src={post.featuredImage || GENUINE_SELECTION_IMAGE}
                        alt={post.title[lang]}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-6 space-y-3">
                      <div className="flex items-center gap-2 text-xs text-[#879A8C] tabular-nums">
                        <span>{post.category[lang]}</span>
                        <span aria-hidden="true">·</span>
                        <time dateTime={post.publishedAt}>{post.publishedAt}</time>
                      </div>
                      <h3 className="font-display text-xl lg:text-2xl font-semibold text-[#172B26] leading-snug">
                        {post.title[lang]}
                      </h3>
                      <p className="text-sm text-[#242824]/80 leading-relaxed line-clamp-3">
                        {post.summary[lang]}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 pb-6 pt-2">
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
              </Tilt3DCard>
            ))}
          </div>
        </div>
      </section>

      {/* 11. OPEN SELECTION TRIALS SECTION */}
      <section className="py-16 lg:py-20 bg-[#172B26] text-[#F4EBDD]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <p className="text-xs uppercase tracking-[0.22em] text-[#C69B51] font-semibold">
            {t.sections.trialsEyebrow}
          </p>
          <h2 className="font-display text-3xl lg:text-5xl font-semibold text-[#F4EBDD]">
            {s.openTrialsHeading[lang]}
          </h2>
          <p className="text-base lg:text-lg text-[#F4EBDD]/85 leading-relaxed max-w-3xl mx-auto">
            {s.openTrialsBody[lang]}
          </p>
          <div className="pt-3 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => navigate('/contact#enquiry')}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-md bg-[#C69B51] text-[#172B26] font-semibold text-sm hover:bg-[#d6ad63] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Calendar className="w-4 h-4" />
              <span>{t.cta.enquireTrials}</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('/timings')}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md border border-[#C69B51]/50 text-[#F4EBDD] text-sm font-medium hover:bg-[#C69B51]/10 transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>{t.cta.viewFullSchedule}</span>
            </button>
          </div>
        </div>
      </section>

      {/* 12. DONATION / SUPPORT SECTION */}
      <section className="py-16 lg:py-20 bg-[#FAF5EC] border-b border-[#172B26]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl bg-[#F4EBDD] border border-[#C69B51]/45 p-8 lg:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl space-y-3">
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#A8492D] font-semibold">
                <HeartHandshake className="w-4 h-4" />
                <span>{t.sections.supportEyebrow}</span>
              </div>
              <h2 className="font-display text-2xl lg:text-4xl font-semibold text-[#172B26]">
                {s.donationHeading[lang]}
              </h2>
              <p className="text-base text-[#242824]/85 leading-relaxed">
                {s.donationBody[lang]}
              </p>
            </div>
            <div className="shrink-0">
              <button
                type="button"
                onClick={() => navigate('/donate')}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-md bg-[#A8492D] text-[#F4EBDD] font-semibold text-sm hover:bg-[#8f3c23] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>{t.nav.donate}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 13. CONTACT INFORMATION */}
      <section className="py-16 lg:py-20 bg-[#F4EBDD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-3">
              <p className="text-xs uppercase tracking-[0.2em] text-[#A8492D] font-semibold">
                {t.sections.contactEyebrow}
              </p>
              <h2 className="font-display text-3xl lg:text-4xl font-semibold text-[#172B26]">
                {t.sections.contactTitle}
              </h2>
              <p className="text-sm text-[#242824]/80 leading-relaxed">
                {s.trustName[lang]}
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="p-6 rounded-xl bg-[#FAF5EC] border border-[#172B26]/12 space-y-3">
                <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#A8492D] font-semibold">
                  <MapPin className="w-4 h-4" />
                  <span>{t.contactPage.addressLabel}</span>
                </div>
                <p className="text-sm text-[#242824]/85 leading-relaxed">{s.address[lang]}</p>
              </div>

              <div className="p-6 rounded-xl bg-[#FAF5EC] border border-[#172B26]/12 space-y-3">
                <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#A8492D] font-semibold">
                  <Phone className="w-4 h-4" />
                  <span>{t.contactPage.phonesLabel}</span>
                </div>
                <div className="space-y-1.5 text-sm font-medium text-[#172B26] tabular-nums">
                  {s.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/\s+/g, '')}`}
                      className="block hover:text-[#A8492D]"
                    >
                      {phone}
                    </a>
                  ))}
                </div>
                <a
                  href={s.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs text-[#A8492D] hover:underline pt-1"
                >
                  <Instagram className="w-3.5 h-3.5" />
                  <span>@krantijyotisavitri_kabaddi</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

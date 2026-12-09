import React from 'react';
import { Calendar } from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import { UI_COPY } from '../data/uiTranslations';
import { ScheduleCards } from '../components/ScheduleCards';

export function TimingsPage() {
  const { lang, siteData, navigate } = useAcademy();
  const t = UI_COPY[lang];
  const s = siteData.settings;

  return (
    <div>
      {/* Dark Green Hero Section with Antique Gold Label & Large Editorial Heading */}
      <section className="bg-[#172B26] text-[#F4EBDD] py-16 lg:py-24 border-b border-[#C69B51]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs sm:text-sm uppercase tracking-[0.22em] text-[#C69B51] font-semibold">
              {t.timingsPage.eyebrow}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#F4EBDD] leading-tight">
              {t.timingsPage.heading}
            </h1>
            <p className="text-base sm:text-lg text-[#F4EBDD]/85 leading-relaxed max-w-2xl">
              {t.timingsPage.subheading}
            </p>
          </div>
        </div>
      </section>

      {/* Warm Ivory Background Behind 3 Equal-Width Desktop Schedule Cards */}
      <section className="py-16 lg:py-24 bg-[#F4EBDD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScheduleCards />
        </div>
      </section>

      {/* Visually Prominent Open Trials Section with Gold Enquiry CTA */}
      <section className="py-16 lg:py-24 bg-[#FAF5EC] border-t border-[#172B26]/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl bg-[#172B26] text-[#F4EBDD] p-8 sm:p-12 lg:p-14 border border-[#C69B51]/45 text-center space-y-5">
            <p className="text-xs sm:text-sm uppercase tracking-[0.22em] text-[#C69B51] font-semibold">
              {t.timingsPage.openTrialsLabel}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#F4EBDD]">
              {s.openTrialsHeading[lang]}
            </h2>
            <p className="text-base sm:text-lg text-[#F4EBDD]/85 leading-relaxed max-w-3xl mx-auto">
              {s.openTrialsBody[lang]}
            </p>
            <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => navigate('/contact#enquiry')}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-md bg-[#C69B51] text-[#172B26] font-semibold text-sm hover:bg-[#d6ad63] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Calendar className="w-4 h-4" />
                <span>{t.cta.enquireTrials}</span>
              </button>
              <a
                href="https://krantijyotikabaddiacademy.in/contact.html#enquiry"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-[#C69B51]/90 hover:text-[#C69B51] underline"
              >
                {lang === 'mr' ? 'अधिकृत संकेतस्थळ संदर्भ' : 'Official Portal Reference'}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

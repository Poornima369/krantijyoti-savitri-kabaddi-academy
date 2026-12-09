import React from 'react';
import { ArrowRight, BookOpen, Compass, ShieldCheck, Users } from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import { UI_COPY } from '../data/uiTranslations';
import { DirectorPortrait } from '../components/DirectorPortrait';
import { ScheduleCards } from '../components/ScheduleCards';

export function DirectorPage() {
  const { lang, siteData, navigate } = useAcademy();
  const t = UI_COPY[lang];
  const s = siteData.settings;

  const pillars =
    lang === 'mr'
      ? [
          {
            icon: ShieldCheck,
            title: 'शिस्त आणि वेळेचे काटेकोर पालन',
            body: 'पहाटे ६:०० पासून सायंकाळपर्यंत प्रत्येक खेळाडूच्या दैनंदिन वेळापत्रकाची शिस्तबद्ध बांधणी.',
          },
          {
            icon: BookOpen,
            title: 'शिक्षण आणि कबड्डीचा समतोल',
            body: 'मैदानावरील सरावामुळे शालेय व महाविद्यालयीन अभ्यासात कोणतीही तडजोड होऊ न देण्याची भूमिका.',
          },
          {
            icon: Users,
            title: 'आत्मविश्वास व वैयक्तिक मार्गदर्शन',
            body: 'ग्रामीण भागातून आलेल्या मुलींना सुरक्षित वातावरण, धीर आणि सकारात्मक मानसिक बळ देणे.',
          },
          {
            icon: Compass,
            title: 'सर्वांगीण व्यक्तिमत्त्व विकास',
            body: 'खेळासोबतच संवाद कौशल्य, नेतृत्व, परस्पर आदर आणि जबाबदारीची जाणीव रुजवणे.',
          },
        ]
      : [
          {
            icon: ShieldCheck,
            title: 'Structured Daily Discipline',
            body: 'Maintaining a clear, dependable rhythm from 6:00 AM conditioning through evening tactical practice.',
          },
          {
            icon: BookOpen,
            title: 'Uncompromised Educational Balance',
            body: 'Ensuring daytime school, college attendance, and exam preparation remain central to every athlete’s schedule.',
          },
          {
            icon: Users,
            title: 'Confidence & Personal Guidance',
            body: 'Supporting young girls—especially from rural and modest backgrounds—with encouragement, care, and clear mentorship.',
          },
          {
            icon: Compass,
            title: 'Holistic Personal Development',
            body: 'Cultivating teamwork, resilience, respectful conduct, and leadership that carry forward well beyond competitive mats.',
          },
        ];

  return (
    <div>
      {/* Dark Green Header Section */}
      <section className="bg-[#172B26] text-[#F4EBDD] py-16 lg:py-24 border-b border-[#C69B51]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-5">
              <DirectorPortrait className="h-full min-h-[360px]" />
            </div>

            <div className="lg:col-span-7 flex flex-col justify-center space-y-5">
              <p className="text-xs uppercase tracking-[0.22em] text-[#C69B51] font-semibold">
                {t.directorPage.eyebrow} · {s.trustName[lang]}
              </p>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#F4EBDD] leading-tight">
                {s.directorHeadline[lang]}
              </h1>
              <p className="font-display text-2xl text-[#C69B51] font-medium">
                {s.directorName[lang]}
              </p>
              <p className="text-base text-[#F4EBDD]/85 leading-relaxed max-w-2xl">
                {s.directorIntro[lang]}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy & Mentorship Pillars */}
      <section className="py-16 lg:py-20 bg-[#F4EBDD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl space-y-4">
            <h2 className="font-display text-3xl lg:text-4xl font-semibold text-[#172B26]">
              {t.directorPage.pillarsTitle}
            </h2>
            <p className="text-base lg:text-lg text-[#242824]/85 leading-relaxed">
              {s.directorPhilosophy[lang]}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="p-7 rounded-xl bg-[#FAF5EC] border border-[#172B26]/12 space-y-3"
                >
                  <div className="w-11 h-11 rounded-lg bg-[#172B26] flex items-center justify-center">
                    <Icon className="w-5 h-5 text-[#C69B51]" />
                  </div>
                  <h3 className="font-display text-xl lg:text-2xl font-semibold text-[#172B26]">
                    {pillar.title}
                  </h3>
                  <p className="text-sm lg:text-base text-[#242824]/80 leading-relaxed">
                    {pillar.body}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Daily Routine under Director's Guidance */}
      <section className="py-16 lg:py-20 bg-[#FAF5EC] border-t border-[#172B26]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs uppercase tracking-[0.2em] text-[#A8492D] font-semibold">
                {t.sections.routineEyebrow}
              </p>
              <h2 className="font-display text-3xl lg:text-4xl font-semibold text-[#172B26]">
                {t.directorPage.dailyScheduleTitle}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/contact#enquiry')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#C69B51] text-[#172B26] text-sm font-semibold hover:bg-[#d6ad63] transition-colors cursor-pointer self-start whitespace-nowrap"
            >
              <span>{t.cta.enquireTrials}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <ScheduleCards />
        </div>
      </section>
    </div>
  );
}

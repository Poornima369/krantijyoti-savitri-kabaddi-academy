import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import {
  GENUINE_COLLAGE_IMAGE,
  GENUINE_INDOOR_MAT_IMAGE,
  GENUINE_OFFICE_SQUAD_IMAGE,
} from '../data/seedData';
import { UI_COPY } from '../data/uiTranslations';
import { ResilientImage } from '../components/ResilientImage';
import { Tilt3DCard } from '../components/Tilt3DCard';

export function ProgrammesPage() {
  const { lang, siteData, navigate } = useAcademy();
  const t = UI_COPY[lang];

  return (
    <div>
      {/* Header */}
      <section className="bg-[#172B26] text-[#F4EBDD] py-16 lg:py-24 border-b border-[#C69B51]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs uppercase tracking-[0.22em] text-[#C69B51] font-semibold">
              {t.sections.programmesEyebrow}
            </p>
            <h1 className="font-display text-4xl lg:text-5xl font-semibold text-[#F4EBDD]">
              {t.sections.programmesTitle}
            </h1>
            <p className="text-base lg:text-lg text-[#F4EBDD]/85 leading-relaxed">
              {lang === 'mr'
                ? 'कबड्डी मॅट प्रशिक्षण, शारीरिक तंदुरुस्ती, सराव सामने, शालेय-महाविद्यालयीन अभ्यास आणि ग्रामीण मुलींसाठी संधी यांचा एकत्रित उपक्रम.'
                : 'Structured training across kabaddi mat skills, physical conditioning, tactical match preparation, academic support, and personal development for girls across Maharashtra.'}
            </p>
          </div>
        </div>
      </section>

      {/* Three Visual Pillar Showcase with Genuine Academy Photos & 3D Depth */}
      <section className="py-14 lg:py-20 bg-[#F4EBDD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 mb-14 perspective-1200">
            <Tilt3DCard intensity={5} className="rounded-xl overflow-hidden bg-[#FAF5EC] border border-[#172B26]/12">
              <div className="aspect-[4/3]">
                <ResilientImage
                  src={GENUINE_INDOOR_MAT_IMAGE}
                  alt={lang === 'mr' ? 'कबड्डी मॅट प्रशिक्षण' : 'Kabaddi Mat Training'}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 space-y-2">
                <h2 className="font-display text-2xl font-semibold text-[#172B26]">
                  {lang === 'mr' ? 'मॅट कौशल्य व डावपेच' : 'Mat Skills & Tactical Raids'}
                </h2>
                <p className="text-sm text-[#242824]/80 leading-relaxed">
                  {lang === 'mr'
                    ? 'चढाई, पकड, पादहालचाल आणि सांघिक समन्वयाचा नियमित सराव.'
                    : 'Focused raid execution, defensive chains, and practice matches.'}
                </p>
              </div>
            </Tilt3DCard>

            <Tilt3DCard intensity={5} className="rounded-xl overflow-hidden bg-[#FAF5EC] border border-[#172B26]/12">
              <div className="aspect-[4/3]">
                <ResilientImage
                  src={GENUINE_COLLAGE_IMAGE}
                  alt={lang === 'mr' ? 'शारीरिक तंदुरुस्ती सराव' : 'Physical Conditioning'}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 space-y-2">
                <h2 className="font-display text-2xl font-semibold text-[#172B26]">
                  {lang === 'mr' ? 'शारीरिक तंदुरुस्ती विकास' : 'Physical Conditioning'}
                </h2>
                <p className="text-sm text-[#242824]/80 leading-relaxed">
                  {lang === 'mr'
                    ? 'सकाळच्या सत्रात वेग, दमसास, लवचिकता आणि ताकद वाढवणारे प्रशिक्षण.'
                    : 'Morning endurance, agility ladder drills, and strength conditioning.'}
                </p>
              </div>
            </Tilt3DCard>

            <Tilt3DCard intensity={5} className="rounded-xl overflow-hidden bg-[#FAF5EC] border border-[#172B26]/12">
              <div className="aspect-[4/3]">
                <ResilientImage
                  src={GENUINE_OFFICE_SQUAD_IMAGE}
                  alt={lang === 'mr' ? 'शैक्षणिक अभ्यास सहाय्य' : 'Academic Study Support'}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 space-y-2">
                <h2 className="font-display text-2xl font-semibold text-[#172B26]">
                  {lang === 'mr' ? 'शैक्षणिक पाठबळ व विकास' : 'Academic Support & Growth'}
                </h2>
                <p className="text-sm text-[#242824]/80 leading-relaxed">
                  {lang === 'mr'
                    ? 'शाळा व महाविद्यालयीन शिक्षणासाठी दिवसाचा पूर्ण वेळ राखीव.'
                    : 'Daytime hours fully dedicated to school, college, and personal study.'}
                </p>
              </div>
            </Tilt3DCard>
          </div>

          {/* Detailed Programme Directory */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {siteData.programmes.map((prog) => (
              <article
                key={prog.id}
                className="p-7 lg:p-8 rounded-xl bg-[#FAF5EC] border border-[#172B26]/12 space-y-3"
              >
                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-widest text-[#A8492D] tabular-nums">
                  <span>{prog.number}</span>
                  <span className="text-[#879A8C]">
                    {prog.pillar === 'kabaddi'
                      ? lang === 'mr'
                        ? 'क्रीडा प्रशिक्षण'
                        : 'Kabaddi Training'
                      : prog.pillar === 'education'
                        ? lang === 'mr'
                          ? 'शिक्षण'
                          : 'Education'
                        : lang === 'mr'
                          ? 'महिला सक्षमीकरण'
                          : 'Empowerment'}
                  </span>
                </div>
                <h3 className="font-display text-2xl font-semibold text-[#172B26]">
                  {prog.title[lang]}
                </h3>
                <p className="text-sm font-medium text-[#172B26]/90">{prog.summary[lang]}</p>
                <p className="text-sm text-[#242824]/80 leading-relaxed">{prog.details[lang]}</p>
              </article>
            ))}
          </div>

          {/* Enquiry Note without Invented Fees */}
          <div className="mt-12 p-8 rounded-xl bg-[#172B26] text-[#F4EBDD] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <h2 className="font-display text-2xl lg:text-3xl font-semibold text-[#F4EBDD]">
                {lang === 'mr' ? 'निवड चाचणी व सविस्तर माहितीसाठी संपर्क' : 'Selection Trials & Admission Guidance'}
              </h2>
              <p className="text-sm text-[#F4EBDD]/80 leading-relaxed">
                {siteData.settings.openTrialsBody[lang]}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                type="button"
                onClick={() => navigate('/timings')}
                className="px-5 py-3 rounded-md border border-[#C69B51]/60 text-sm font-medium text-[#F4EBDD] hover:bg-[#C69B51]/10 cursor-pointer whitespace-nowrap"
              >
                {t.cta.viewFullSchedule}
              </button>
              <button
                type="button"
                onClick={() => navigate('/contact#enquiry')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#C69B51] text-[#172B26] text-sm font-semibold hover:bg-[#d6ad63] cursor-pointer whitespace-nowrap"
              >
                <span>{t.cta.enquireTrials}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

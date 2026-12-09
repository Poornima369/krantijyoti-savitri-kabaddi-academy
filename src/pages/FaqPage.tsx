import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import type { FaqItem } from '../types/academy';

export function FaqPage() {
  const { lang, siteData, navigate } = useAcademy();
  const [activeCat, setActiveCat] = useState<'all' | FaqItem['category']>('all');
  const [openId, setOpenId] = useState<string | null>(siteData.faqs[0]?.id ?? null);

  const catLabels: Record<'all' | FaqItem['category'], { en: string; mr: string }> = {
    all: { en: 'All Questions', mr: 'सर्व प्रश्न' },
    about: { en: 'About Academy', mr: 'अकॅडमी परिचय' },
    training: { en: 'Kabaddi Training', mr: 'कबड्डी सराव' },
    education: { en: 'Education', mr: 'शिक्षण' },
    trials: { en: 'Open Trials', mr: 'निवड चाचणी' },
    facilities: { en: 'Facilities & Guidance', mr: 'सुविधा व मार्गदर्शन' },
    contact: { en: 'Contact', mr: 'संपर्क' },
  };

  const filtered =
    activeCat === 'all'
      ? siteData.faqs
      : siteData.faqs.filter((f) => f.category === activeCat);

  return (
    <div>
      <section className="bg-[#172B26] text-[#F4EBDD] py-16 lg:py-20 border-b border-[#C69B51]/25">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="text-xs uppercase tracking-[0.22em] text-[#C69B51] font-semibold">
            FAQ
          </p>
          <h1 className="font-display text-4xl lg:text-5xl font-semibold text-[#F4EBDD]">
            {lang === 'mr' ? 'नेहमी विचारले जाणारे प्रश्न' : 'Frequently Asked Questions'}
          </h1>
          <p className="text-base text-[#F4EBDD]/80 leading-relaxed max-w-2xl">
            {lang === 'mr'
              ? 'अकॅडमी, कबड्डी प्रशिक्षण वेळापत्रक, शिक्षण आणि निवड चाचण्यांबाबत अधिकृत माहिती.'
              : 'Verified answers regarding the academy, daily training schedule, education balance, and selection trial enquiries.'}
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-[#F4EBDD]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-wrap gap-2 p-1.5 bg-[#FAF5EC] border border-[#172B26]/12 rounded-lg w-fit">
            {(Object.keys(catLabels) as Array<'all' | FaqItem['category']>).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCat(cat)}
                className={`px-3.5 py-2 text-xs font-medium rounded-md cursor-pointer ${
                  activeCat === cat
                    ? 'bg-[#172B26] text-[#F4EBDD]'
                    : 'text-[#242824]/80 hover:text-[#172B26]'
                }`}
              >
                {catLabels[cat][lang]}
              </button>
            ))}
          </div>

          <div className="space-y-3">
            {filtered.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className="rounded-xl bg-[#FAF5EC] border border-[#172B26]/12 overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="font-display text-xl font-semibold text-[#172B26]">
                      {item.question[lang]}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#A8492D] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 pt-1 text-sm sm:text-base text-[#242824]/85 leading-relaxed border-t border-[#172B26]/10">
                      {item.answer[lang]}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="p-6 rounded-xl bg-[#172B26] text-[#F4EBDD] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <p className="text-sm text-[#F4EBDD]/85">
              {lang === 'mr'
                ? 'अधिक माहितीसाठी आमच्या संपर्क पानावर चौकशी नोंदवा.'
                : 'Have a specific question about selection trials? Submit an enquiry directly.'}
            </p>
            <button
              type="button"
              onClick={() => navigate('/contact#enquiry')}
              className="px-5 py-2.5 rounded-md bg-[#C69B51] text-[#172B26] text-xs font-semibold cursor-pointer whitespace-nowrap"
            >
              {lang === 'mr' ? 'संपर्क करा' : 'Contact Academy'}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

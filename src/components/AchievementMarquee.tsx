import React from 'react';
import { Award, Medal, Star, Trophy } from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';

export function AchievementMarquee() {
  const { lang, navigate } = useAcademy();

  const items =
    lang === 'mr'
      ? [
          {
            icon: Trophy,
            text: '१७ वर्षांखालील राष्ट्रीय कबड्डी स्पर्धेसाठी समृद्धी झगडे आणि आरती खांडेकर यांची महाराष्ट्र संघात निवड',
            route: '/blog/u17-national-kabaddi-maharashtra-squad-selection',
          },
          {
            icon: Award,
            text: 'पुणे जिल्हास्तरीय शालेय कबड्डी स्पर्धा २०२६ — महाराणा प्रताप क्रीडा संघ येथे अकॅडमीचा गौरव',
            route: '/blog/district-school-kabaddi-tournament-pune-recognition',
          },
          {
            icon: Star,
            text: 'क्रीडया शिक्षया च स्वस्थम् उज्ज्वल भविष्य — मोफत कबड्डी प्रशिक्षण व शिक्षण सहाय्य',
            route: '/programmes',
          },
          {
            icon: Medal,
            text: 'सकाळी ६:००–८:०० शारीरिक सराव व सायंकाळी ४:३०–७:०० तांत्रिक मॅट प्रशिक्षण',
            route: '/timings',
          },
        ]
      : [
          {
            icon: Trophy,
            text: 'Samruddhi Zhagade & Aarti Khandekar Selected for Maharashtra U-17 National Kabaddi Squad',
            route: '/blog/u17-national-kabaddi-maharashtra-squad-selection',
          },
          {
            icon: Award,
            text: 'Pune District School Kabaddi Tournament 2026 Honours — Maharana Pratap Krida Sangh',
            route: '/blog/district-school-kabaddi-tournament-pune-recognition',
          },
          {
            icon: Star,
            text: 'Free Kabaddi Training · Dedicated School & College Study Support · Confidence & Discipline',
            route: '/programmes',
          },
          {
            icon: Medal,
            text: 'Daily Ground Discipline: 6:00 AM – 8:00 AM Conditioning & 4:30 PM – 7:00 PM Mat Practice',
            route: '/timings',
          },
        ];

  const renderTrackItems = (prefix: string) =>
    items.map((item, index) => {
      const Icon = item.icon;
      return (
        <button
          key={`${prefix}-${index}`}
          type="button"
          onClick={() => navigate(item.route)}
          className="inline-flex items-center gap-3 px-6 py-3 text-xs sm:text-sm font-medium text-[#172B26] hover:text-[#A8492D] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:underline"
        >
          <Icon className="w-4 h-4 text-[#A8492D] shrink-0" aria-hidden="true" />
          <span>{item.text}</span>
          <span aria-hidden="true" className="text-[#C69B51] pl-3 font-semibold">
            ◆
          </span>
        </button>
      );
    });

  return (
    <section
      aria-label={lang === 'mr' ? 'विद्यार्थिनींचे यश आणि ठळक नोंदी' : 'Student Achievements Highlight Strip'}
      className="bg-[#FAF5EC] border-y border-[#C69B51]/45 overflow-hidden kj-marquee-wrapper"
    >
      <div className="flex items-stretch">
        <div className="hidden sm:flex items-center px-5 bg-[#A8492D] text-[#F4EBDD] text-xs font-semibold uppercase tracking-widest whitespace-nowrap shrink-0 z-10">
          {lang === 'mr' ? 'विद्यार्थिनींचे यश' : 'Student Achievements'}
        </div>
        <div className="flex-1 overflow-hidden">
          <div className="kj-marquee-track">
            <div className="flex items-center">{renderTrackItems('a')}</div>
            <div className="flex items-center" aria-hidden="true">
              {renderTrackItems('b')}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import React from 'react';
import { BookOpen, Flame, Sun } from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import type { ScheduleItem } from '../types/academy';
import { Tilt3DCard } from './Tilt3DCard';

function SlotIcon({ icon }: { icon: ScheduleItem['icon'] }) {
  if (icon === 'book') {
    return <BookOpen className="w-6 h-6 text-[#A8492D]" aria-hidden="true" />;
  }
  if (icon === 'flame') {
    return <Flame className="w-6 h-6 text-[#A8492D]" aria-hidden="true" />;
  }
  return <Sun className="w-6 h-6 text-[#C69B51]" aria-hidden="true" />;
}

export function ScheduleCards() {
  const { lang, siteData } = useAcademy();

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 perspective-1200">
      {siteData.schedules.map((slot, index) => (
        <Tilt3DCard
          key={slot.id}
          intensity={5}
          className="bg-[#FAF5EC] border border-[#172B26]/14 rounded-xl p-7 lg:p-8 flex flex-col justify-between"
        >
          <article className="h-full flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#C69B51]/30">
                <div className="w-12 h-12 rounded-lg bg-[#172B26] flex items-center justify-center shrink-0">
                  <SlotIcon icon={slot.icon} />
                </div>
                <span className="text-xs font-medium tracking-widest uppercase text-[#879A8C] tabular-nums">
                  0{index + 1}
                </span>
              </div>

              <p className="mt-6 font-display text-2xl lg:text-3xl font-semibold text-[#A8492D] tabular-nums tracking-tight">
                {slot.timeLabel[lang]}
              </p>

              <h3 className="mt-3 font-display text-xl lg:text-2xl font-semibold text-[#172B26] leading-snug">
                {slot.title[lang]}
              </h3>

              <p className="mt-3 text-sm lg:text-base text-[#242824]/85 leading-relaxed">
                {slot.description[lang]}
              </p>
            </div>
          </article>
        </Tilt3DCard>
      ))}
    </div>
  );
}

import React from 'react';
import { Camera } from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import { GENUINE_CREST_IMAGE } from '../data/seedData';
import { UI_COPY } from '../data/uiTranslations';
import { ResilientImage } from './ResilientImage';
import { Tilt3DCard } from './Tilt3DCard';

export function DirectorPortrait({ className = '' }: { className?: string }) {
  const { lang, siteData } = useAcademy();
  const t = UI_COPY[lang];
  const photoUrl = siteData.settings.directorPhotoUrl;

  if (photoUrl) {
    return (
      <Tilt3DCard intensity={4} className={`rounded-xl border border-[#C69B51]/55 bg-[#172B26] overflow-hidden ${className}`}>
        <div className="relative w-full h-full">
          <ResilientImage
            src={photoUrl}
            alt={siteData.settings.directorName[lang]}
            className="w-full h-full object-cover object-top"
            fallbackLabel={siteData.settings.directorName[lang]}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#172B26]/85 via-[#172B26]/30 to-transparent"
          />
          <div className="absolute inset-x-0 bottom-0 p-5 text-[#F4EBDD]">
            <p className="text-xs uppercase tracking-widest text-[#C69B51] font-medium">
              {t.directorPage.eyebrow}
            </p>
            <p className="font-display text-lg font-semibold text-[#F4EBDD]">
              {siteData.settings.directorName[lang]}
            </p>
          </div>
        </div>
      </Tilt3DCard>
    );
  }

  return (
    <div
      className={`rounded-xl border border-[#C69B51]/45 bg-[#172B26] text-[#F4EBDD] p-8 flex flex-col items-center justify-center text-center ${className}`}
    >
      <img
        src={GENUINE_CREST_IMAGE}
        alt={siteData.settings.trustName[lang]}
        className="w-24 h-24 rounded-full object-cover border-2 border-[#C69B51]/70 mb-5"
      />
      <p className="text-xs uppercase tracking-widest text-[#C69B51] font-medium mb-2">
        {t.directorPage.placeholderTitle}
      </p>
      <h3 className="font-display text-2xl font-semibold text-[#F4EBDD]">
        {siteData.settings.directorName[lang]}
      </h3>
      <div className="mt-4 pt-4 border-t border-[#C69B51]/25 flex items-start gap-2.5 text-left max-w-xs">
        <Camera className="w-4 h-4 text-[#C69B51] shrink-0 mt-0.5" aria-hidden="true" />
        <p className="text-xs text-[#F4EBDD]/75 leading-relaxed">
          {t.directorPage.placeholderCaption}
        </p>
      </div>
    </div>
  );
}

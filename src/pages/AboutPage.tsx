import React from 'react';
import { ArrowRight, Compass, Flame } from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import {
  GENUINE_COLLAGE_IMAGE,
  GENUINE_CREST_IMAGE,
  GENUINE_OFFICE_SQUAD_IMAGE,
} from '../data/seedData';
import { UI_COPY } from '../data/uiTranslations';
import { ResilientImage } from '../components/ResilientImage';
import { Tilt3DCard } from '../components/Tilt3DCard';

export function AboutPage() {
  const { lang, siteData, navigate } = useAcademy();
  const t = UI_COPY[lang];
  const s = siteData.settings;

  const sections =
    lang === 'mr'
      ? [
          {
            num: '०१',
            title: 'लता चॅरिटेबल ट्रस्ट, पुणे यांचे योगदान',
            body: 'लता चॅरिटेबल ट्रस्ट, पुणे संचलित ही अकॅडमी सामाजिक बांधिलकी आणि महिला सक्षमीकरणाच्या भावनेतून उभी राहिली आहे. मुलींना सुरक्षित, शिस्तबद्ध आणि प्रेरणादायी क्रीडा वातावरण उपलब्ध करून देणे हे ट्रस्टचे प्रमुख ध्येय आहे.',
          },
          {
            num: '०२',
            title: 'शैक्षणिक बांधिलकी आणि सावित्रीबाई फुले यांचा वारसा',
            body: 'महात्मा ज्योतिराव फुले आणि क्रांतिज्योती सावित्रीबाई फुले यांच्या शैक्षणिक विचारांपासून प्रेरणा घेऊन अकॅडमीमध्ये शिक्षणास प्रथम प्राधान्य दिले जाते. कोणतीही खेळाडू शिक्षणापासून वंचित राहू नये म्हणून सकाळ आणि संध्याकाळ सराव ठेवून दिवसाचा वेळ अभ्यास व शाळा-महाविद्यालयांसाठी राखीव ठेवला जातो.',
          },
          {
            num: '०३',
            title: 'क्रीडा विकास आणि छत्रपती शिवरायांची नेतृत्वदृष्टी',
            body: 'छत्रपती शिवाजी महाराजांच्या धैर्य, नियोजन आणि सामूहिक नेतृत्वाच्या आदर्शातून प्रेरित होऊन खेळाडूंना मॅटवरील तंत्र, शारीरिक तंदुरुस्ती आणि स्पर्धात्मक मानसिकता याचे पद्धतशीर प्रशिक्षण दिले जाते.',
          },
          {
            num: '०४',
            title: 'ग्रामीण व आर्थिकदृष्ट्या दुर्बल मुलींसाठी समान संधी',
            body: 'महाराष्ट्रातील ग्रामीण भागातून आणि आर्थिकदृष्ट्या दुर्बल कुटुंबांतून येणाऱ्या गुणी मुलींना कबड्डी आणि शिक्षणात पुढे जाण्यासाठी हक्काचे व्यासपीठ व मार्गदर्शन देणे हा अकॅडमीचा पाया आहे.',
          },
          {
            num: '०५',
            title: 'अकॅडमीची मूल्ये आणि भविष्यातील ध्येय',
            body: 'शिस्त, वेळेचे नियोजन, परस्पर आदर, प्रामाणिक मेहनत आणि शिक्षणाची ओढ या मूल्यांवर आधारित राहून राज्य व राष्ट्रीय स्तरावर आत्मविश्वासपूर्ण महिला खेळाडू घडवणे हे अकॅडमीचे पुढील ध्येय आहे.',
          },
        ]
      : [
          {
            num: '01',
            title: 'Role of Lata Charitable Trust, Pune',
            body: 'Operated by Lata Charitable Trust, Pune, the academy was established with a clear social commitment: giving young girls a dignified, disciplined, and supportive environment where athletic ambition and formal education thrive together.',
          },
          {
            num: '02',
            title: 'Educational Commitment & Savitribai Phule’s Legacy',
            body: 'Guided by the reformist educational ideals of Mahatma Jyotirao Phule and Krantijyoti Savitribai Phule, formal schooling is treated as essential. Practice is scheduled strictly before and after school hours so classroom continuity is never disrupted.',
          },
          {
            num: '03',
            title: 'Sports Development & Heritage of Courage',
            body: 'Drawing inspiration from the courage, discipline, and leadership legacy of Chhatrapati Shivaji Maharaj, athletes train systematically in mat skills, physical conditioning, tactical raids, and composed teamwork.',
          },
          {
            num: '04',
            title: 'Equal Opportunity for Rural & Underprivileged Girls',
            body: 'Dedicated to girls from rural and economically weaker communities across Maharashtra, the academy creates structured pathways to compete at district, state, and national levels without abandoning their education.',
          },
          {
            num: '05',
            title: 'Core Values & Future Aspirations',
            body: 'Built on discipline, integrity, mutual respect, perseverance, and academic pride, the academy aspires to nurture self-reliant young women who lead with confidence on the kabaddi mat and in society.',
          },
        ];

  return (
    <div>
      {/* Hero Banner */}
      <section className="bg-[#172B26] text-[#F4EBDD] py-16 lg:py-24 border-b border-[#C69B51]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8 space-y-5">
              <p className="text-xs uppercase tracking-[0.22em] text-[#C69B51] font-semibold">
                {s.trustName[lang]}
              </p>
              <h1 className="font-display text-4xl lg:text-5xl font-semibold text-[#F4EBDD] leading-tight">
                {lang === 'mr' ? 'अकॅडमीचा परिचय आणि कार्य' : 'About KrantiJyoti Savitri Women’s Kabaddi Academy'}
              </h1>
              <p className="text-base lg:text-lg text-[#F4EBDD]/85 leading-relaxed max-w-2xl">
                {s.introBody[lang]}
              </p>
            </div>
            <div className="lg:col-span-4 flex justify-start lg:justify-end perspective-1200">
              <Tilt3DCard intensity={6} className="bg-[#FAF5EC]/5 border border-[#C69B51]/45 rounded-xl p-6 text-center max-w-xs w-full">
                <img
                  src={GENUINE_CREST_IMAGE}
                  alt={s.academyName[lang]}
                  className="w-28 h-28 mx-auto rounded-full object-cover border border-[#C69B51]/60 mb-4"
                />
                <p className="text-xs text-[#C69B51] font-medium">{s.mottoSanskrit}</p>
              </Tilt3DCard>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Split */}
      <section className="py-16 lg:py-20 bg-[#F4EBDD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8 perspective-1200">
          <Tilt3DCard intensity={4} className="p-8 rounded-xl bg-[#FAF5EC] border border-[#C69B51]/35 space-y-3">
            <div className="flex items-center gap-2.5 text-[#A8492D]">
              <Flame className="w-5 h-5" />
              <span className="text-xs uppercase tracking-widest font-semibold">{t.sections.missionTitle}</span>
            </div>
            <p className="text-base text-[#242824]/90 leading-relaxed">{s.mission[lang]}</p>
          </Tilt3DCard>
          <Tilt3DCard intensity={4} className="p-8 rounded-xl bg-[#FAF5EC] border border-[#C69B51]/35 space-y-3">
            <div className="flex items-center gap-2.5 text-[#172B26]">
              <Compass className="w-5 h-5 text-[#C69B51]" />
              <span className="text-xs uppercase tracking-widest font-semibold">{t.sections.visionTitle}</span>
            </div>
            <p className="text-base text-[#242824]/90 leading-relaxed">{s.vision[lang]}</p>
          </Tilt3DCard>
        </div>
      </section>

      {/* Structured Editorial Sections with Authentic Academy Photos */}
      <section className="py-14 lg:py-20 bg-[#FAF5EC] border-y border-[#172B26]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-8">
              {sections.map((sec) => (
                <article
                  key={sec.num}
                  className="pb-8 border-b border-[#172B26]/12 last:border-b-0 last:pb-0 space-y-2.5"
                >
                  <p className="text-xs uppercase tracking-widest text-[#A8492D] font-semibold tabular-nums">
                    {sec.num}
                  </p>
                  <h2 className="font-display text-2xl lg:text-3xl font-semibold text-[#172B26]">
                    {sec.title}
                  </h2>
                  <p className="text-base text-[#242824]/85 leading-relaxed">{sec.body}</p>
                </article>
              ))}
            </div>

            <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28 perspective-1200">
              <Tilt3DCard intensity={4} className="rounded-xl overflow-hidden border border-[#C69B51]/40 aspect-[4/3]">
                <ResilientImage
                  src={GENUINE_OFFICE_SQUAD_IMAGE}
                  alt={lang === 'mr' ? 'अकॅडमी खेळाडू व संचालिका' : 'Academy Squad with Director Mrs. Vrushali Zhagade'}
                  className="w-full h-full object-cover"
                />
              </Tilt3DCard>
              <Tilt3DCard intensity={4} className="rounded-xl overflow-hidden border border-[#C69B51]/40 aspect-[4/3]">
                <ResilientImage
                  src={GENUINE_COLLAGE_IMAGE}
                  alt={lang === 'mr' ? 'मोफत प्रशिक्षण आणि शिक्षण पाठबळ' : 'Free Training, Education Support & Confidence'}
                  className="w-full h-full object-cover"
                />
              </Tilt3DCard>
              <div className="p-6 rounded-xl bg-[#172B26] text-[#F4EBDD] space-y-4">
                <h3 className="font-display text-xl font-semibold text-[#F4EBDD]">
                  {s.directorName[lang]}
                </h3>
                <p className="text-sm text-[#F4EBDD]/80 leading-relaxed">{s.directorHeadline[lang]}</p>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => navigate('/director')}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#C69B51] text-[#172B26] text-xs font-semibold cursor-pointer"
                  >
                    <span>{t.cta.readMoreDirector}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('/contact#enquiry')}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-[#C69B51]/50 text-[#F4EBDD] text-xs font-medium cursor-pointer"
                  >
                    <span>{t.cta.enquireTrials}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

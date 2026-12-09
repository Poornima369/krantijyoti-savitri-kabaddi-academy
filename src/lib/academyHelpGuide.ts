import type { AcademyDatabase, Language } from '../types/academy';

export interface SuggestedRoute {
  path: string;
  labelEn: string;
  labelMr: string;
}

export interface HelpGuideResult {
  reply: string;
  suggestedRoutes: SuggestedRoute[];
}

type SitePublicData = Omit<AcademyDatabase, 'enquiries'>;

const ROUTES: Record<string, SuggestedRoute> = {
  home: { path: '/', labelEn: 'Home', labelMr: 'मुख्यपृष्ठ' },
  about: { path: '/about', labelEn: 'About Academy', labelMr: 'अकॅडमीबद्दल' },
  director: { path: '/director', labelEn: "Director's Profile", labelMr: 'संचालिका परिचय' },
  programmes: { path: '/programmes', labelEn: 'Training & Education', labelMr: 'प्रशिक्षण व शिक्षण' },
  timings: { path: '/timings', labelEn: 'Daily Timings & Trials', labelMr: 'वेळापत्रक व निवड चाचण्या' },
  gallery: { path: '/gallery', labelEn: 'Photo Gallery', labelMr: 'छायाचित्रे' },
  blog: { path: '/blog', labelEn: 'Blog & News', labelMr: 'ब्लॉग व बातम्या' },
  faq: { path: '/faq', labelEn: 'FAQs', labelMr: 'नेहमीचे प्रश्न' },
  donate: { path: '/donate', labelEn: 'Donate & Support', labelMr: 'देणगी व सहकार्य' },
  contact: { path: '/contact#enquiry', labelEn: 'Selection Trial Enquiry', labelMr: 'निवड चाचणी नोंदणी' },
};

interface KnowledgeTopic {
  id: string;
  keywords: string[];
  routes: SuggestedRoute[];
  buildReply: (site: SitePublicData, lang: Language) => string;
}

function detectAnswerLanguage(query: string, fallbackLang: Language): Language {
  if (/[\u0900-\u097F]/.test(query)) return 'mr';
  if (/[a-zA-Z]/.test(query)) return 'en';
  return fallbackLang;
}

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 2);
}

function scoreKeywords(queryLower: string, queryTokens: string[], keywords: string[]): number {
  let score = 0;
  for (const kw of keywords) {
    const k = kw.toLowerCase();
    if (!k) continue;
    if (queryLower.includes(k)) {
      score += k.length >= 5 ? 6 : 4;
    } else if (queryTokens.some((t) => t === k || (t.length >= 4 && k.startsWith(t)))) {
      score += 3;
    }
  }
  return score;
}

export function answerAcademyQuestion(
  site: SitePublicData,
  rawQuery: string,
  activeLang: Language
): HelpGuideResult {
  const query = rawQuery.trim();
  const lang = detectAnswerLanguage(query, activeLang);
  const queryLower = query.toLowerCase();
  const queryTokens = tokenize(query);
  const s = site.settings;

  const isGreeting =
    /^(hi|hello|hey|namaste|namaskar|hii+|good morning|good evening|नमस्कार|हॅलो|मदत|help)\b/i.test(
      queryLower
    ) && queryTokens.length <= 3;

  if (isGreeting) {
    return {
      reply:
        lang === 'mr'
          ? `नमस्कार! ${s.academyName.mr} (${s.trustName.mr}) च्या मदत केंद्रात आपले स्वागत आहे.\n\nतुम्ही येथे निवड चाचण्या, मोफत प्रशिक्षण, दैनंदिन सराव वेळापत्रक, शालेय शिक्षण, संचालिका ${s.directorName.mr}, किंवा देणगी (UPI/बँक तपशील) याबद्दल प्रश्न विचारू शकता.`
          : `Namaste! Welcome to ${s.academyName.en} (${s.trustName.en}).\n\nYou can ask me about free girls kabaddi coaching, selection trials, daily training timings, school/college education support, Director ${s.directorName.en}, contact numbers, or donations.`,
      suggestedRoutes: [ROUTES.timings, ROUTES.contact, ROUTES.donate],
    };
  }

  const topics: KnowledgeTopic[] = [
    {
      id: 'trials',
      keywords: [
        'trial', 'trials', 'join', 'admission', 'apply', 'register', 'registration', 'select', 'selection',
        'enroll', 'age', 'eligibility', 'who can join', 'girl', 'girls', 'how to join',
        'निवड', 'चाचणी', 'चाचण्या', 'प्रवेश', 'सहभागी', 'नोंदणी', 'अर्ज', 'मुली', 'वय', 'पात्रता',
      ],
      routes: [ROUTES.contact, ROUTES.timings, ROUTES.faq],
      buildReply: (data, l) =>
        l === 'mr'
          ? `निवड चाचणी व प्रवेश: ${data.settings.openTrialsHeading.mr}\n${data.settings.openTrialsBody.mr}\n\nनोंदणीसाठी खालील 'निवड चाचणी नोंदणी' वर क्लिक करा किंवा संपर्क साधा: ${data.settings.phones.join(', ')}.`
          : `Selection Trials & Admissions: ${data.settings.openTrialsHeading.en}\n${data.settings.openTrialsBody.en}\n\nSubmit your enquiry via the Selection Trial Enquiry form or call ${data.settings.phones.join(', ')}.`,
    },
    {
      id: 'timings',
      keywords: [
        'time', 'timing', 'timings', 'schedule', 'hour', 'hours', 'morning', 'evening', 'daily', 'practice', 'ground', 'open',
        'वेळ', 'वेळा', 'वेळापत्रक', 'सराव', 'सकाळ', 'संध्याकाळ', 'दैनंदिन', 'मैदान', 'कधी',
      ],
      routes: [ROUTES.timings, ROUTES.programmes, ROUTES.contact],
      buildReply: (data, l) => {
        const lines = data.schedules.map((slot) =>
          l === 'mr'
            ? `• ${slot.title.mr} (${slot.timeLabel.mr}): ${slot.description.mr}`
            : `• ${slot.title.en} (${slot.timeLabel.en}): ${slot.description.en}`
        );
        return l === 'mr'
          ? `दैनंदिन प्रशिक्षण व शिक्षण वेळापत्रक:\n${lines.join('\n')}`
          : `Daily Training & Education Schedule:\n${lines.join('\n')}`;
      },
    },
    {
      id: 'fees',
      keywords: [
        'free', 'fee', 'fees', 'cost', 'charge', 'charges', 'money', 'paid', 'pay', 'charity', 'charitable', 'hostel', 'stay',
        'मोफत', 'फी', 'शुल्क', 'पैसे', 'खर्च', 'निवास', 'वसतिगृह', 'धर्मदाय',
      ],
      routes: [ROUTES.about, ROUTES.faq, ROUTES.contact],
      buildReply: (data, l) =>
        l === 'mr'
          ? `अकॅडमीतील सर्व कबड्डी प्रशिक्षण पूर्णपणे मोफत आहे (${data.settings.trustName.mr} अंतर्गत). मुलींना खेळासोबत शालेय आणि महाविद्यालयीन शिक्षण पूर्ण करण्याची पूर्ण मुभा आणि मार्गदर्शन दिले जाते.`
          : `Kabaddi coaching at ${data.settings.academyName.en} is 100% free of cost under ${data.settings.trustName.en}. Athletes receive structured morning & evening training alongside school and college education support.`,
    },
    {
      id: 'donation',
      keywords: [
        'donate', 'donation', 'support', 'upi', 'qr', 'bank', 'ifsc', 'account', 'maharashtra', 'help fund', 'sponsor', 'kit', 'nutrition',
        'देणगी', 'मदत', 'सहकार्य', 'बँक', 'खाते', 'यूपीआय', 'क्यूआर', 'किट', 'पोषण',
      ],
      routes: [ROUTES.donate, ROUTES.contact],
      buildReply: (data, l) => {
        const d = data.settings.donationDetails;
        return l === 'mr'
          ? `देणगी व सहकार्य (${data.settings.trustName.mr}):\n${data.settings.donationBody.mr}\n\n• खाते नाव: ${d.accountName}\n• बँक: ${d.bankName}\n• खाते क्र.: ${d.accountNumber}\n• IFSC: ${d.ifscCode}\n• UPI ID: ${d.upiId}\n• WhatsApp: +${d.whatsappNumber}`
          : `Donations & Support (${data.settings.trustName.en}):\n${data.settings.donationBody.en}\n\n• Account Name: ${d.accountName}\n• Bank: ${d.bankName}\n• Account No.: ${d.accountNumber}\n• IFSC: ${d.ifscCode}\n• UPI ID: ${d.upiId}\n• WhatsApp: +${d.whatsappNumber}`;
      },
    },
    {
      id: 'director',
      keywords: [
        'director', 'founder', 'coach', 'vrushali', 'zhagade', 'madam', 'maam', 'mam', 'mentor', 'leader',
        'संचालिका', 'संस्थापक', 'प्रशिक्षक', 'वृषाली', 'झगडे', 'मॅडम', 'ताई', 'मार्गदर्शक',
      ],
      routes: [ROUTES.director, ROUTES.about],
      buildReply: (data, l) =>
        l === 'mr'
          ? `संचालिका: ${data.settings.directorName.mr} (${data.settings.directorHeadline.mr})\n${data.settings.directorIntro.mr}\n\nविचारधारा: "${data.settings.directorPhilosophy.mr}"`
          : `Director: ${data.settings.directorName.en} (${data.settings.directorHeadline.en})\n${data.settings.directorIntro.en}\n\nPhilosophy: "${data.settings.directorPhilosophy.en}"`,
    },
    {
      id: 'contact',
      keywords: [
        'contact', 'phone', 'call', 'number', 'numbers', 'email', 'mail', 'address', 'location', 'where', 'map', 'manjri', 'pune', 'instagram', 'whatsapp',
        'संपर्क', 'फोन', 'क्रमांक', 'नंबर', 'ईमेल', 'पत्ता', 'कुठे', 'ठिकाण', 'मांजरी', 'पुणे', 'इन्स्टाग्राम', 'व्हॉट्सअॅप',
      ],
      routes: [ROUTES.contact, ROUTES.home],
      buildReply: (data, l) =>
        l === 'mr'
          ? `संपर्क व पत्ता:\n• पत्ता: ${data.settings.address.mr}\n• फोन: ${data.settings.phones.join(' / ')}\n• ईमेल: ${data.settings.enquiryEmail}\n• अधिकृत संकेतस्थळ: ${data.settings.officialWebsiteUrl}`
          : `Contact & Location:\n• Address: ${data.settings.address.en}\n• Phone: ${data.settings.phones.join(' / ')}\n• Email: ${data.settings.enquiryEmail}\n• Official Website: ${data.settings.officialWebsiteUrl}`,
    },
    {
      id: 'programmes',
      keywords: [
        'programme', 'programmes', 'program', 'programs', 'training', 'education', 'school', 'college', 'study', 'conditioning', 'fitness', 'mat', 'skill',
        'प्रशिक्षण', 'शिक्षण', 'शाळा', 'महाविद्यालय', 'अभ्यास', 'फिटनेस', 'मॅट', 'कौशल्य', 'उपक्रम',
      ],
      routes: [ROUTES.programmes, ROUTES.timings],
      buildReply: (data, l) => {
        const list = data.programmes
          .slice(0, 4)
          .map((p) => (l === 'mr' ? `• ${p.title.mr}: ${p.summary.mr}` : `• ${p.title.en}: ${p.summary.en}`));
        return l === 'mr'
          ? `अकॅडमीचे प्रमुख प्रशिक्षण व शिक्षण उपक्रम:\n${list.join('\n')}`
          : `Academy Training & Education Programmes:\n${list.join('\n')}`;
      },
    },
    {
      id: 'about',
      keywords: [
        'about', 'trust', 'lata', 'motto', 'sanskrit', 'mission', 'vision', 'achievement', 'achievements', 'national', 'state', 'history', 'gallery', 'photo', 'photos', 'blog', 'news',
        'बद्दल', 'माहिती', 'ट्रस्ट', 'लता', 'ध्येय', 'दृष्टी', 'यश', 'स्पर्धा', 'राज्य', 'राष्ट्रीय', 'फोटो', 'छायाचित्रे', 'ब्लॉग', 'बातम्या',
      ],
      routes: [ROUTES.about, ROUTES.gallery, ROUTES.blog],
      buildReply: (data, l) => {
        const highlights = data.settings.impactHighlights
          .slice(0, 3)
          .map((h) => (l === 'mr' ? `• ${h.value.mr} ${h.label.mr}: ${h.detail.mr}` : `• ${h.value.en} ${h.label.en}: ${h.detail.en}`))
          .join('\n');
        return l === 'mr'
          ? `${data.settings.academyName.mr} (${data.settings.trustName.mr})\nब्रीदवाक्य: ${data.settings.mottoSanskrit}\n\nध्येय: ${data.settings.mission.mr}\n\nमुख्य वैशिष्ट्ये:\n${highlights}`
          : `${data.settings.academyName.en} (${data.settings.trustName.en})\nMotto: ${data.settings.mottoSanskrit}\n\nMission: ${data.settings.mission.en}\n\nHighlights:\n${highlights}`;
      },
    },
  ];

  // Score predefined structured topics
  const scoredTopics = topics
    .map((topic) => ({
      topic,
      score: scoreKeywords(queryLower, queryTokens, topic.keywords),
    }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score);

  // Also search all live FAQs from CMS (in both EN and MR)
  const scoredFaqs = site.faqs
    .map((faq) => {
      const combined = `${faq.question.en} ${faq.answer.en} ${faq.question.mr} ${faq.answer.mr}`.toLowerCase();
      let score = 0;
      for (const tok of queryTokens) {
        if (tok.length >= 3 && combined.includes(tok)) {
          score += 2;
        }
      }
      if (queryLower.length >= 6 && combined.includes(queryLower)) {
        score += 8;
      }
      return { faq, score };
    })
    .filter((entry) => entry.score >= 4)
    .sort((a, b) => b.score - a.score);

  // Also check live published blogs
  const matchedBlog = site.blogs.find((post) => {
    if (post.status !== 'published') return false;
    const text = `${post.title.en} ${post.summary.en} ${post.title.mr} ${post.summary.mr}`.toLowerCase();
    return queryTokens.some((tok) => tok.length >= 4 && text.includes(tok));
  });

  if (scoredTopics.length > 0) {
    const topMatches = scoredTopics.slice(0, 2);
    const sections = topMatches.map((m) => m.topic.buildReply(site, lang));
    if (scoredFaqs.length > 0 && topMatches[0].score < 8) {
      const bestFaq = scoredFaqs[0].faq;
      sections.push(
        lang === 'mr'
          ? `संबंधित प्रश्न: ${bestFaq.question.mr}\n${bestFaq.answer.mr}`
          : `Related FAQ: ${bestFaq.question.en}\n${bestFaq.answer.en}`
      );
    }

    const routeMap = new Map<string, SuggestedRoute>();
    for (const m of topMatches) {
      for (const r of m.topic.routes) {
        if (!routeMap.has(r.path)) routeMap.set(r.path, r);
      }
    }

    return {
      reply: sections.join('\n\n'),
      suggestedRoutes: Array.from(routeMap.values()).slice(0, 3),
    };
  }

  if (scoredFaqs.length > 0) {
    const topFaq = scoredFaqs[0].faq;
    return {
      reply:
        lang === 'mr'
          ? `${topFaq.question.mr}\n${topFaq.answer.mr}`
          : `${topFaq.question.en}\n${topFaq.answer.en}`,
      suggestedRoutes: [ROUTES.faq, ROUTES.contact, ROUTES.timings],
    };
  }

  if (matchedBlog) {
    return {
      reply:
        lang === 'mr'
          ? `ताजी बातमी / ब्लॉग: ${matchedBlog.title.mr}\n${matchedBlog.summary.mr}`
          : `Latest Story / Blog: ${matchedBlog.title.en}\n${matchedBlog.summary.en}`,
      suggestedRoutes: [
        { path: `/blog/${matchedBlog.slug}`, labelEn: 'Read Article', labelMr: 'लेख वाचा' },
        ROUTES.blog,
      ],
    };
  }

  // Fallback when query doesn't match specific topic keywords: provide helpful directory + real contact
  return {
    reply:
      lang === 'mr'
        ? `${s.academyName.mr} बद्दल अधिक माहितीसाठी कृपया वरील विषय निवडा किंवा खालील क्रमांकावर थेट संपर्क साधा:\n• फोन: ${s.phones.join(' / ')}\n• ईमेल: ${s.enquiryEmail}\n• पत्ता: ${s.address.mr}`
        : `For specific details about ${s.academyName.en}, please pick one of the quick topics above or reach us directly:\n• Phone: ${s.phones.join(' / ')}\n• Email: ${s.enquiryEmail}\n• Address: ${s.address.en}`,
    suggestedRoutes: [ROUTES.contact, ROUTES.timings, ROUTES.donate],
  };
}

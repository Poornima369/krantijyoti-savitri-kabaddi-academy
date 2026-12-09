import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';
import type { AcademyDatabase, Language } from '../src/types/academy.ts';
import { cleanText } from './store.ts';

export interface AssistantMessage {
  role: 'user' | 'assistant';
  text: string;
}

export interface AssistantReply {
  reply: string;
  suggestedRoutes: Array<{ path: string; labelEn: string; labelMr: string }>;
}

const VALID_ROUTE_CATALOG: Array<{ path: string; labelEn: string; labelMr: string }> = [
  { path: '/', labelEn: 'Home', labelMr: 'मुख्यपृष्ठ' },
  { path: '/about', labelEn: 'About Academy', labelMr: 'अकॅडमीबद्दल' },
  { path: '/director', labelEn: "Director's Profile", labelMr: 'संचालिका परिचय' },
  { path: '/programmes', labelEn: 'Training & Education', labelMr: 'प्रशिक्षण व शिक्षण' },
  { path: '/timings', labelEn: 'Daily Timings & Trials', labelMr: 'वेळापत्रक व निवड चाचण्या' },
  { path: '/gallery', labelEn: 'Photo Gallery', labelMr: 'छायाचित्रे' },
  { path: '/blog', labelEn: 'Blog & News', labelMr: 'ब्लॉग व बातम्या' },
  { path: '/faq', labelEn: 'FAQs', labelMr: 'नेहमीचे प्रश्न' },
  { path: '/donate', labelEn: 'Donate & Support', labelMr: 'देणगी व सहकार्य' },
  { path: '/contact#enquiry', labelEn: 'Selection Trial Enquiry', labelMr: 'निवड चाचणी नोंदणी' },
];

function buildAcademyKnowledgeBase(db: AcademyDatabase): string {
  const s = db.settings;

  const scheduleLines = db.schedules
    .map(
      (slot) =>
        `- [EN] ${slot.title.en} (${slot.timeLabel.en}): ${slot.description.en}\n  [MR] ${slot.title.mr} (${slot.timeLabel.mr}): ${slot.description.mr}`
    )
    .join('\n');

  const programmeLines = db.programmes
    .map(
      (p) =>
        `- ${p.number}. [EN] ${p.title.en}: ${p.summary.en} — ${p.details.en}\n     [MR] ${p.title.mr}: ${p.summary.mr} — ${p.details.mr}`
    )
    .join('\n');

  const faqLines = db.faqs
    .map(
      (f) =>
        `- Q(EN): ${f.question.en}\n  A(EN): ${f.answer.en}\n  Q(MR): ${f.question.mr}\n  A(MR): ${f.answer.mr}`
    )
    .join('\n');

  const blogLines = db.blogs
    .filter((b) => b.status === 'published')
    .slice(0, 10)
    .map(
      (b) =>
        `- /blog/${b.slug} (${b.publishedAt}): [EN] ${b.title.en} — ${b.summary.en} | [MR] ${b.title.mr} — ${b.summary.mr}`
    )
    .join('\n');

  const impactLines = s.impactHighlights
    .map(
      (h) =>
        `- [EN] ${h.value.en} ${h.label.en}: ${h.detail.en} | [MR] ${h.value.mr} ${h.label.mr}: ${h.detail.mr}`
    )
    .join('\n');

  return `
OFFICIAL ACADEMY INFORMATION (ENGLISH & MARATHI):
- Academy Name: ${s.academyName.en} / ${s.academyName.mr}
- Operated By Trust: ${s.trustName.en} / ${s.trustName.mr}
- Motto: ${s.mottoSanskrit}
- Director: ${s.directorName.en} / ${s.directorName.mr}
- Director Role: ${s.directorHeadline.en} / ${s.directorHeadline.mr}
- Director Intro (EN): ${s.directorIntro.en}
- Director Intro (MR): ${s.directorIntro.mr}
- Director Philosophy (EN): ${s.directorPhilosophy.en}
- Director Philosophy (MR): ${s.directorPhilosophy.mr}
- Hero & Overview (EN): ${s.heroHeadline.en} — ${s.heroSubheadline.en} — ${s.introBody.en}
- Hero & Overview (MR): ${s.heroHeadline.mr} — ${s.heroSubheadline.mr} — ${s.introBody.mr}
- Mission (EN): ${s.mission.en}
- Mission (MR): ${s.mission.mr}
- Vision (EN): ${s.vision.en}
- Vision (MR): ${s.vision.mr}
- Open Selection Trials (EN): ${s.openTrialsHeading.en} — ${s.openTrialsBody.en}
- Open Selection Trials (MR): ${s.openTrialsHeading.mr} — ${s.openTrialsBody.mr}
- Address (EN): ${s.address.en}
- Address (MR): ${s.address.mr}
- Contact Numbers: ${s.phones.join(', ')}
- Official Enquiry Email: ${s.enquiryEmail}
- Instagram: ${s.instagramUrl}
- Official Website: ${s.officialWebsiteUrl}

DONATION & TRUST BANK DETAILS:
- Heading (EN): ${s.donationHeading.en} — ${s.donationBody.en}
- Heading (MR): ${s.donationHeading.mr} — ${s.donationBody.mr}
- Instructions (EN): ${s.donationInstructions.en}
- Instructions (MR): ${s.donationInstructions.mr}
- Account Name: ${s.donationDetails.accountName}
- Bank Name: ${s.donationDetails.bankName}
- Account Number: ${s.donationDetails.accountNumber}
- IFSC Code: ${s.donationDetails.ifscCode}
- UPI ID: ${s.donationDetails.upiId}
- Donation WhatsApp Contact: +${s.donationDetails.whatsappNumber}

IMPACT HIGHLIGHTS:
${impactLines}

DAILY TRAINING & EDUCATION SCHEDULE:
${scheduleLines}

PROGRAMMES (TRAINING, CONDITIONING & EDUCATION):
${programmeLines}

FREQUENTLY ASKED QUESTIONS:
${faqLines}

PUBLISHED BLOG ARTICLES & STORIES:
${blogLines}

AVAILABLE WEBSITE ROUTES YOU CAN RECOMMEND:
${VALID_ROUTE_CATALOG.map((r) => `${r.path} (${r.labelEn} / ${r.labelMr})`).join(', ')}
`.trim();
}

export async function askAcademyAssistant(
  db: AcademyDatabase,
  userMessage: string,
  history: AssistantMessage[],
  activeLang: Language
): Promise<AssistantReply> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    const err = new Error('GEMINI_API_KEY_MISSING');
    err.name = 'GeminiConfigError';
    throw err;
  }

  const ai = new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });

  const knowledgeBase = buildAcademyKnowledgeBase(db);
  const containsDevanagari = /[\u0900-\u097F]/.test(userMessage);
  const preferredLangHint = containsDevanagari
    ? 'Marathi (मराठी)'
    : activeLang === 'mr'
      ? 'Marathi (मराठी), unless the visitor clearly wrote their question in English'
      : 'English, unless the visitor clearly wrote their question in Marathi';

  const systemInstruction = `You are the official bilingual AI Help Assistant ("Need Help? / मदत हवी आहे?") for KrantiJyoti Savitri Women's Kabaddi Academy (क्रांतिज्योती सावित्री महिला कबड्डी अकॅडमी), operated by Lata Charitable Trust, Pune.

Rules:
1. Answer strictly using the verified Official Academy Information provided below. Do not invent facts, fees, dates, addresses, or phone numbers.
2. Language rule: Respond in ${preferredLangHint}. Always mirror the visitor's language naturally in clear, warm, respectful English or Marathi (मराठी).
3. Keep replies helpful, concise (2-5 short sentences or clean bullet points), respectful, and encouraging to parents, aspiring girls/athletes, and supporters.
4. Recommend up to 3 relevant website route paths from the Available Website Routes list (such as "/contact#enquiry", "/timings", "/donate", "/programmes", "/director", "/about", "/faq", "/gallery", "/blog") in "suggestedRoutes".
5. If asked about anything outside the academy or not covered in the official data, politely state what is known from the academy and invite the visitor to call +91 84214 58383 or email ${db.settings.enquiryEmail}.

${knowledgeBase}`;

  const sanitizedHistory = history
    .slice(-8)
    .map((m) => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: cleanText(m.text, 1000) }],
    }))
    .filter((m) => m.parts[0].text.length > 0);

  const contents = [
    ...sanitizedHistory,
    {
      role: 'user',
      parts: [{ text: cleanText(userMessage, 1200) }],
    },
  ];

  const responseSchema = {
    type: Type.OBJECT,
    properties: {
      reply: {
        type: Type.STRING,
        description: 'Helpful, accurate bilingual answer grounded strictly in the academy data.',
      },
      suggestedRoutes: {
        type: Type.ARRAY,
        items: { type: Type.STRING },
        description:
          'Up to 3 matching site paths like "/timings", "/contact#enquiry", "/donate", "/programmes", "/director", "/about", "/faq", "/gallery", "/blog".',
      },
    },
    required: ['reply', 'suggestedRoutes'],
  };

  const isTransientOverload = (err: unknown): boolean => {
    const msg = err instanceof Error ? err.message : String(err);
    const status = (err as { status?: number })?.status;
    return status === 503 || msg.includes('503') || msg.includes('UNAVAILABLE');
  };

  let response;
  const maxPrimaryAttempts = 3;
  for (let attempt = 1; attempt <= maxPrimaryAttempts; attempt++) {
    try {
      response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents,
        config: {
          systemInstruction,
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseMimeType: 'application/json',
          responseSchema,
        },
      });
      break;
    } catch (err) {
      if (isTransientOverload(err)) {
        if (attempt < maxPrimaryAttempts) {
          await new Promise((resolve) => setTimeout(resolve, 450 * attempt));
          continue;
        }
        // Final fallback to free-tier Flash Lite only when primary is temporarily overloaded
        response = await ai.models.generateContent({
          model: 'gemini-3.1-flash-lite',
          contents,
          config: {
            systemInstruction,
            responseMimeType: 'application/json',
            responseSchema,
          },
        });
        break;
      }
      throw err;
    }
  }

  if (!response) {
    throw new Error('Assistant did not return a response.');
  }

  const rawText = (response.text ?? '').trim();
  let parsedReply = '';
  let parsedRouteStrings: string[] = [];

  try {
    const parsed = JSON.parse(rawText) as { reply?: string; suggestedRoutes?: string[] };
    parsedReply = cleanText(parsed.reply, 3000);
    parsedRouteStrings = Array.isArray(parsed.suggestedRoutes)
      ? parsed.suggestedRoutes.map((r) => String(r).trim())
      : [];
  } catch {
    parsedReply = cleanText(rawText, 3000);
  }

  if (!parsedReply) {
    throw new Error('Empty response received from assistant model.');
  }

  const matchedRoutes = parsedRouteStrings
    .map((route) => VALID_ROUTE_CATALOG.find((item) => item.path === route))
    .filter((item): item is { path: string; labelEn: string; labelMr: string } => Boolean(item))
    .slice(0, 3);

  return {
    reply: parsedReply,
    suggestedRoutes: matchedRoutes,
  };
}

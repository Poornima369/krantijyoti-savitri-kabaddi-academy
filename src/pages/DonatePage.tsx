import React, { useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  HeartHandshake,
  Mail,
  MessageCircle,
  Phone,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import { GENUINE_CREST_IMAGE } from '../data/seedData';
import { UI_COPY } from '../data/uiTranslations';
import { ResilientImage } from '../components/ResilientImage';
import { Tilt3DCard } from '../components/Tilt3DCard';

const PRESET_AMOUNTS = [500, 1000, 2500, 5000];

export function DonatePage() {
  const { lang, siteData, navigate } = useAcademy();
  const t = UI_COPY[lang];
  const s = siteData.settings;
  const d = s.donationDetails;

  const [selectedAmount, setSelectedAmount] = useState<number>(1000);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const effectiveAmount = (() => {
    const customNum = Number(customAmount);
    if (customAmount.trim() !== '' && !Number.isNaN(customNum) && customNum > 0) {
      return Math.round(customNum);
    }
    return selectedAmount;
  })();

  const upiPayUrl = `upi://pay?pa=${encodeURIComponent(d.upiId)}&pn=${encodeURIComponent(
    d.accountName
  )}&am=${effectiveAmount}&cu=INR&tn=${encodeURIComponent(
    "Donation - KrantiJyoti Savitri Women's Kabaddi Academy"
  )}`;

  const whatsappUrl = `https://wa.me/${d.whatsappNumber}?text=${encodeURIComponent(
    lang === 'mr'
      ? `नमस्कार, मी क्रांतिज्योती सावित्री महिला कबड्डी अकॅडमी (लता चॅरिटेबल ट्रस्ट) साठी देणगी देऊ इच्छितो.`
      : `Hello, I would like to connect regarding a donation to Lata Charitable Trust for KrantiJyoti Savitri Women's Kabaddi Academy.`
  )}`;

  const copyValue = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(key);
      setTimeout(() => setCopiedField(null), 2200);
    } catch {
      // Clipboard blocked in restricted frame
    }
  };

  const pillars =
    lang === 'mr'
      ? [
          {
            title: 'मोफत कबड्डी प्रशिक्षण व किट',
            body: 'नियमित सराव मॅट, जर्सी-किट आणि क्रीडा साधनांसाठी आर्थिक सहकार्य.',
          },
          {
            title: 'खेळाडूंचे पोषण व तंदुरुस्ती',
            body: 'सकाळ व सायंकाळच्या कठोर सरावासाठी आवश्यक पोषण व आरोग्य सहाय्य.',
          },
          {
            title: 'शालेय व महाविद्यालयीन शिक्षण',
            body: 'ग्रामीण व गरजू कुटुंबांतील मुलींचे शिक्षण कधीही थांबू नये यासाठी आधार.',
          },
        ]
      : [
          {
            title: 'Free Kabaddi Training & Kits',
            body: 'Sustaining structured mat conditioning, jerseys, equipment, and competitive preparation.',
          },
          {
            title: 'Athlete Nutrition & Care',
            body: 'Supporting nutrition and physical recovery across morning and evening training sessions.',
          },
          {
            title: 'Education Continuity for Girls',
            body: 'Ensuring talented rural and underprivileged girls never pause their school or college studies.',
          },
        ];

  return (
    <div>
      {/* Institutional Heritage Banner */}
      <section className="bg-[#172B26] text-[#F4EBDD] py-14 lg:py-20 border-b border-[#C69B51]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <p className="text-xs uppercase tracking-[0.22em] text-[#C69B51] font-semibold">
              {lang === 'mr'
                ? `धर्मादाय उपक्रम · ${s.trustName.mr}`
                : `Charitable Initiative · ${s.trustName.en}`}
            </p>
            <h1 className="font-display text-4xl lg:text-5xl font-semibold text-[#F4EBDD]">
              {s.donationHeading[lang]}
            </h1>
            <p className="text-base lg:text-lg text-[#F4EBDD]/85 leading-relaxed max-w-2xl">
              {s.donationBody[lang]}
            </p>
          </div>
          <div className="lg:col-span-4 flex justify-start lg:justify-end">
            <img
              src={GENUINE_CREST_IMAGE}
              alt={s.trustName[lang]}
              className="w-32 h-32 lg:w-36 lg:h-36 rounded-full object-cover border-2 border-[#C69B51]/70"
            />
          </div>
        </div>
      </section>

      {/* Main Interactive Donation & Verified Bank/QR Section */}
      <section className="py-14 lg:py-20 bg-[#F4EBDD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Column: Preset Amounts + Instant UPI + WhatsApp + Email */}
            <div className="lg:col-span-6 space-y-7">
              <div className="p-7 sm:p-9 rounded-xl bg-[#FAF5EC] border border-[#C69B51]/45 space-y-6">
                <div className="space-y-2">
                  <p className="text-xs uppercase tracking-[0.2em] text-[#A8492D] font-semibold">
                    {t.sections.supportEyebrow}
                  </p>
                  <h2 className="font-display text-3xl font-semibold text-[#172B26]">
                    {lang === 'mr' ? 'देणगीची रक्कम निवडा' : 'Choose Your Contribution'}
                  </h2>
                  <p className="text-sm text-[#242824]/80 leading-relaxed">
                    {s.donationInstructions[lang]}
                  </p>
                </div>

                {/* Preset Amounts */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {PRESET_AMOUNTS.map((amt) => {
                    const active = customAmount.trim() === '' && selectedAmount === amt;
                    return (
                      <button
                        key={amt}
                        type="button"
                        onClick={() => {
                          setSelectedAmount(amt);
                          setCustomAmount('');
                        }}
                        className={`py-3 px-4 rounded-md text-base font-semibold tabular-nums border transition-all cursor-pointer ${
                          active
                            ? 'bg-[#C69B51] text-[#172B26] border-[#C69B51]'
                            : 'bg-[#F4EBDD] text-[#172B26] border-[#172B26]/20 hover:border-[#C69B51]'
                        }`}
                      >
                        ₹{amt.toLocaleString('en-IN')}
                      </button>
                    );
                  })}
                </div>

                {/* Custom Amount */}
                <div>
                  <label
                    htmlFor="custom-donation-amount"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#172B26]/80 mb-1.5"
                  >
                    {lang === 'mr' ? 'किंवा स्वतः रक्कम लिहा (₹)' : 'Or Enter Custom Amount (₹)'}
                  </label>
                  <input
                    id="custom-donation-amount"
                    type="number"
                    min={1}
                    step={1}
                    value={customAmount}
                    onChange={(e) => setCustomAmount(e.target.value)}
                    placeholder="e.g. 1500"
                    className="w-full px-4 py-2.5 rounded-md border border-[#172B26]/20 bg-[#F4EBDD]/70 text-sm text-[#172B26] tabular-nums focus:outline-none focus:border-[#A8492D]"
                  />
                </div>

                {/* Direct UPI App Launch CTA */}
                <div className="space-y-2.5 pt-1">
                  <a
                    href={upiPayUrl}
                    className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-md bg-[#C69B51] text-[#172B26] font-semibold text-sm hover:bg-[#d6ad63] transition-colors tabular-nums"
                  >
                    <Smartphone className="w-4 h-4" />
                    <span>
                      {lang === 'mr'
                        ? `UPI अ‍ॅपद्वारे ₹${effectiveAmount.toLocaleString('en-IN')} पाठवा`
                        : `Donate ₹${effectiveAmount.toLocaleString('en-IN')} via UPI App`}
                    </span>
                  </a>
                  <p className="text-xs text-[#242824]/70">
                    {lang === 'mr'
                      ? 'मोबाईलवर बटण दाबल्यास BHIM, GPay, PhonePe किंवा Paytm UPI अ‍ॅप उघडेल. संगणकावरून देणगीसाठी शेजारील QR कोड स्कॅन करा.'
                      : 'Tapping on mobile opens BHIM, Google Pay, PhonePe, or Paytm. On desktop, scan the Bank of Maharashtra QR code on the right.'}
                  </p>
                </div>

                <div className="heritage-rule" />

                {/* Direct WhatsApp & Email Actions */}
                <div className="flex flex-wrap gap-3">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[#172B26] text-[#F4EBDD] text-xs sm:text-sm font-semibold hover:bg-[#243d36] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[#C69B51]" />
                    <span>
                      {lang === 'mr'
                        ? 'देणगीबाबत व्हॉट्सअ‍ॅपवर बोला'
                        : 'Connect on WhatsApp About Donating'}
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 opacity-75" />
                  </a>

                  <a
                    href={`mailto:${s.enquiryEmail}?subject=${encodeURIComponent(
                      'Donation & Receipt Enquiry — Lata Charitable Trust'
                    )}`}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-md border border-[#172B26]/25 text-[#172B26] text-xs sm:text-sm font-medium hover:border-[#A8492D] hover:text-[#A8492D] transition-colors"
                  >
                    <Mail className="w-4 h-4 text-[#A8492D]" />
                    <span>{s.enquiryEmail}</span>
                  </a>
                </div>
              </div>

              {/* Direct Trust Office Phones */}
              <div className="p-6 rounded-xl bg-[#FAF5EC] border border-[#172B26]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-xs uppercase tracking-widest text-[#A8492D] font-semibold">
                    {lang === 'mr' ? 'थेट कार्यालय संपर्क' : 'Direct Trust Office Helpline'}
                  </p>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm font-medium text-[#172B26] tabular-nums">
                    {s.phones.map((phone) => (
                      <a
                        key={phone}
                        href={`tel:${phone.replace(/\s+/g, '')}`}
                        className="inline-flex items-center gap-1.5 hover:text-[#A8492D]"
                      >
                        <Phone className="w-3.5 h-3.5 text-[#A8492D]" />
                        <span>{phone}</span>
                      </a>
                    ))}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('/contact#enquiry')}
                  className="text-xs font-semibold text-[#172B26] underline hover:text-[#A8492D] shrink-0 cursor-pointer"
                >
                  {t.nav.contact}
                </button>
              </div>
            </div>

            {/* Right Column: 3D Official Bank Details + Bank of Maharashtra QR Card */}
            <div className="lg:col-span-6 perspective-1200">
              <Tilt3DCard
                intensity={5}
                className="p-7 sm:p-9 rounded-xl bg-[#FAF5EC] border border-[#C69B51]/55 space-y-6"
              >
                <div className="flex items-center justify-between gap-4 border-b border-[#172B26]/12 pb-4">
                  <div className="flex items-center gap-2.5">
                    <ShieldCheck className="w-6 h-6 text-[#A8492D]" />
                    <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#172B26]">
                      {lang === 'mr' ? 'देणगीचे तपशील' : 'Donation Details'}
                    </h2>
                  </div>
                  <span className="text-xs uppercase tracking-widest text-[#879A8C] font-semibold">
                    Verified Trust A/C
                  </span>
                </div>

                {/* Structured Bank & UPI Table with One-Click Copy */}
                <dl className="divide-y divide-[#172B26]/10 text-sm">
                  <div className="py-3 flex items-center justify-between gap-4">
                    <dt className="text-[#242824]/70 font-medium">
                      {lang === 'mr' ? 'नाव (Account Name)' : 'Account Name'}
                    </dt>
                    <dd className="font-semibold text-[#172B26] text-right">{d.accountName}</dd>
                  </div>

                  <div className="py-3 flex items-center justify-between gap-4">
                    <dt className="text-[#242824]/70 font-medium">
                      {lang === 'mr' ? 'UPI आयडी' : 'UPI ID'}
                    </dt>
                    <dd className="flex items-center gap-2 font-semibold text-[#172B26]">
                      <span className="font-mono text-xs sm:text-sm">{d.upiId}</span>
                      <button
                        type="button"
                        onClick={() => void copyValue('upi', d.upiId)}
                        aria-label="Copy UPI ID"
                        className="p-1.5 rounded border border-[#172B26]/15 hover:border-[#C69B51] text-[#172B26] cursor-pointer"
                      >
                        {copiedField === 'upi' ? (
                          <Check className="w-3.5 h-3.5 text-[#172B26]" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </dd>
                  </div>

                  <div className="py-3 flex items-center justify-between gap-4">
                    <dt className="text-[#242824]/70 font-medium">
                      {lang === 'mr' ? 'बँक' : 'Bank'}
                    </dt>
                    <dd className="font-semibold text-[#172B26] text-right">{d.bankName}</dd>
                  </div>

                  <div className="py-3 flex items-center justify-between gap-4">
                    <dt className="text-[#242824]/70 font-medium">
                      {lang === 'mr' ? 'खाते क्र.' : 'Account Number'}
                    </dt>
                    <dd className="flex items-center gap-2 font-semibold text-[#172B26] tabular-nums">
                      <span>{d.accountNumber}</span>
                      <button
                        type="button"
                        onClick={() => void copyValue('acc', d.accountNumber)}
                        aria-label="Copy Account Number"
                        className="p-1.5 rounded border border-[#172B26]/15 hover:border-[#C69B51] text-[#172B26] cursor-pointer"
                      >
                        {copiedField === 'acc' ? (
                          <Check className="w-3.5 h-3.5 text-[#172B26]" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </dd>
                  </div>

                  <div className="py-3 flex items-center justify-between gap-4">
                    <dt className="text-[#242824]/70 font-medium">
                      {lang === 'mr' ? 'IFSC कोड' : 'IFSC Code'}
                    </dt>
                    <dd className="flex items-center gap-2 font-semibold text-[#172B26] tabular-nums">
                      <span>{d.ifscCode}</span>
                      <button
                        type="button"
                        onClick={() => void copyValue('ifsc', d.ifscCode)}
                        aria-label="Copy IFSC Code"
                        className="p-1.5 rounded border border-[#172B26]/15 hover:border-[#C69B51] text-[#172B26] cursor-pointer"
                      >
                        {copiedField === 'ifsc' ? (
                          <Check className="w-3.5 h-3.5 text-[#172B26]" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </dd>
                  </div>
                </dl>

                {/* Official Bank of Maharashtra QR Code Display */}
                <div className="rounded-xl bg-white border border-[#172B26]/12 p-5 text-center space-y-3">
                  <div className="max-w-[270px] mx-auto overflow-hidden rounded-lg">
                    <ResilientImage
                      src={d.qrImageUrl || '/assets/lata-trust-bom-qr.jpg'}
                      alt={`${d.accountName} — ${d.bankName} Scan & Pay QR (${d.upiId})`}
                      loading="eager"
                      className="w-full h-auto object-contain"
                    />
                  </div>
                  <p className="text-xs text-[#242824]/75 font-medium">
                    {lang === 'mr'
                      ? 'लता चॅरिटेबल ट्रस्ट — कोणत्याही UPI अ‍ॅपद्वारे स्कॅन करा'
                      : 'UPI donations directly to Lata Charitable Trust'}
                  </p>
                </div>
              </Tilt3DCard>
            </div>
          </div>

          {/* Three Pillars of Support */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 perspective-1200">
            {pillars.map((p) => (
              <Tilt3DCard
                key={p.title}
                intensity={5}
                className="p-7 rounded-xl bg-[#FAF5EC] border border-[#172B26]/12 space-y-3"
              >
                <HeartHandshake className="w-6 h-6 text-[#A8492D]" />
                <h3 className="font-display text-2xl font-semibold text-[#172B26]">{p.title}</h3>
                <p className="text-sm text-[#242824]/80 leading-relaxed">{p.body}</p>
              </Tilt3DCard>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

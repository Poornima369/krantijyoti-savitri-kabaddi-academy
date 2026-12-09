import React, { useState } from 'react';
import { CheckCircle2, ExternalLink, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import { UI_COPY } from '../data/uiTranslations';

export function ContactPage() {
  const { lang, siteData, apiFetch } = useAcademy();
  const t = UI_COPY[lang];
  const s = siteData.settings;

  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [district, setDistrict] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [educationDetails, setEducationDetails] = useState('');
  const [preferredLanguage, setPreferredLanguage] = useState<'en' | 'mr'>(lang);
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState(''); // Honeypot spam protection
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<{
    id: string;
    createdAt: string;
    recipientEmail: string;
    emailDeliveryStatus?: 'sent' | 'not-configured' | 'failed';
    mailtoHref: string;
  } | null>(null);

  const mapsQueryUrl =
    'https://www.google.com/maps/search/?api=1&query=Plot+No.+50,+Vintage+Vista+Society,+Pune-Solapur+Highway,+Manjri+Budruk,+Pune+412307';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (name.trim().length < 2) {
      setErrorMsg(
        lang === 'mr' ? 'कृपया पूर्ण नाव प्रविष्ट करा.' : 'Please enter your full name.'
      );
      return;
    }
    const ageNum = Number(age);
    if (!age || Number.isNaN(ageNum) || ageNum < 6 || ageNum > 45) {
      setErrorMsg(
        lang === 'mr' ? 'कृपया ६ ते ४५ दरम्यान योग्य वय लिहा.' : 'Please enter a valid age (6–45).'
      );
      return;
    }
    if (contactNumber.replace(/\D/g, '').length < 10) {
      setErrorMsg(
        lang === 'mr'
          ? 'कृपया वैध १० अंकी संपर्क क्रमांक लिहा.'
          : 'Please enter a valid 10-digit contact number.'
      );
      return;
    }

    setSubmitting(true);
    try {
      const res = await apiFetch('/api/enquiries', {
        method: 'POST',
        body: JSON.stringify({
          name,
          age,
          district,
          contactNumber,
          educationDetails,
          preferredLanguage,
          message,
          website,
        }),
      });
      const json = (await res.json()) as {
        id?: string;
        createdAt?: string;
        recipientEmail?: string;
        emailDeliveryStatus?: 'sent' | 'not-configured' | 'failed';
        error?: string;
      };
      if (!res.ok || !json.id) {
        setErrorMsg(
          json.error ||
            (lang === 'mr'
              ? 'अर्ज पाठवताना अडचण आली. कृपया पुन्हा प्रयत्न करा.'
              : 'Unable to submit enquiry. Please verify your entries and try again.')
        );
        return;
      }
      const recipientEmail = json.recipientEmail || s.enquiryEmail || 'krantijyotisavitri11@gmail.com';
      const mailBody = [
        `Reference ID: ${json.id}`,
        `Name: ${name}`,
        `Age: ${age}`,
        `District: ${district}`,
        `Contact: ${contactNumber}`,
        `Education: ${educationDetails}`,
        `Preferred Language: ${preferredLanguage === 'mr' ? 'Marathi' : 'English'}`,
        '',
        message,
      ].join('\n');
      const mailtoHref = `mailto:${recipientEmail}?subject=${encodeURIComponent(
        `Selection Trial Enquiry — ${name} (${district})`
      )}&body=${encodeURIComponent(mailBody)}`;

      setReceipt({
        id: json.id,
        createdAt: json.createdAt || new Date().toISOString(),
        recipientEmail,
        emailDeliveryStatus: json.emailDeliveryStatus,
        mailtoHref,
      });
      setName('');
      setAge('');
      setDistrict('');
      setContactNumber('');
      setEducationDetails('');
      setMessage('');
    } catch {
      setErrorMsg(
        lang === 'mr'
          ? 'सर्व्हरशी संपर्क होऊ शकला नाही. कृपया वरील दूरध्वनी क्रमांकांवर संपर्क साधा.'
          : 'Network error while submitting enquiry. Please check your connection or call us directly.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      {/* Header */}
      <section className="bg-[#172B26] text-[#F4EBDD] py-16 lg:py-20 border-b border-[#C69B51]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="text-xs uppercase tracking-[0.22em] text-[#C69B51] font-semibold">
            {t.sections.contactEyebrow}
          </p>
          <h1 className="font-display text-4xl lg:text-5xl font-semibold text-[#F4EBDD]">
            {t.contactPage.heading}
          </h1>
          <p className="text-base text-[#F4EBDD]/85 max-w-2xl leading-relaxed">
            {t.contactPage.subheading}
          </p>
        </div>
      </section>

      <section className="py-14 lg:py-20 bg-[#F4EBDD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Official Contact Details & Location Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-7 rounded-xl bg-[#FAF5EC] border border-[#172B26]/12 space-y-4">
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#A8492D] font-semibold">
                <MapPin className="w-4 h-4" />
                <span>{t.contactPage.addressLabel}</span>
              </div>
              <p className="font-medium text-[#172B26]">{s.trustName[lang]}</p>
              <p className="text-sm text-[#242824]/85 leading-relaxed">{s.address[lang]}</p>
            </div>

            <div className="p-7 rounded-xl bg-[#FAF5EC] border border-[#172B26]/12 space-y-4">
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#A8492D] font-semibold">
                <Phone className="w-4 h-4" />
                <span>{t.contactPage.phonesLabel}</span>
              </div>
              <div className="space-y-2 text-base font-medium text-[#172B26] tabular-nums">
                {s.phones.map((phone) => (
                  <a
                    key={phone}
                    href={`tel:${phone.replace(/\s+/g, '')}`}
                    className="block hover:text-[#A8492D]"
                  >
                    {phone}
                  </a>
                ))}
              </div>
              <div className="pt-3 border-t border-[#172B26]/10 space-y-2.5">
                <p className="text-xs uppercase tracking-widest text-[#879A8C] font-semibold">
                  {t.contactPage.emailLabel}
                </p>
                <a
                  href={`mailto:${s.enquiryEmail}`}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#172B26] hover:text-[#A8492D] break-all"
                >
                  <Mail className="w-4 h-4 text-[#A8492D] shrink-0" />
                  <span>{s.enquiryEmail}</span>
                </a>
                <p className="text-xs uppercase tracking-widest text-[#879A8C] font-semibold pt-2">
                  {t.contactPage.socialLabel}
                </p>
                <a
                  href={s.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-[#A8492D] hover:underline"
                >
                  <Instagram className="w-4 h-4" />
                  <span>Instagram: @krantijyotisavitri_kabaddi</span>
                </a>
              </div>
            </div>

            {/* Google Maps Location Section */}
            <div className="p-7 rounded-xl bg-[#172B26] text-[#F4EBDD] border border-[#C69B51]/40 space-y-4">
              <div className="space-y-1.5">
                <p className="text-xs uppercase tracking-widest text-[#C69B51] font-semibold">
                  Google Maps
                </p>
                <h2 className="font-display text-2xl font-semibold text-[#F4EBDD]">
                  {t.contactPage.mapTitle}
                </h2>
                <p className="text-xs text-[#F4EBDD]/75 leading-relaxed">
                  {t.contactPage.mapSubtitle}
                </p>
              </div>
              <div className="rounded-lg overflow-hidden border border-[#C69B51]/30 bg-[#172B26] h-52">
                <iframe
                  title={t.contactPage.mapTitle}
                  src="https://maps.google.com/maps?q=Manjri+Budruk,+Pune-Solapur+Highway,+Pune+412307&output=embed"
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <a
                href={mapsQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#C69B51] text-[#172B26] text-xs font-semibold hover:bg-[#d6ad63] transition-colors"
              >
                <span>{t.cta.openMaps}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Selection Trials & General Enquiry Form */}
          <div id="enquiry" className="lg:col-span-7 scroll-mt-24">
            <div className="p-7 sm:p-10 rounded-xl bg-[#FAF5EC] border border-[#C69B51]/40 space-y-6">
              <div className="space-y-2">
                <p className="text-xs uppercase tracking-widest text-[#A8492D] font-semibold">
                  {t.sections.trialsEyebrow}
                </p>
                <h2 className="font-display text-3xl font-semibold text-[#172B26]">
                  {t.contactPage.formTitle}
                </h2>
                <p className="text-sm text-[#242824]/80 leading-relaxed">
                  {t.contactPage.formSubtitle}
                </p>
              </div>

              {receipt ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="p-7 rounded-xl bg-[#172B26] text-[#F4EBDD] border border-[#C69B51]/50 space-y-4"
                >
                  <div className="flex items-center gap-3 text-[#C69B51]">
                    <CheckCircle2 className="w-7 h-7 shrink-0" />
                    <h3 className="font-display text-2xl font-semibold text-[#F4EBDD]">
                      {t.contactPage.successTitle}
                    </h3>
                  </div>
                  <p className="text-sm text-[#F4EBDD]/85 leading-relaxed">
                    {t.contactPage.successBody}
                  </p>
                  <p className="text-xs text-[#C69B51] tabular-nums">
                    Reference ID: {receipt.id} · {receipt.recipientEmail} ·{' '}
                    {new Date(receipt.createdAt).toLocaleString()}
                  </p>
                  <div className="flex flex-wrap gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => setReceipt(null)}
                      className="px-4 py-2.5 rounded-md bg-[#C69B51] text-[#172B26] text-xs font-semibold cursor-pointer"
                    >
                      {t.contactPage.submitAnother}
                    </button>
                    {receipt.emailDeliveryStatus !== 'sent' && (
                      <a
                        href={receipt.mailtoHref}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-[#C69B51]/60 text-[#F4EBDD] text-xs font-medium hover:bg-[#C69B51]/15"
                      >
                        <Mail className="w-3.5 h-3.5 text-[#C69B51]" />
                        <span>
                          {lang === 'mr'
                            ? `ईमेलद्वारे प्रत पाठवा (${receipt.recipientEmail})`
                            : `Send Copy via Email (${receipt.recipientEmail})`}
                        </span>
                      </a>
                    )}
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  {/* Honeypot field hidden from human users */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="website">Website</label>
                    <input
                      id="website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                    />
                  </div>

                  {errorMsg && (
                    <div
                      role="alert"
                      className="p-3.5 rounded-md bg-[#A8492D]/10 border border-[#A8492D]/40 text-sm text-[#A8492D] font-medium"
                    >
                      {errorMsg}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="sm:col-span-2">
                      <label htmlFor="enq-name" className="block text-sm font-medium text-[#172B26] mb-1.5">
                        {t.contactPage.fields.name} *
                      </label>
                      <input
                        id="enq-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={t.contactPage.placeholders.name}
                        className="w-full px-3.5 py-2.5 rounded-md border border-[#172B26]/20 bg-[#F4EBDD]/60 text-sm text-[#242824] focus:outline-none focus:border-[#A8492D]"
                      />
                    </div>

                    <div>
                      <label htmlFor="enq-age" className="block text-sm font-medium text-[#172B26] mb-1.5">
                        {t.contactPage.fields.age} *
                      </label>
                      <input
                        id="enq-age"
                        type="number"
                        min={6}
                        max={45}
                        required
                        value={age}
                        onChange={(e) => setAge(e.target.value)}
                        placeholder={t.contactPage.placeholders.age}
                        className="w-full px-3.5 py-2.5 rounded-md border border-[#172B26]/20 bg-[#F4EBDD]/60 text-sm text-[#242824] tabular-nums focus:outline-none focus:border-[#A8492D]"
                      />
                    </div>

                    <div>
                      <label htmlFor="enq-district" className="block text-sm font-medium text-[#172B26] mb-1.5">
                        {t.contactPage.fields.district} *
                      </label>
                      <input
                        id="enq-district"
                        type="text"
                        required
                        value={district}
                        onChange={(e) => setDistrict(e.target.value)}
                        placeholder={t.contactPage.placeholders.district}
                        className="w-full px-3.5 py-2.5 rounded-md border border-[#172B26]/20 bg-[#F4EBDD]/60 text-sm text-[#242824] focus:outline-none focus:border-[#A8492D]"
                      />
                    </div>

                    <div>
                      <label htmlFor="enq-phone" className="block text-sm font-medium text-[#172B26] mb-1.5">
                        {t.contactPage.fields.contactNumber} *
                      </label>
                      <input
                        id="enq-phone"
                        type="tel"
                        required
                        value={contactNumber}
                        onChange={(e) => setContactNumber(e.target.value)}
                        placeholder={t.contactPage.placeholders.contactNumber}
                        className="w-full px-3.5 py-2.5 rounded-md border border-[#172B26]/20 bg-[#F4EBDD]/60 text-sm text-[#242824] tabular-nums focus:outline-none focus:border-[#A8492D]"
                      />
                    </div>

                    <div>
                      <label htmlFor="enq-lang" className="block text-sm font-medium text-[#172B26] mb-1.5">
                        {t.contactPage.fields.preferredLanguage}
                      </label>
                      <select
                        id="enq-lang"
                        value={preferredLanguage}
                        onChange={(e) => setPreferredLanguage(e.target.value === 'mr' ? 'mr' : 'en')}
                        className="w-full px-3.5 py-2.5 rounded-md border border-[#172B26]/20 bg-[#F4EBDD]/60 text-sm text-[#242824] focus:outline-none focus:border-[#A8492D]"
                      >
                        <option value="mr">मराठी (Marathi)</option>
                        <option value="en">English</option>
                      </select>
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="enq-edu" className="block text-sm font-medium text-[#172B26] mb-1.5">
                        {t.contactPage.fields.educationDetails} *
                      </label>
                      <input
                        id="enq-edu"
                        type="text"
                        required
                        value={educationDetails}
                        onChange={(e) => setEducationDetails(e.target.value)}
                        placeholder={t.contactPage.placeholders.educationDetails}
                        className="w-full px-3.5 py-2.5 rounded-md border border-[#172B26]/20 bg-[#F4EBDD]/60 text-sm text-[#242824] focus:outline-none focus:border-[#A8492D]"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="enq-msg" className="block text-sm font-medium text-[#172B26] mb-1.5">
                        {t.contactPage.fields.message} *
                      </label>
                      <textarea
                        id="enq-msg"
                        rows={4}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder={t.contactPage.placeholders.message}
                        className="w-full px-3.5 py-2.5 rounded-md border border-[#172B26]/20 bg-[#F4EBDD]/60 text-sm text-[#242824] focus:outline-none focus:border-[#A8492D]"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full sm:w-auto px-7 py-3.5 rounded-md bg-[#172B26] text-[#F4EBDD] text-sm font-semibold hover:bg-[#243d36] disabled:opacity-60 transition-colors cursor-pointer"
                  >
                    {submitting ? t.cta.submitting : t.cta.submitEnquiry}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

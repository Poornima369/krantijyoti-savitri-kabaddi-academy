import React from 'react';
import { CheckCircle2, Download, FileCode2, Layers, ShieldAlert } from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';

export function WordPressGuidePage() {
  const { lang, navigate } = useAcademy();

  const sitemap = [
    { path: '/ & /mr', title: 'Home (14-Section Editorial Overview)' },
    { path: '/about & /mr/about', title: 'About the Academy & Lata Charitable Trust' },
    { path: '/director & /mr/director', title: "Director's Profile — Mrs. Vrushali Santosh Zhagade" },
    { path: '/programmes & /mr/programmes', title: 'Training, Conditioning & Education Programmes' },
    { path: '/timings & /mr/timings', title: 'Daily Ground Routine & Open Selection Trials' },
    { path: '/gallery & /mr/gallery', title: 'Bilingual Photo Gallery & Lightbox' },
    { path: '/blog & /mr/blog', title: 'Bilingual Editorial News & Articles' },
    { path: '/contact & /mr/contact', title: 'Contact Details, Maps & Trials Enquiry Form' },
    { path: '/donate & /mr/donate', title: 'Dignified Donation & Support Guidance' },
    { path: '/faq & /mr/faq', title: 'Editable Bilingual FAQ' },
    { path: '/academy-dashboard/', title: 'Role-Based CMS Dashboard (Admin & Editor)' },
  ];

  return (
    <div>
      <section className="bg-[#172B26] text-[#F4EBDD] py-16 lg:py-20 border-b border-[#C69B51]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-xs uppercase tracking-[0.22em] text-[#C69B51] font-semibold">
            {lang === 'mr' ? 'वर्डप्रेस व एलिमेंटॉर एकत्रीकरण' : 'WordPress & Elementor Deliverables'}
          </p>
          <h1 className="font-display text-4xl lg:text-5xl font-semibold text-[#F4EBDD]">
            {lang === 'mr'
              ? 'स्थापत्य, वर्डप्रेस थीम आणि प्लगइन पॅकेज'
              : 'System Architecture & Installable WordPress Packages'}
          </h1>
          <p className="text-base text-[#F4EBDD]/85 max-w-3xl leading-relaxed">
            Separated installable WordPress Theme ZIP and Academy Manager Plugin ZIP—built to preserve existing posts and plugins while supporting Elementor containers, Polylang English/Marathi pages, and strict server-side Editor permissions at /academy-dashboard/.
          </p>
          <div className="pt-2 flex flex-wrap gap-4">
            <a
              href="/api/wordpress/download/theme"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[#C69B51] text-[#172B26] text-xs sm:text-sm font-semibold hover:bg-[#d6ad63]"
            >
              <Download className="w-4 h-4" />
              <span>Download WordPress Theme ZIP (krantijyoti-savitri-academy.zip)</span>
            </a>
            <a
              href="/api/wordpress/download/plugin"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-md border border-[#C69B51]/70 text-[#F4EBDD] text-xs sm:text-sm font-semibold hover:bg-[#C69B51]/15"
            >
              <Download className="w-4 h-4 text-[#C69B51]" />
              <span>Download Academy Manager Plugin ZIP (krantijyoti-academy-manager.zip)</span>
            </a>
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-20 bg-[#F4EBDD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Sitemap & Design System */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="p-7 rounded-xl bg-[#FAF5EC] border border-[#172B26]/12 space-y-4">
              <div className="flex items-center gap-2 text-[#A8492D]">
                <Layers className="w-5 h-5" />
                <h2 className="font-display text-2xl font-semibold text-[#172B26]">
                  Bilingual Sitemap (EN & मराठी)
                </h2>
              </div>
              <ul className="divide-y divide-[#172B26]/10 text-sm">
                {sitemap.map((item) => (
                  <li key={item.path} className="py-2.5 flex items-center justify-between gap-4">
                    <span className="font-mono text-xs text-[#A8492D]">{item.path}</span>
                    <span className="text-[#242824]/85 text-right">{item.title}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-7 rounded-xl bg-[#FAF5EC] border border-[#172B26]/12 space-y-5">
              <div className="flex items-center gap-2 text-[#172B26]">
                <FileCode2 className="w-5 h-5 text-[#C69B51]" />
                <h2 className="font-display text-2xl font-semibold">
                  Heritage Design System Tokens
                </h2>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                {[
                  { name: 'Heritage Green', hex: '#172B26', dark: true },
                  { name: 'Terracotta', hex: '#A8492D', dark: true },
                  { name: 'Antique Gold', hex: '#C69B51', dark: false },
                  { name: 'Warm Ivory', hex: '#F4EBDD', dark: false },
                  { name: 'Charcoal', hex: '#242824', dark: true },
                  { name: 'Muted Sage', hex: '#879A8C', dark: false },
                ].map((c) => (
                  <div
                    key={c.hex}
                    className="p-3 rounded-lg border border-[#172B26]/15"
                    style={{ backgroundColor: c.hex, color: c.dark ? '#F4EBDD' : '#172B26' }}
                  >
                    <p className="font-semibold">{c.name}</p>
                    <p className="font-mono opacity-85">{c.hex}</p>
                  </div>
                ))}
              </div>
              <div className="text-xs text-[#242824]/80 space-y-1.5 pt-2 border-t border-[#172B26]/10">
                <p>
                  <strong>English Typography:</strong> Cormorant Garamond (Headings) · Plus Jakarta Sans (Body)
                </p>
                <p>
                  <strong>Marathi Typography:</strong> Noto Serif Devanagari (Headings) · Noto Sans Devanagari (Body, 1.78 line-height)
                </p>
              </div>
            </div>
          </div>

          {/* Elementor Compatibility & Limitations */}
          <div className="p-7 rounded-xl bg-[#FAF5EC] border border-[#C69B51]/40 space-y-4">
            <div className="flex items-center gap-2 text-[#A8492D]">
              <ShieldAlert className="w-5 h-5" />
              <h2 className="font-display text-2xl font-semibold text-[#172B26]">
                Elementor, Polylang & Role-Based Security Notes
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-[#242824]/85 leading-relaxed">
              <div className="space-y-2">
                <h3 className="font-semibold text-[#172B26]">Elementor Compatibility & Limitations</h3>
                <p>
                  The theme registers standard Elementor Header, Footer, and Single/Archive theme locations along with global palette and typography presets. Every major page template uses clean container sections so Elementor can edit visual blocks independently.
                </p>
                <p>
                  <strong>Known Limitation & Solution:</strong> Elementor Free cannot natively restrict an Editor to ONLY Blogs + Gallery while blocking Page Builder access, nor does it provide a dedicated `/academy-dashboard/` front-end editorial workspace. The separated <strong>Academy Manager Plugin</strong> implements the custom <code>academy_editor</code> role with server-side capability checks (<code>admin_init</code>, <code>map_meta_cap</code>), rewrite endpoint <code>/academy-dashboard/</code>, and shortcodes <code>[kj_timings_grid]</code>, <code>[kj_gallery_grid]</code>, and <code>[kj_enquiry_form]</code> so dynamic schedules, gallery uploads, and secure trial forms stay intact inside Elementor layouts.
                </p>
              </div>
              <div className="space-y-2">
                <h3 className="font-semibold text-[#172B26]">Installation & Safe Rollback</h3>
                <ol className="list-decimal list-inside space-y-1.5">
                  <li>Back up WordPress database and <code>wp-content/</code> before installation.</li>
                  <li>Upload <code>krantijyoti-savitri-academy.zip</code> via Appearance → Themes → Add New (do not delete existing themes).</li>
                  <li>Upload <code>krantijyoti-academy-manager.zip</code> via Plugins → Add New and activate; flush Permalinks (Settings → Permalinks → Save).</li>
                  <li>Install/keep Polylang active with English (<code>en</code>) and Marathi (<code>mr</code>) languages linked.</li>
                  <li><strong>Rollback:</strong> Simply switch back to your previous theme in Appearance → Themes and deactivate Academy Manager; existing posts and media remain untouched.</li>
                </ol>
              </div>
            </div>
          </div>

          {/* Live System Navigation */}
          <div className="p-6 rounded-xl bg-[#172B26] text-[#F4EBDD] flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 text-sm">
              <CheckCircle2 className="w-5 h-5 text-[#C69B51]" />
              <span>
                Test the live Role-Based CMS directly at <code>/academy-dashboard/</code>.
              </span>
            </div>
            <button
              type="button"
              onClick={() => navigate('/academy-dashboard')}
              className="px-5 py-2.5 rounded-md bg-[#C69B51] text-[#172B26] text-xs font-semibold cursor-pointer"
            >
              Open /academy-dashboard/
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

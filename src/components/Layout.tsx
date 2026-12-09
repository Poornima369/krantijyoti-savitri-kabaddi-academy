import React, { useState } from 'react';
import { Globe, Instagram, Lock, Menu, Phone, X } from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import { GENUINE_CREST_IMAGE } from '../data/seedData';
import { UI_COPY } from '../data/uiTranslations';
import { NeedHelpAssistant } from './NeedHelpAssistant';

export function Layout({ children }: { children: React.ReactNode }) {
  const { lang, routePath, siteData, navigate, switchLanguage, authUser } = useAcademy();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = UI_COPY[lang];
  const vis = siteData.settings.menuVisibility;

  const primaryNav = [
    { show: vis.about, route: '/about', label: t.nav.about },
    { show: vis.programmes, route: '/programmes', label: t.nav.programmes },
    { show: vis.timings, route: '/timings', label: t.nav.timings },
    { show: vis.gallery, route: '/gallery', label: t.nav.gallery },
    { show: vis.blog, route: '/blog', label: t.nav.blog },
  ].filter((item) => item.show);

  const fullNav = [
    { show: true, route: '/', label: t.nav.home },
    { show: vis.about, route: '/about', label: t.nav.about },
    { show: vis.director, route: '/director', label: t.nav.director },
    { show: vis.programmes, route: '/programmes', label: t.nav.programmes },
    { show: vis.timings, route: '/timings', label: t.nav.timings },
    { show: vis.gallery, route: '/gallery', label: t.nav.gallery },
    { show: vis.blog, route: '/blog', label: t.nav.blog },
    { show: vis.donate, route: '/donate', label: t.nav.donate },
    { show: vis.faq, route: '/faq', label: t.nav.faq },
    { show: vis.contact, route: '/contact', label: t.nav.contact },
  ].filter((item) => item.show);

  const handleNav = (route: string) => {
    setMobileMenuOpen(false);
    navigate(route);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4EBDD] text-[#242824]">
      {/* Sticky Single-Row Top Header adhering to 3-Zone Top Bar Contract & <= 15% mobile height */}
      <header className="sticky top-0 z-40 bg-[#172B26]/95 backdrop-blur-md border-b border-[#C69B51]/25 text-[#F4EBDD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-20 flex items-center justify-between gap-4 lg:gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleNav('/')}
            className="flex items-center gap-3 text-left whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C69B51] rounded-md py-1"
          >
            <img
              src={GENUINE_CREST_IMAGE}
              alt={siteData.settings.academyName[lang]}
              className="w-9 h-9 md:w-11 md:h-11 rounded-full object-cover border border-[#C69B51]/60 shrink-0"
            />
            <span className="font-display text-lg md:text-xl font-semibold tracking-tight text-[#F4EBDD] whitespace-nowrap">
              {t.brandShort}
            </span>
          </button>

          {/* Zone 2: 5 concise single-line text nav links */}
          <nav
            aria-label={lang === 'mr' ? 'मुख्य नेव्हिगेशन' : 'Primary navigation'}
            className="hidden lg:flex items-center gap-7 text-sm font-medium"
          >
            {primaryNav.map((item) => {
              const active =
                routePath === item.route ||
                (item.route !== '/' && routePath.startsWith(`${item.route}/`));
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleNav(item.route)}
                  className={`relative py-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C69B51] rounded-sm ${
                    active ? 'text-[#C69B51]' : 'text-[#F4EBDD]/90 hover:text-[#C69B51]'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-0.5 bg-[#C69B51]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Language Switcher + Primary Action + Mobile Toggle */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <div
              role="group"
              aria-label={lang === 'mr' ? 'भाषा निवडा' : 'Select language'}
              className="flex items-center border border-[#C69B51]/40 rounded-md overflow-hidden bg-[#172B26]"
            >
              <button
                type="button"
                onClick={() => switchLanguage('en')}
                className={`px-2.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  lang === 'en'
                    ? 'bg-[#C69B51] text-[#172B26]'
                    : 'text-[#F4EBDD]/85 hover:text-[#C69B51]'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => switchLanguage('mr')}
                className={`px-2.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  lang === 'mr'
                    ? 'bg-[#C69B51] text-[#172B26]'
                    : 'text-[#F4EBDD]/85 hover:text-[#C69B51]'
                }`}
              >
                मराठी
              </button>
            </div>

            {vis.donate && (
              <button
                type="button"
                onClick={() => handleNav('/donate')}
                className={`hidden sm:inline-flex items-center justify-center px-3.5 py-2 text-xs md:text-sm font-semibold rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C69B51] ${
                  routePath === '/donate'
                    ? 'bg-[#C69B51] text-[#172B26] border-[#C69B51]'
                    : 'border-[#C69B51]/70 text-[#C69B51] hover:bg-[#C69B51] hover:text-[#172B26]'
                }`}
              >
                {t.nav.donate}
              </button>
            )}

            <button
              type="button"
              onClick={() => handleNav('/contact#enquiry')}
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs md:text-sm font-semibold rounded-md bg-[#C69B51] text-[#172B26] hover:bg-[#d6ad63] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4EBDD]"
            >
              {t.nav.contact}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={lang === 'mr' ? 'मेनू उघडा' : 'Toggle navigation menu'}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-[#C69B51]/35 text-[#F4EBDD] hover:border-[#C69B51] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#172B26] border-t border-[#C69B51]/20 px-4 py-4">
            <nav
              aria-label={lang === 'mr' ? 'मोबाईल नेव्हिगेशन' : 'Mobile navigation'}
              className="grid grid-cols-2 gap-2"
            >
              {fullNav.map((item) => {
                const active = routePath === item.route;
                return (
                  <button
                    key={item.route}
                    type="button"
                    onClick={() => handleNav(item.route)}
                    className={`min-h-[44px] px-3 py-2.5 text-left text-sm font-medium rounded-md border transition-colors ${
                      active
                        ? 'bg-[#C69B51]/15 border-[#C69B51] text-[#C69B51]'
                        : 'border-[#C69B51]/15 text-[#F4EBDD]/90 hover:border-[#C69B51]/40'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => handleNav('/academy-dashboard')}
                className="min-h-[44px] px-3 py-2.5 text-left text-sm font-medium rounded-md border border-[#C69B51]/30 text-[#C69B51] flex items-center gap-2"
              >
                <Lock className="w-4 h-4" />
                {t.nav.dashboard}
              </button>
              <button
                type="button"
                onClick={() => handleNav('/editor-portal')}
                className="min-h-[44px] px-3 py-2.5 text-left text-sm font-medium rounded-md border border-[#C69B51]/30 text-[#F4EBDD] flex items-center gap-2"
              >
                <Lock className="w-4 h-4 text-[#C69B51]" />
                {lang === 'mr' ? 'संपादक पोर्टल' : 'Editor Portal'}
              </button>
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Institutional Heritage Footer */}
      <footer className="bg-[#172B26] text-[#F4EBDD] border-t border-[#C69B51]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
            {/* Brand & Motto Column */}
            <div className="lg:col-span-4 space-y-4">
              <div className="flex items-center gap-3.5">
                <img
                  src={GENUINE_CREST_IMAGE}
                  alt={siteData.settings.academyName[lang]}
                  className="w-14 h-14 rounded-full object-cover border border-[#C69B51]/70 shrink-0"
                />
                <div>
                  <p className="text-xs uppercase tracking-widest text-[#C69B51] font-medium">
                    {siteData.settings.trustName[lang]}
                  </p>
                  <h2 className="font-display text-xl font-semibold text-[#F4EBDD] leading-snug">
                    {siteData.settings.academyName[lang]}
                  </h2>
                </div>
              </div>
              <p className="text-sm text-[#C69B51] font-medium">
                {siteData.settings.mottoSanskrit}
              </p>
              <p className="text-sm text-[#F4EBDD]/75 leading-relaxed max-w-sm">
                {siteData.settings.heroSubheadline[lang]}
              </p>
              <div className="flex items-center gap-3 pt-1">
                <a
                  href={siteData.settings.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-medium text-[#F4EBDD]/85 hover:text-[#C69B51] border border-[#C69B51]/30 rounded-md px-3 py-2 transition-colors"
                >
                  <Instagram className="w-4 h-4 text-[#C69B51]" />
                  <span>@krantijyotisavitri_kabaddi</span>
                </a>
                <button
                  type="button"
                  onClick={() => switchLanguage(lang === 'en' ? 'mr' : 'en')}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F4EBDD]/85 hover:text-[#C69B51] border border-[#C69B51]/30 rounded-md px-3 py-2 cursor-pointer transition-colors"
                >
                  <Globe className="w-4 h-4 text-[#C69B51]" />
                  <span>{lang === 'en' ? 'मराठी आवृत्ती' : 'English Edition'}</span>
                </button>
              </div>
            </div>

            {/* Academy Links */}
            <div className="lg:col-span-2 space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-[#C69B51]">
                {t.footer.exploreHeading}
              </h3>
              <ul className="space-y-2.5 text-sm text-[#F4EBDD]/80">
                <li>
                  <button type="button" onClick={() => handleNav('/')} className="hover:text-[#C69B51] cursor-pointer">
                    {t.nav.home}
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => handleNav('/about')} className="hover:text-[#C69B51] cursor-pointer">
                    {t.nav.about}
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => handleNav('/director')} className="hover:text-[#C69B51] cursor-pointer">
                    {t.nav.director}
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => handleNav('/programmes')} className="hover:text-[#C69B51] cursor-pointer">
                    {t.nav.programmes}
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => handleNav('/timings')} className="hover:text-[#C69B51] cursor-pointer">
                    {t.nav.timings}
                  </button>
                </li>
              </ul>
            </div>

            {/* Institutional Links */}
            <div className="lg:col-span-3 space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-[#C69B51]">
                {t.footer.institutionalHeading}
              </h3>
              <ul className="space-y-2.5 text-sm text-[#F4EBDD]/80">
                <li>
                  <button type="button" onClick={() => handleNav('/gallery')} className="hover:text-[#C69B51] cursor-pointer">
                    {t.nav.gallery}
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => handleNav('/blog')} className="hover:text-[#C69B51] cursor-pointer">
                    {t.nav.blog}
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => handleNav('/donate')} className="hover:text-[#C69B51] cursor-pointer">
                    {t.nav.donate}
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => handleNav('/faq')} className="hover:text-[#C69B51] cursor-pointer">
                    {t.nav.faq}
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => handleNav('/contact#enquiry')} className="hover:text-[#C69B51] cursor-pointer">
                    {t.cta.enquireTrials}
                  </button>
                </li>
              </ul>
            </div>

            {/* Contact & Dashboard */}
            <div className="lg:col-span-3 space-y-4">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-[#C69B51]">
                {t.footer.contactHeading}
              </h3>
              <p className="text-sm text-[#F4EBDD]/80 leading-relaxed">
                {siteData.settings.address[lang]}
              </p>
              <div className="space-y-1.5 text-sm tabular-nums">
                {siteData.settings.phones.map((phone) => (
                  <a
                    key={phone}
                    href={`tel:${phone.replace(/\s+/g, '')}`}
                    className="flex items-center gap-2 text-[#F4EBDD]/90 hover:text-[#C69B51]"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#C69B51] shrink-0" />
                    <span>{phone}</span>
                  </a>
                ))}
                <a
                  href={`mailto:${siteData.settings.enquiryEmail}`}
                  className="block text-xs text-[#C69B51] hover:underline pt-1 break-all"
                >
                  {siteData.settings.enquiryEmail}
                </a>
              </div>
              <div className="pt-2 border-t border-[#C69B51]/20 flex flex-wrap gap-3 text-xs">
                <button
                  type="button"
                  onClick={() => handleNav('/academy-dashboard')}
                  className="text-[#C69B51] hover:underline cursor-pointer flex items-center gap-1.5"
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>
                    {authUser?.role === 'admin'
                      ? `${t.nav.dashboard} (Admin)`
                      : t.nav.dashboard}
                  </span>
                </button>
                <span aria-hidden="true" className="text-[#879A8C]">·</span>
                <button
                  type="button"
                  onClick={() => handleNav('/editor-portal')}
                  className="text-[#F4EBDD]/85 hover:text-[#C69B51] cursor-pointer"
                >
                  {authUser?.role === 'editor'
                    ? lang === 'mr'
                      ? 'संपादक पोर्टल (सक्रिय)'
                      : 'Editor Portal (Active)'
                    : lang === 'mr'
                      ? 'संपादक लॉगिन'
                      : 'Editor Portal'}
                </button>
                <span aria-hidden="true" className="text-[#879A8C]">·</span>
                <button
                  type="button"
                  onClick={() => handleNav('/wordpress-guide')}
                  className="text-[#F4EBDD]/80 hover:text-[#C69B51] cursor-pointer"
                >
                  {t.nav.wordpress}
                </button>
              </div>
            </div>
          </div>

          <div className="heritage-rule my-8" />

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#F4EBDD]/65">
            <p>{t.footer.rights}</p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="/api/sitemap.xml"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#C69B51]"
              >
                XML Sitemap
              </a>
              <span aria-hidden="true">·</span>
              <span>Manjri Budruk, Pune – 412307</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#C69B51] font-medium">Designed by Poornima</span>
            </div>
          </div>
        </div>
      </footer>

      <NeedHelpAssistant />
    </div>
  );
}

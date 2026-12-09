import React from 'react';
import { AcademyProvider, useAcademy } from './context/AcademyContext';
import { Layout } from './components/Layout';
import { AboutPage } from './pages/AboutPage';
import { BlogPage } from './pages/BlogPage';
import { ContactPage } from './pages/ContactPage';
import { DashboardPage } from './pages/DashboardPage';
import { DirectorPage } from './pages/DirectorPage';
import { DonatePage } from './pages/DonatePage';
import { FaqPage } from './pages/FaqPage';
import { GalleryPage } from './pages/GalleryPage';
import { HomePage } from './pages/HomePage';
import { ProgrammesPage } from './pages/ProgrammesPage';
import { TimingsPage } from './pages/TimingsPage';
import { WordPressGuidePage } from './pages/WordPressGuidePage';

function AcademyRouter() {
  const { routePath, navigate, lang } = useAcademy();

  const normalized = routePath.replace(/\/+$/, '') || '/';

  if (normalized === '/') {
    return <HomePage />;
  }
  if (normalized === '/about') {
    return <AboutPage />;
  }
  if (normalized === '/director') {
    return <DirectorPage />;
  }
  if (normalized === '/programmes') {
    return <ProgrammesPage />;
  }
  if (normalized === '/timings') {
    return <TimingsPage />;
  }
  if (normalized === '/gallery') {
    return <GalleryPage />;
  }
  if (normalized === '/blog') {
    return <BlogPage />;
  }
  if (normalized.startsWith('/blog/')) {
    const slug = normalized.slice('/blog/'.length);
    return <BlogPage slug={slug} />;
  }
  if (normalized === '/contact') {
    return <ContactPage />;
  }
  if (normalized === '/donate') {
    return <DonatePage />;
  }
  if (normalized === '/faq') {
    return <FaqPage />;
  }
  if (normalized === '/academy-dashboard') {
    return <DashboardPage portalMode="admin" />;
  }
  if (normalized === '/editor-portal' || normalized === '/editor-dashboard') {
    return <DashboardPage portalMode="editor" />;
  }
  if (normalized === '/wordpress-guide') {
    return <WordPressGuidePage />;
  }

  return (
    <section className="py-24 bg-[#F4EBDD] text-center px-4">
      <div className="max-w-lg mx-auto space-y-4">
        <p className="text-xs uppercase tracking-widest text-[#A8492D] font-semibold">404</p>
        <h1 className="font-display text-4xl font-semibold text-[#172B26]">
          {lang === 'mr' ? 'पृष्ठ आढळले नाही' : 'Page Not Found'}
        </h1>
        <button
          type="button"
          onClick={() => navigate('/')}
          className="px-6 py-3 rounded-md bg-[#172B26] text-[#F4EBDD] text-sm font-semibold cursor-pointer"
        >
          {lang === 'mr' ? 'मुख्यपृष्ठावर जा' : 'Return Home'}
        </button>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <AcademyProvider>
      <Layout>
        <AcademyRouter />
      </Layout>
    </AcademyProvider>
  );
}

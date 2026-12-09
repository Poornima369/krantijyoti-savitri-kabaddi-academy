import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { DEFAULT_ACADEMY_DATA } from '../data/seedData';
import { buildRouteSeoMeta } from '../lib/seo';
import type {
  AcademyDatabase,
  Language,
  PublicUser,
} from '../types/academy';

interface AcademyContextValue {
  lang: Language;
  routePath: string; // normalized route without /mr prefix, e.g. '/', '/about', '/blog/slug'
  rawPath: string;
  siteData: AcademyDatabase;
  loading: boolean;
  authToken: string | null;
  authUser: PublicUser | null;
  setSession: (token: string | null, user: PublicUser | null) => void;
  navigate: (targetRoute: string, forceLang?: Language) => void;
  switchLanguage: (nextLang: Language) => void;
  refreshSiteData: () => Promise<void>;
  apiFetch: (url: string, options?: RequestInit) => Promise<Response>;
}

const AcademyContext = createContext<AcademyContextValue | null>(null);

function parseLocation(): { lang: Language; routePath: string; rawPath: string } {
  const pathname = window.location.pathname || '/';
  if (pathname === '/academy-dashboard' || pathname === '/academy-dashboard/') {
    const saved = window.sessionStorage.getItem('kj_pref_lang');
    return {
      lang: saved === 'mr' ? 'mr' : 'en',
      routePath: '/academy-dashboard',
      rawPath: pathname,
    };
  }
  if (
    pathname === '/editor-portal' ||
    pathname === '/editor-portal/' ||
    pathname === '/editor-dashboard' ||
    pathname === '/editor-dashboard/'
  ) {
    const saved = window.sessionStorage.getItem('kj_pref_lang');
    return {
      lang: saved === 'mr' ? 'mr' : 'en',
      routePath: '/editor-portal',
      rawPath: pathname,
    };
  }
  if (pathname === '/mr' || pathname === '/mr/') {
    return { lang: 'mr', routePath: '/', rawPath: pathname };
  }
  if (pathname.startsWith('/mr/')) {
    return {
      lang: 'mr',
      routePath: pathname.slice(3) || '/',
      rawPath: pathname,
    };
  }
  return { lang: 'en', routePath: pathname, rawPath: pathname };
}

function buildUrlForRoute(routePath: string, lang: Language): string {
  const [cleanPath, hashPart] = routePath.split('#');
  const normalized = cleanPath.startsWith('/') ? cleanPath : `/${cleanPath}`;
  let fullPath = normalized;
  if (normalized === '/academy-dashboard' || normalized === '/academy-dashboard/') {
    fullPath = '/academy-dashboard/';
  } else if (
    normalized === '/editor-portal' ||
    normalized === '/editor-portal/' ||
    normalized === '/editor-dashboard' ||
    normalized === '/editor-dashboard/'
  ) {
    fullPath = '/editor-portal/';
  } else if (lang === 'mr') {
    fullPath = normalized === '/' ? '/mr' : `/mr${normalized}`;
  }
  return hashPart ? `${fullPath}#${hashPart}` : fullPath;
}

export function AcademyProvider({ children }: { children: React.ReactNode }) {
  const initial = parseLocation();
  const [lang, setLang] = useState<Language>(initial.lang);
  const [routePath, setRoutePath] = useState<string>(initial.routePath);
  const [rawPath, setRawPath] = useState<string>(initial.rawPath);
  const [siteData, setSiteData] = useState<AcademyDatabase>(DEFAULT_ACADEMY_DATA);
  const [loading, setLoading] = useState<boolean>(true);
  const [authToken, setAuthToken] = useState<string | null>(null);
  const [authUser, setAuthUser] = useState<PublicUser | null>(null);

  const apiFetch = useCallback(
    async (url: string, options: RequestInit = {}) => {
      const headers = new Headers(options.headers || {});
      headers.set('X-Requested-With', 'AcademyFetch');
      if (authToken) {
        headers.set('Authorization', `Bearer ${authToken}`);
      }
      if (options.body && !headers.has('Content-Type')) {
        headers.set('Content-Type', 'application/json');
      }
      return fetch(url, { ...options, headers });
    },
    [authToken]
  );

  const refreshSiteData = useCallback(async () => {
    try {
      const res = await fetch('/api/public/site');
      if (!res.ok) return;
      const json = (await res.json()) as Partial<AcademyDatabase>;
      setSiteData((prev) => ({
        ...prev,
        settings: json.settings ?? prev.settings,
        schedules: json.schedules ?? prev.schedules,
        programmes: json.programmes ?? prev.programmes,
        blogs: json.blogs ?? prev.blogs,
        gallery: json.gallery ?? prev.gallery,
        faqs: json.faqs ?? prev.faqs,
      }));
    } catch {
      // Keep default verified seed data on transient fetch error
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshSiteData();
  }, [refreshSiteData]);

  useEffect(() => {
    const onPopState = () => {
      const parsed = parseLocation();
      setLang(parsed.lang);
      setRoutePath(parsed.routePath);
      setRawPath(parsed.rawPath);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const origin = window.location.origin;
    const seoMeta = buildRouteSeoMeta(siteData, routePath, origin, lang);

    document.documentElement.lang = lang;
    document.title = seoMeta.title;

    const upsertMeta = (attrName: 'name' | 'property', attrVal: string, content: string) => {
      let el = document.head.querySelector(`meta[${attrName}="${attrVal}"]`) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attrName, attrVal);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    upsertMeta('name', 'description', seoMeta.description);
    upsertMeta('name', 'robots', seoMeta.robots);
    upsertMeta('property', 'og:type', seoMeta.ogType);
    upsertMeta('property', 'og:title', seoMeta.title);
    upsertMeta('property', 'og:description', seoMeta.description);
    upsertMeta('property', 'og:image', seoMeta.image);
    upsertMeta('name', 'twitter:title', seoMeta.title);
    upsertMeta('name', 'twitter:description', seoMeta.description);
    upsertMeta('name', 'twitter:image', seoMeta.image);

    const verification = siteData.settings.googleSiteVerification?.trim();
    if (verification) {
      upsertMeta('name', 'google-site-verification', verification);
    }

    const cleanRoute = routePath === '/' ? '' : routePath;
    const enHref = `${origin}${cleanRoute || '/'}`;
    const mrHref = `${origin}/mr${cleanRoute}`;
    const canonicalHref = lang === 'mr' ? mrHref : enHref;
    upsertMeta('property', 'og:url', canonicalHref);

    const upsertLink = (rel: string, href: string, hreflang?: string) => {
      const selector = hreflang
        ? `link[rel="${rel}"][hreflang="${hreflang}"]`
        : `link[rel="${rel}"]:not([hreflang])`;
      let el = document.head.querySelector(selector) as HTMLLinkElement | null;
      if (!el) {
        el = document.createElement('link');
        el.rel = rel;
        if (hreflang) el.hreflang = hreflang;
        document.head.appendChild(el);
      }
      el.href = href;
    };

    upsertLink('canonical', canonicalHref);
    upsertLink('alternate', enHref, 'en');
    upsertLink('alternate', mrHref, 'mr');
    upsertLink('alternate', enHref, 'x-default');

    let ldScript = document.getElementById('kj-route-jsonld') as HTMLScriptElement | null;
    if (!ldScript) {
      ldScript = document.createElement('script');
      ldScript.id = 'kj-route-jsonld';
      ldScript.type = 'application/ld+json';
      document.head.appendChild(ldScript);
    }
    ldScript.textContent = JSON.stringify(seoMeta.jsonLd);
  }, [lang, routePath, siteData]);

  const setSession = useCallback((token: string | null, user: PublicUser | null) => {
    setAuthToken(token);
    setAuthUser(user);
  }, []);

  const navigate = useCallback(
    (targetRoute: string, forceLang?: Language) => {
      const nextLang = forceLang ?? lang;
      const [cleanOnly, hash] = targetRoute.split('#');
      const normalizedClean = cleanOnly.startsWith('/') ? cleanOnly : `/${cleanOnly}`;
      const finalUrl = buildUrlForRoute(targetRoute, nextLang);

      window.history.pushState({}, '', finalUrl);
      setLang(nextLang);
      setRoutePath(normalizedClean === '/academy-dashboard/' ? '/academy-dashboard' : normalizedClean);
      setRawPath(finalUrl);

      if (hash) {
        window.setTimeout(() => {
          const el = document.getElementById(hash);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }, 60);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [lang]
  );

  const switchLanguage = useCallback(
    (nextLang: Language) => {
      if (nextLang === lang) return;
      window.sessionStorage.setItem('kj_pref_lang', nextLang);
      if (routePath === '/academy-dashboard') {
        setLang(nextLang);
        return;
      }
      const hash = window.location.hash ? window.location.hash.slice(1) : '';
      const target = hash ? `${routePath}#${hash}` : routePath;
      const finalUrl = buildUrlForRoute(target, nextLang);
      window.history.pushState({}, '', finalUrl);
      setLang(nextLang);
      setRawPath(finalUrl);
    },
    [lang, routePath]
  );

  return (
    <AcademyContext.Provider
      value={{
        lang,
        routePath,
        rawPath,
        siteData,
        loading,
        authToken,
        authUser,
        setSession,
        navigate,
        switchLanguage,
        refreshSiteData,
        apiFetch,
      }}
    >
      {children}
    </AcademyContext.Provider>
  );
}

export function useAcademy(): AcademyContextValue {
  const ctx = useContext(AcademyContext);
  if (!ctx) {
    throw new Error('useAcademy must be used inside AcademyProvider');
  }
  return ctx;
}

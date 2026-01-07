import { Metadata } from 'next';
import { getLocale } from 'next-intl/server';

import { LogoInterface } from '@/components/ui/Logo/models';
import { routing } from '@/i18n/routing';

type SeoDetail = {
  id: number;
  key: string;
  title: string;
  url: string;
  metaTitle: string;
  metaDescription: string;
  ogImage: string;
};

export type SeoItem = {
  id: number;
  key: string;
  title: string;
  url: string;
  metaTitle: string;
  metaDescription: string;
  ogImage: string;
  details?: SeoDetail[];
};

export async function getPageSeo(
  key: string,
  slug?: string,
  pagePath: string = '',
): Promise<Metadata> {
  const locale = await getLocale();
  const API_BASE_URL = process.env.API_BASE_URL;
  const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://cbar-next.vercel.app';

  // Logo / favicon API
  const settingsRes = await fetch(`${API_BASE_URL}/logo`, {
    headers: { 'Accept-Language': locale },
    cache: 'no-store',
  });
  const settings = (await settingsRes.json()) as LogoInterface;

  /* 🔹 SEO API */
  let seo: SeoItem | SeoDetail | null = null;

  const seoRes = await fetch(`${API_BASE_URL}/Sitemap`, {
    headers: { 'Accept-Language': locale },
    cache: 'no-store',
  });

  if (seoRes.ok) {
    const data = (await seoRes.json()) as SeoItem[];

    const page = data.find((item) => item.key === key);

    if (page) {
      if (slug && page.details?.length) {
        seo = page.details.find((d) => d.key === slug) ?? page;
      } else {
        seo = page;
      }
    }
  }

  /* 🔻 Fallback */
  if (!seo) {
    seo = {
      id: 0,
      key,
      title: '',
      url: `${BASE_URL}/${locale}${pagePath ? `/${pagePath}` : ''}`,
      metaTitle: '',
      metaDescription: '',
      ogImage: settings.favicon, // ✔ DOĞRU
    };
  }

  /* 🌍 Canonical URLs (multi-language) */
  const languageUrls: Record<string, string> = {};
  routing.locales.forEach((lng) => {
    languageUrls[lng] = `${BASE_URL}/${lng}/${pagePath}`.replace('//', '/');
  });
  languageUrls['x-default'] = `${BASE_URL}/${pagePath}`.replace('//', '/');

  const absoluteUrl = (seo?.url || `${BASE_URL}/${locale}/${pagePath}`).replace('//', '/');

  return {
    metadataBase: new URL(BASE_URL),
    title: seo.metaTitle,
    description: seo.metaDescription,
    icons: { icon: settings.favicon },

    alternates: {
      canonical: absoluteUrl,
      languages: languageUrls,
    },

    openGraph: {
      title: seo.metaTitle,
      description: seo.metaDescription,
      type: 'article',
      url: absoluteUrl,
      images: [
        {
          url: seo.ogImage ?? settings.favicon,
          alt: seo.title || '',
          width: 1200,
          height: 630,
        },
      ],
    },

    twitter: {
      card: 'summary_large_image',
      title: seo.metaTitle,
      description: seo.metaDescription,
      images: [
        seo.ogImage && seo.ogImage.startsWith('http')
          ? seo.ogImage
          : `${BASE_URL}${seo.ogImage ?? settings.favicon}`,
      ],
    },
  };
}

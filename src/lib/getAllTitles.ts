import { getLocale } from 'next-intl/server';

import { SeoItem } from './seo';

// 🌍 Cache strukturları ŞİMDİLİK DEAKTİV OLUNUB
// const sitemapCache: Map<string, SeoItem[]> = new Map();
// const titleMapCache: Map<string, Record<string, string>> = new Map();

// 🌐 Locale əsaslı sitemap fetch (cache yoxdur)
export async function loadSitemap(): Promise<SeoItem[]> {
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL;

  // 🔥 Cache deaktiv edilib, hər dəfə yenidən fetch olunacaq
  // if (sitemapCache.has(locale)) {
  //   return sitemapCache.get(locale)!;
  // }

  const res = await fetch(`${baseUrl}/Sitemap`, {
    headers: { 'Accept-Language': locale },
    cache: 'no-store', // ❗ hər dəfə təzə data gətirsin
    next: { revalidate: 0 }, // ❗ Next.js cache də deaktiv
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch sitemap for locale: ${locale}`);
  }

  const data = (await res.json()) as SeoItem[];

  // 🚫 Cache disabled
  // sitemapCache.set(locale, data);

  return data;
}

// 🔤 Locale əsaslı title map (cache yoxdur)
export async function buildTitleMap(): Promise<Record<string, string>> {
  // 🚫 Cache disabled
  // if (titleMapCache.has(locale)) {
  //   return titleMapCache.get(locale)!;
  // }

  const sitemap = await loadSitemap();
  const map: Record<string, string> = {};

  for (const item of sitemap) {
    map[item.key] = item.title;
  }

  // 🚫 Cache disabled
  // titleMapCache.set(locale, map);

  return map;
}

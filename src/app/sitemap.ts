import { MetadataRoute } from 'next';

import { routing } from '@/i18n/routing';
import { getHeaderData, MenuItem } from '@/lib/getHeaderData';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const ORIGIN = process.env.BASE_URL ?? 'https://www.cbar.az';

  const { headerLinksData, navbarLinksData, footerLinksData, asideMenuData } =
    await getHeaderData();

  // ✅ Tipli strukturlar birləşdirilir
  const allMenus: MenuItem[] = [
    ...headerLinksData,
    ...navbarLinksData,
    ...footerLinksData,
    ...asideMenuData,
  ];

  // ✅ Rekursiv URL toplayan funksiya (tipli)
  const extractUrls = (items: MenuItem[], collected: string[] = []): string[] => {
    items.forEach((item) => {
      if (item.url && item.url.startsWith('/')) {
        collected.push(item.url);
      }
      if (item.children && item.children.length > 0) {
        extractUrls(item.children, collected);
      }
    });
    return collected;
  };

  // ✅ Unikal URL-lər Set vasitəsilə
  const uniqueUrls = Array.from(new Set(extractUrls(allMenus)));

  // ✅ Tipli sitemap entry çıxarılır
  const entries: MetadataRoute.Sitemap = [];

  routing.locales.forEach((lng) => {
    entries.push({
      url: `${ORIGIN}/${lng}`,
      lastModified: new Date(),
    });

    uniqueUrls.forEach((path) => {
      entries.push({
        url: `${ORIGIN}/${lng}${path}`,
        lastModified: new Date(),
      });
    });
  });

  return entries;
}

import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.BASE_URL ?? 'https://www.cbar.az';

  return {
    rules: [
      {
        userAgent: '*', // ✅ Bütün botlar üçün
        allow: '/', // ✅ Əsas səhifələr indexlənə bilər

        // ❌ Aşağıdakı URL-lər indexlənməsin
        disallow: [
          // Admin / Preview
          '/admin',
          '/dashboard',
          '/private',
          '/api/',
          '/preview',

          // Next.js build artifaktları
          '/_next/',
          '/_vercel/',

          // Axtarış və filtrli səhifələr (SEO üçün dəyərsiz)
          '/search',
          '/search/',
          '/search?',
          '/results',
          '/filter',
          '/filter?',
          '/?*filter=',
          '/?*page=',
        ],
      },
    ],

    // ✅ Sitemap linki (absolute)
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}

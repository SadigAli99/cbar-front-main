import React from 'react';
import Link from 'next/link';
import { getLocale } from 'next-intl/server';

import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import Print from '@/components/ui/Print/Print';
import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';
import { ROUTES } from '@/lib/routes';

import type { AboutProps } from './models';

import styles from './AboutPage.module.scss';

const AboutPage = async () => {
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL;

  // API-dən kontent (fetch ilə)
  const res = await fetch(`${baseUrl}/About`, {
    headers: { 'Accept-Language': locale },
    cache: 'no-store', // hər dəfə API-yə getsin (istəsən revalidate də qoya bilərsən)
  });

  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }

  const data = (await res.json()) as AboutProps;

  // Menyu dataları (SSR)
  const { headerLinksData } = await getHeaderData();

  const aboutModul = headerLinksData.find((item) => item.url === ROUTES.about);
  const titleMap = await buildTitleMap();
  // Breadcrumb üçün items
  const breadcrumbItems = [
    {
      title: <Link href="/">{titleMap['home']}</Link>,
      url: '/', // ✅ SEO üçün
    },
    {
      title: aboutModul?.url ? (
        <Link href={aboutModul.url}>{aboutModul.title}</Link>
      ) : (
        aboutModul?.title
      ),
      url: aboutModul?.url || undefined, // ✅ SEO üçün URL açıq yazıldı
      menu: aboutModul?.children
        ? {
            items: aboutModul.children.map((child) => ({
              key: child.id.toString(),
              label: <Link href={child.url ?? '#'}>{child.title}</Link>,
            })),
          }
        : undefined,
    },
    {
      title: titleMap['about'],
    },
  ];

  return (
    <div className={`${styles.aboutContainer} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles.aboutHead}>
        <h1 className={styles.title}>{titleMap['about']}</h1>
        <Print />
      </div>

      <div
        className={`${styles.aboutContent} print-area`}
        dangerouslySetInnerHTML={{ __html: data.description }}
      />
    </div>
  );
};

export default AboutPage;

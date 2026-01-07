import React from 'react';
import Link from 'next/link';
import { getLocale } from 'next-intl/server';

import AboutSlide from '@/components/Features/AboutComponents/AboutSlide/AboutSlide';
import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import Print from '@/components/ui/Print/Print';
import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';
import { getTranslations } from '@/lib/getTranslations';
import { ROUTES } from '@/lib/routes';

import { HistoryInterface } from './models';

import styles from './HistoryPage.module.scss';

const HistoryPage = async () => {
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL;

  // 🔹 API-dən fetch ilə data götürürük
  const res = await fetch(`${baseUrl}/About/history`, {
    headers: { 'Accept-Language': locale },
    cache: 'no-store', // hər dəfə ən son datanı gətirir
  });

  if (!res.ok) {
    throw new Error('Failed to fetch History data');
  }

  const data = (await res.json()) as HistoryInterface;

  // Menyu dataları (SSR)
  const { headerLinksData } = await getHeaderData();

  const aboutModul = headerLinksData.find((item) => item.url === ROUTES.about);
  const titleMap = await buildTitleMap();
  // Breadcrumb üçün items
  const breadcrumbItems = [
    {
      title: <Link href="/">{titleMap['home']}</Link>,
    },
    {
      title: aboutModul?.url ? (
        <Link href={aboutModul.url}>{aboutModul.title}</Link>
      ) : (
        aboutModul?.title
      ),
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
      title: titleMap['history'], // API-dən gələn başlıq
    },
  ];
  const translate = await getTranslations(locale);
  return (
    <>
      <div className={`${styles.historyContainer} p-lr`}>
        <BreadcrumbWrapper menu={breadcrumbItems} />

        <div className={styles.historyHead}>
          <h1 className={styles.title}>{titleMap['history']}</h1>
          <Print />
        </div>
        <div className={`${styles.historyContent} print-area`}>
          <h2>{data.history.title}</h2>
          <div dangerouslySetInnerHTML={{ __html: data.history.description }} />
        </div>
      </div>

      <AboutSlide slideData={data.chronologies} title={translate.our_history} />
    </>
  );
};

export default HistoryPage;

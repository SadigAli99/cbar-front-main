import React from 'react';
import Link from 'next/link';
import { getLocale } from 'next-intl/server';

import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import Print from '@/components/ui/Print/Print';
import { buildTitleMap } from '@/lib/getAllTitles';

import { StatisticsContentInterface } from './models';

import styles from './StatisticsPage.module.scss';

const StatisticsPage = async () => {
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL;

  const res = await fetch(`${baseUrl}/Statistical/statistic-caption`, {
    headers: { 'Accept-Language': locale },
    cache: 'no-cache',
  });

  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }

  const data = (await res.json()) as StatisticsContentInterface;
  const titleMap = await buildTitleMap();
  // Breadcrumb üçün items
  const breadcrumbItems = [
    {
      title: <Link href="/">{titleMap['home']}</Link>,
    },
    {
      title: titleMap['statistics'], // API-dən gələn başlıq
    },
  ];
  return (
    <div className={`${styles['statistics-container']} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles['statistics-head']}>
        <h1 className={styles['title']}>{titleMap['statistics']}</h1>
        <Print />
      </div>
      <div
        className={`${styles['statistics-content']} print-area`}
        dangerouslySetInnerHTML={{ __html: data.description }}
      />
    </div>
  );
};

export default StatisticsPage;

import React from 'react';
import Link from 'next/link';
import { getLocale } from 'next-intl/server';

import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import Print from '@/components/ui/Print/Print';
import { buildTitleMap } from '@/lib/getAllTitles';

import { PublicationContentInterface } from './models';

import styles from './PublicationPage.module.scss';

const PublicationPage: React.FC = async () => {
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL;

  const res = await fetch(`${baseUrl}/Publication/content-data`, {
    headers: { 'Accept-Language': locale },
    cache: 'no-cache',
  });

  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }

  const data = (await res.json()) as PublicationContentInterface;

  const titleMap = await buildTitleMap();
  const breadcrumbItems = [
    {
      title: <Link href="/">{titleMap['home']}</Link>,
    },
    {
      title: titleMap['publicationsResearches'], // API-dən gələn başlıq
    },
  ];
  return (
    <div className={`${styles['publication-container']} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles['publication-head']}>
        <h1 className={styles['title']}>{titleMap['publicationsResearches']}</h1>
        <Print />
      </div>
      <div
        className={`${styles['publication-content']} print-area`}
        dangerouslySetInnerHTML={{ __html: data.text }}
      />
    </div>
  );
};

export default PublicationPage;

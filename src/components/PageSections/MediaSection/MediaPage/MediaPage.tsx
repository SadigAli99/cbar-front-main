import React from 'react';
import Link from 'next/link';
import { getLocale } from 'next-intl/server';

import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import Print from '@/components/ui/Print/Print';
import { buildTitleMap } from '@/lib/getAllTitles';

import { MediaContentInterface } from './models';

import styles from './MediaPage.module.scss';

const MediaPage = async () => {
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL;

  // API-dən kontent (fetch ilə)
  const res = await fetch(`${baseUrl}/Media/media-inner`, {
    headers: { 'Accept-Language': locale },
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }

  const data = (await res.json()) as MediaContentInterface;
  const titleMap = await buildTitleMap();
  const breadcrumbItems = [
    {
      title: <Link href="/">{titleMap['home']}</Link>,
    },
    {
      title: titleMap['media'],
    },
  ];
  return (
    <div className={`${styles['media-container']} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles['media-head']}>
        <h1 className={styles['title']}>{titleMap['media']}</h1>
        <Print />
      </div>
      <div
        className={`${styles['media-content']} print-area`}
        dangerouslySetInnerHTML={{ __html: data.text }}
      />
    </div>
  );
};

export default MediaPage;

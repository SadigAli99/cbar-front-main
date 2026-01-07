import React from 'react';
import Link from 'next/link';
import { getLocale } from 'next-intl/server';

import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import Print from '@/components/ui/Print/Print';
import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';
import { ROUTES } from '@/lib/routes';

import { AnnounceDetailInterFace } from './models';

import styles from './AnnounceDetail.module.scss';

const AnnounceDetail: React.FC<{ slug: string }> = async ({ slug }) => {
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL;
  // API fetch
  const res = await fetch(`${baseUrl}/Media/announce-detail/${slug}`, {
    headers: { 'Accept-Language': locale },
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error('Failed to fetch Leader detail data');
  }

  const data = (await res.json()) as AnnounceDetailInterFace;
  const { asideMenuData } = await getHeaderData();

  const mediaModul = asideMenuData.find((item) => item.url === ROUTES.media);
  const titleMap = await buildTitleMap();
  // Breadcrumb üçün items
  const breadcrumbItems = [
    {
      title: <Link href="/">{titleMap['home']}</Link>,
    },
    {
      title: mediaModul?.url ? (
        <Link href={mediaModul.url}>{mediaModul.title}</Link>
      ) : (
        mediaModul?.title
      ),
      menu: mediaModul?.children
        ? {
            items: mediaModul.children.map((child) => ({
              key: child.id.toString(),
              label: <Link href={child.url ?? '#'}>{child.title}</Link>,
            })),
          }
        : undefined,
    },
    {
      title: <Link href={ROUTES.announcements.list}>{titleMap['announcements']}</Link>,
    },
    {
      title: data.title,
    },
  ];

  return (
    <div className={`${styles['anouncementDetail-container']} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles['anouncementDetail-head']}>
        <h1 className={styles['title']}>{titleMap['announcements']}</h1>
        <Print />
      </div>
      <div className={`${styles['anouncementDetail-main']} print-area`}>
        <p className={styles.date}>{data.date}</p>
        <h2 className={styles.anouncementTitle}>{data.title}</h2>
        <div className={styles.content} dangerouslySetInnerHTML={{ __html: data.description }} />
      </div>
    </div>
  );
};

export default AnnounceDetail;

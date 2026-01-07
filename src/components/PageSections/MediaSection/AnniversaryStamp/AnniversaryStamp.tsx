import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { getLocale } from 'next-intl/server';

import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import Print from '@/components/ui/Print/Print';
import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';
import { ROUTES } from '@/lib/routes';

import { AnniversaryStampInterface } from './models';

import styles from './AnniversaryStamp.module.scss';

const AnniversaryStamp = async () => {
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL;

  // API-dən kontent (fetch ilə)
  const res = await fetch(`${baseUrl}/Media/anniversaryStamp`, {
    headers: { 'Accept-Language': locale },
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }

  const data = (await res.json()) as AnniversaryStampInterface;

  const { asideMenuData } = await getHeaderData();

  const mediaModul = asideMenuData.find((item) => item.url === ROUTES.media);
  const subMenu = mediaModul?.children?.find((item) => item.url === ROUTES.mediaEvent);
  const subMenu2 = subMenu?.children?.find((item) => item.url === ROUTES.cbar100);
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
      title: subMenu?.url ? <Link href={subMenu.url}>{subMenu.title}</Link> : subMenu?.title,
      menu: subMenu?.children
        ? {
            items: subMenu.children.map((child) => ({
              key: child.id.toString(),
              label: <Link href={child.url ?? '#'}>{child.title}</Link>,
            })),
          }
        : undefined,
    },
    {
      title: subMenu2?.url ? <Link href={subMenu2.url}>{subMenu2.title}</Link> : subMenu2?.title,
      menu: subMenu?.children
        ? {
            items: subMenu2?.children?.map((child) => ({
              key: child.id.toString(),
              label: <Link href={child.url ?? '#'}>{child.title}</Link>,
            })),
          }
        : undefined,
    },
    {
      title: titleMap['anniversaryStamp'],
    },
  ];

  return (
    <div className={`${styles['anniversaryStamp-container']} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles['anniversaryStamp-head']}>
        <h1 className={styles['title']}>{titleMap['anniversaryStamp']}</h1>
        <Print />
      </div>
      <div className={`${styles['anniversaryStamp-main']} print-area`}>
        <h2 className={styles.stampTitle}>{data.title}</h2>
        <Image src={data.image} alt="" className={styles.stampImg} />
      </div>
    </div>
  );
};

export default AnniversaryStamp;

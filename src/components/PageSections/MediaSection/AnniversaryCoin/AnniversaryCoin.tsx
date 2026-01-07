import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { getLocale } from 'next-intl/server';

import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import Print from '@/components/ui/Print/Print';
import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';
import { ROUTES } from '@/lib/routes';

import { AnniversaryCoinInterface } from './models';

import styles from './AnniversaryCoin.module.scss';

const AnniversaryCoin = async () => {
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL;

  // API-dən kontent (fetch ilə)
  const res = await fetch(`${baseUrl}/Media/anniversaryCoin`, {
    headers: { 'Accept-Language': locale },
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }

  const data = (await res.json()) as AnniversaryCoinInterface;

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
      title: titleMap['anniversaryCurrency'],
    },
  ];

  return (
    <div className={`${styles['anniversaryCoin-container']} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles['anniversaryCoin-head']}>
        <h1 className={styles['title']}>{titleMap['anniversaryCurrency']}</h1>
        <Print />
      </div>
      <div className={`${styles['anniversaryCoin-main']} print-area`}>
        <h2 className={styles.coinTitle}>{data.title}</h2>
        <div
          className={styles.description}
          dangerouslySetInnerHTML={{ __html: data.description }}
        />
        <Image src={data.image} alt="" className={styles.coinImg} />
      </div>
    </div>
  );
};

export default AnniversaryCoin;

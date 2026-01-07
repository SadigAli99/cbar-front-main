import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { getLocale } from 'next-intl/server';

import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import Print from '@/components/ui/Print/Print';
import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';
import { ROUTES } from '@/lib/routes';

import { CBAR105EventInterface } from './models';

import styles from './CBAR105Event.module.scss';

const CBAR105Event = async () => {
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL;

  // API-dən kontent (fetch ilə)
  const res = await fetch(`${baseUrl}/Media/cbar105Event`, {
    headers: { 'Accept-Language': locale },
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }

  const data = (await res.json()) as CBAR105EventInterface;

  const { asideMenuData } = await getHeaderData();

  const mediaModul = asideMenuData.find((item) => item.url === ROUTES.media);
  const subMenu = mediaModul?.children?.find((item) => item.url === ROUTES.mediaEvent);
  const subMenu2 = subMenu?.children?.find((item) => item.url === ROUTES.cbar105);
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
      title: titleMap['cbar105Event'],
    },
  ];
  return (
    <div className={`${styles['cbar105Event-container']} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles['cbar105Event-head']}>
        <h1 className={styles['title']}>{titleMap['cbar105Event']}</h1>
        <Print />
      </div>
      <div className={`${styles['cbar105Event-main']} print-area`}>
        <div
          className={styles['cbar105Event-content']}
          dangerouslySetInnerHTML={{ __html: data.text }}
        />
        {data.images && data.images.length > 0 && (
          <div className={styles.images}>
            {data.images.map((img) => (
              <div className={styles.imageItem} key={img.id}>
                <Image src={img.image} alt="" />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CBAR105Event;

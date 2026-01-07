import React from 'react';
import Link from 'next/link';
import { getLocale } from 'next-intl/server';

import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import Print from '@/components/ui/Print/Print';
import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';
import { getTranslations } from '@/lib/getTranslations';
import { ROUTES } from '@/lib/routes';

import { MediaRequestInterface } from './models';

import styles from './MediaRequest.module.scss';

const MediaRequest = async () => {
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL;

  // API-dən kontent (fetch ilə)
  const res = await fetch(`${baseUrl}/Media/request`, {
    headers: { 'Accept-Language': locale },
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }

  const data = (await res.json()) as MediaRequestInterface;

  const { asideMenuData } = await getHeaderData();

  const mediaModul = asideMenuData.find((item) => item.url === ROUTES.media);
  const translate = await getTranslations(locale);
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
      title: titleMap['mediaRequests'],
    },
  ];
  return (
    <div className={`${styles['mediaRequest-container']} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles['mediaRequest-head']}>
        <h1 className={styles['title']}>{titleMap['mediaRequests']}</h1>
        <Print />
      </div>
      <div className={`${styles['mediaRequest-main']} print-area`}>
        <div
          className={styles['mediaRequest-content']}
          dangerouslySetInnerHTML={{ __html: data.text }}
        />
        <div className={styles.requestMail}>
          <div className={styles.requestMailHead}>
            <img src="/icons/mailBlack.svg" alt="" />
            <h3>{translate.email}:</h3>
          </div>
          <a href={`mailto:${data.mail}`}>{data.mail}</a>
        </div>
        <div className={styles.requestPhone}>
          <div className={styles.requestPhoneHead}>
            <img src="/icons/phoneBlack.svg" alt="" />
            <h3>{translate.contact_number}:</h3>
          </div>
          <a href={`tel:${data.phone}`}>{data.phone}</a>
        </div>
      </div>
    </div>
  );
};

export default MediaRequest;

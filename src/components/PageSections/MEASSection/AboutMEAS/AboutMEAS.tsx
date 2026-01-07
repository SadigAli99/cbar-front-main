import React from 'react';
import Link from 'next/link';
import { getLocale } from 'next-intl/server';

import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import FileCard from '@/components/ui/FileCard/FileCard';
import MobileFileCards from '@/components/ui/MobileFileCard/MobileFileCards';
import Print from '@/components/ui/Print/Print';
import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';
import { ROUTES } from '@/lib/routes';

import { MEASAboutInterface } from './models';

import styles from './AboutMEAS.module.scss';

const AboutMEAS = async () => {
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL;

  // API-dən kontent (fetch ilə)
  const res = await fetch(`${baseUrl}/Meas/about`, {
    headers: { 'Accept-Language': locale },
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }

  const data = (await res.json()) as MEASAboutInterface;

  const { asideMenuData } = await getHeaderData();

  const measModul = asideMenuData.find((item) => item.url === ROUTES.meas);
  const titleMap = await buildTitleMap();
  // Breadcrumb üçün items
  const breadcrumbItems = [
    {
      title: <Link href="/">{titleMap['home']}</Link>,
    },
    {
      title: measModul?.url ? (
        <Link href={measModul.url}>{measModul.title}</Link>
      ) : (
        measModul?.title
      ),
      menu: measModul?.children
        ? {
            items: measModul.children.map((child) => ({
              key: child.id.toString(),
              label: <Link href={child.url ?? '#'}>{child.title}</Link>,
            })),
          }
        : undefined,
    },
    {
      title: titleMap['aboutMeas'],
    },
  ];

  return (
    <div className={`${styles.aboutMeasContainer} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles.aboutMeasHead}>
        <h1 className={styles.title}>{titleMap['aboutMeas']}</h1>
        <Print />
      </div>
      <div className={`${styles.aboutMeasMain} print-area`}>
        <div className={styles.aboutMeasContent} dangerouslySetInnerHTML={{ __html: data.text }} />
        {data.files && data?.files.length > 0 && (
          <div className={styles['aboutMeas-files']}>
            <div className={styles['files']}>
              {data.files.map((file) => (
                <FileCard fileData={file} key={file.id} />
              ))}
            </div>
            <MobileFileCards data={data?.files} />
          </div>
        )}
      </div>
    </div>
  );
};

export default AboutMEAS;

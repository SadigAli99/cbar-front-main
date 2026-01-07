import React from 'react';
import Link from 'next/link';
import { getLocale } from 'next-intl/server';

import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import Print from '@/components/ui/Print/Print';
import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';
import { ROUTES } from '@/lib/routes';

import { CareerContentInterface } from './models';

import styles from './CareerPage.module.scss';

const CareerPage: React.FC = async () => {
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL;

  // API-dən kontent (fetch ilə)
  const res = await fetch(`${baseUrl}/Career/content`, {
    headers: { 'Accept-Language': locale },
    cache: 'no-store', // hər dəfə API-yə getsin (istəsən revalidate də qoya bilərsən)
  });

  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }
  const data = (await res.json()) as CareerContentInterface;

  // Menyu dataları (SSR)
  const { asideMenuData } = await getHeaderData();

  const careerModul = asideMenuData.find((item) => item.url === ROUTES.career);
  const titleMap = await buildTitleMap();
  // Breadcrumb üçün items
  const breadcrumbItems = [
    {
      title: <Link href="/">{titleMap['home']}</Link>,
    },
    {
      title: careerModul?.url ? (
        <Link href={careerModul.url}>{careerModul.title}</Link>
      ) : (
        careerModul?.title
      ),
      menu: careerModul?.children
        ? {
            items: careerModul.children.map((child) => ({
              key: child.id.toString(),
              label: <Link href={child.url ?? '#'}>{child.title}</Link>,
            })),
          }
        : undefined,
    },
    {
      title: titleMap['careerCentralBank'],
    },
  ];
  return (
    <div className={`${styles.careerContainer} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles.careerHead}>
        <h1 className={styles.title}>{titleMap['careerCentralBank']}</h1>
        <Print />
      </div>
      <div
        className={`${styles.careerContent} print-area`}
        dangerouslySetInnerHTML={{ __html: data.text }}
      />
    </div>
  );
};

export default CareerPage;

import React from 'react';
import Link from 'next/link';
import { getLocale } from 'next-intl/server';

import InnerLink from '@/components/Features/FinancialLiteracyComponents/InnerLink/InnerLink';
import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import Print from '@/components/ui/Print/Print';
import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';
import { ROUTES } from '@/lib/routes';

import { FinancialLiteracyInterface } from './models';

import styles from './FinancialLiteracy.module.scss';

const FinancialLiteracy: React.FC = async () => {
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL;

  // API-dən kontent (fetch ilə)
  const res = await fetch(`${baseUrl}/FinancialLiteracy/content`, {
    headers: { 'Accept-Language': locale },
    cache: 'no-store', // hər dəfə API-yə getsin (istəsən revalidate də qoya bilərsən)
  });

  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }

  const data = (await res.json()) as FinancialLiteracyInterface;
  // Menyu dataları (SSR)
  const { asideMenuData } = await getHeaderData();

  const financialLiteracyModul = asideMenuData.find(
    (item) => item.url === ROUTES.financialLiteracy,
  );
  const titleMap = await buildTitleMap();
  // Breadcrumb üçün items
  const breadcrumbItems = [
    {
      title: <Link href="/">{titleMap['home']}</Link>,
    },
    {
      title: financialLiteracyModul?.url ? (
        <Link href={financialLiteracyModul.url}>{financialLiteracyModul.title}</Link>
      ) : (
        financialLiteracyModul?.title
      ),
      menu: financialLiteracyModul?.children
        ? {
            items: financialLiteracyModul.children.map((child) => ({
              key: child.id.toString(),
              label: <Link href={child.url ?? '#'}>{child.title}</Link>,
            })),
          }
        : undefined,
    },
    {
      title: titleMap['genInforFinancialLiteracy'],
    },
  ];
  return (
    <div className={`${styles.financialLiteracyContainer} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles.financialLiteracyHead}>
        <h1 className={styles.title}>{titleMap['genInforFinancialLiteracy']}</h1>
        <Print />
      </div>
      <div className={`${styles.financialLiteracyMain} print-area`}>
        <div className={styles.content} dangerouslySetInnerHTML={{ __html: data.text }} />

        <div
          className={styles.financialLiteracyVideo}
          dangerouslySetInnerHTML={{ __html: data.video }}
        />

        <div className={styles.innerLinks}>
          {data.eventInnerLink && <InnerLink linkData={data.eventInnerLink} url="events" />}
          {data.portalInnerLink && (
            <InnerLink linkData={data.portalInnerLink} url="financial-literacy-portal" />
          )}
          {data.platformInnerLink && (
            <InnerLink linkData={data.platformInnerLink} url="virtual-education-platform" />
          )}
          {data.infoSearchSystemInnerLink && (
            <InnerLink linkData={data.infoSearchSystemInnerLink} url="information-search-system" />
          )}
        </div>
      </div>
    </div>
  );
};

export default FinancialLiteracy;

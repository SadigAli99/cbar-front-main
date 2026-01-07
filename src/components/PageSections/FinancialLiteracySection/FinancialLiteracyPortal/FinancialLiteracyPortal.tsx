import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { getLocale } from 'next-intl/server';

import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import Print from '@/components/ui/Print/Print';
import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';
import { ROUTES } from '@/lib/routes';

import type { GeneralFinancialLiteracy } from '../models';

import styles from './FinancialLiteracyPortal.module.scss';

const FinancialLiteracyPortal: React.FC = async () => {
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL;

  // API-dən kontent (fetch ilə)
  const res = await fetch(`${baseUrl}/FinancialLiteracy/portal`, {
    headers: { 'Accept-Language': locale },
    cache: 'no-store', // hər dəfə API-yə getsin (istəsən revalidate də qoya bilərsən)
  });

  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }

  const data = (await res.json()) as GeneralFinancialLiteracy;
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
      title: titleMap['financialLiteracyPortal'],
    },
  ];
  return (
    <div className={`${styles.financialLiteracyPortalContainer} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles.financialLiteracyPortalHead}>
        <h1 className={styles.title}>{titleMap['financialLiteracyPortal']}</h1>
        <Print />
      </div>
      <div className={`${styles.financialLiteracyPortalMain} print-area`}>
        <div className={styles.content} dangerouslySetInnerHTML={{ __html: data.text }} />

        {!!data.images?.length && (
          <div className={styles.portalImages}>
            {data.images.map((portalImg) => (
              <div className={styles.portalImage} key={portalImg.id}>
                <Image src={portalImg.image} alt="" width={288} height={220} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default FinancialLiteracyPortal;

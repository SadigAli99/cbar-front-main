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

import styles from './FinancialInfoSearchSystem.module.scss';

const FinancialInfoSearchSystem: React.FC = async () => {
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL;

  // API-dən kontent (fetch ilə)
  const res = await fetch(`${baseUrl}/FinancialLiteracy/search-system`, {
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
      title: titleMap['financialInfoSearchSystem'],
    },
  ];
  return (
    <div className={`${styles.infoSearchSystemContainer} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles.infoSearchSystemHead}>
        <h1 className={styles.title}>{titleMap['financialInfoSearchSystem']}</h1>
        <Print />
      </div>
      <div className={`${styles.infoSearchSystemMain} print-area`}>
        <div className={styles.content} dangerouslySetInnerHTML={{ __html: data.text }} />

        {!!data.images?.length && (
          <div className={styles.infoSearchSystemImages}>
            {data.images.map((portalImg) => (
              <div className={styles.systemImage} key={portalImg.id}>
                <Image src={portalImg.image} alt="" width={392} height={220} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default FinancialInfoSearchSystem;

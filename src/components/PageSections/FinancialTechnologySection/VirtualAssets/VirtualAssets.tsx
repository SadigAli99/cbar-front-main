import React from 'react';
import Link from 'next/link';
import { getLocale } from 'next-intl/server';

import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import Print from '@/components/ui/Print/Print';
import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';
import { ROUTES } from '@/lib/routes';

import { GeneralFinancialTechnologiesInterface } from '../models';

import styles from './VirtualAssets.module.scss';

const VirtualAssets: React.FC = async () => {
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL;

  // API-dən kontent (fetch ilə)
  const res = await fetch(`${baseUrl}/FinancialTechnology/virtual-asset`, {
    headers: { 'Accept-Language': locale },
    cache: 'no-store', // hər dəfə API-yə getsin (istəsən revalidate də qoya bilərsən)
  });

  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }

  const data = (await res.json()) as GeneralFinancialTechnologiesInterface;
  // Menyu dataları (SSR)
  const { asideMenuData } = await getHeaderData();

  const financialTechnologiesModul = asideMenuData.find(
    (item) => item.url === ROUTES.financialTechnologies,
  );
  const titleMap = await buildTitleMap();
  // Breadcrumb üçün items
  const breadcrumbItems = [
    {
      title: <Link href="/">{titleMap['home']}</Link>,
    },
    {
      title: financialTechnologiesModul?.url ? (
        <Link href={financialTechnologiesModul.url}>{financialTechnologiesModul.title}</Link>
      ) : (
        financialTechnologiesModul?.title
      ),
      menu: financialTechnologiesModul?.children
        ? {
            items: financialTechnologiesModul.children.map((child) => ({
              key: child.id.toString(),
              label: <Link href={child.url ?? '#'}>{child.title}</Link>,
            })),
          }
        : undefined,
    },
    {
      title: titleMap['virtualAssets'],
    },
  ];

  return (
    <div className={`${styles.virtualAssetsContainer} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles.virtualAssetsHead}>
        <h1 className={styles.title}>{titleMap['virtualAssets']}</h1>
        <Print />
      </div>
      <div
        className={`${styles.content} print-area`}
        dangerouslySetInnerHTML={{ __html: data.text }}
      />
    </div>
  );
};

export default VirtualAssets;

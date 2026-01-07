import React from 'react';
import Link from 'next/link';
import { getLocale } from 'next-intl/server';

import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import FileCard from '@/components/ui/FileCard/FileCard';
import { FileCardInterface } from '@/components/ui/FileCard/models';
import MobileFileCards from '@/components/ui/MobileFileCard/MobileFileCards';
import Print from '@/components/ui/Print/Print';
import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';
import { ROUTES } from '@/lib/routes';

import styles from './InternationalCooperationInitiatives.module.scss';

const InternationalCooperationInitiatives = async () => {
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL;

  // API-dən kontent (fetch ilə)
  const res = await fetch(`${baseUrl}/FinancialStability/international-cooperation`, {
    headers: { 'Accept-Language': locale },
    cache: 'no-store', // hər dəfə API-yə getsin (istəsən revalidate də qoya bilərsən)
  });

  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }

  const data = (await res.json()) as FileCardInterface[];
  // Menyu dataları (SSR)
  const { navbarLinksData } = await getHeaderData();

  const financialStabilityModul = navbarLinksData.find(
    (item) => item.url === ROUTES.financialStability,
  );
  const subMenu = financialStabilityModul?.children?.find(
    (item) => item.url === ROUTES.roadmapSustainableFinance,
  );
  const titleMap = await buildTitleMap();
  // Breadcrumb üçün items
  const breadcrumbItems = [
    {
      title: <Link href="/">{titleMap['home']}</Link>,
    },
    {
      title: financialStabilityModul?.url ? (
        <Link href={financialStabilityModul.url}>{financialStabilityModul.title}</Link>
      ) : (
        financialStabilityModul?.title
      ),
      menu: financialStabilityModul?.children
        ? {
            items: financialStabilityModul.children.map((child) => ({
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
      title: titleMap['internationalCooperationInitiatives'],
    },
  ];
  return (
    <div className={`${styles.cooperationInitiativesContainer} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles.cooperationInitiativesHead}>
        <h1 className={styles.title}>{titleMap['internationalCooperationInitiatives']}</h1>
        <Print />
      </div>
      {data && data.length > 0 && (
        <div className={`${styles.cooperationInitiativesFiles} print-area`}>
          <div className={styles.files}>
            {data.map((fileItem) => (
              <FileCard fileData={fileItem} key={fileItem.id} />
            ))}
          </div>
          <MobileFileCards data={data} />
        </div>
      )}
    </div>
  );
};

export default InternationalCooperationInitiatives;

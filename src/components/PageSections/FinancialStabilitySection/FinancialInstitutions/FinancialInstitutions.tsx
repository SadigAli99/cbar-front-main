import React from 'react';
import Link from 'next/link';
import { getLocale } from 'next-intl/server';

import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import Print from '@/components/ui/Print/Print';
import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';
import { ROUTES } from '@/lib/routes';

import { FinancialStabilityInterface } from '../FinancialStability/models';

import styles from './FinancialInstitutions.module.scss';

const FinancialInstitutions = async () => {
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL;

  // API-dən kontent (fetch ilə)
  const res = await fetch(`${baseUrl}/FinancialStability/institution`, {
    headers: { 'Accept-Language': locale },
    cache: 'no-store', // hər dəfə API-yə getsin (istəsən revalidate də qoya bilərsən)
  });

  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }

  const data = (await res.json()) as FinancialStabilityInterface;

  // Menyu dataları (SSR)
  const { navbarLinksData } = await getHeaderData();

  const financialStabilityModul = navbarLinksData.find(
    (item) => item.url === ROUTES.financialStability,
  );
  const subMenu = financialStabilityModul?.children?.find(
    (item) => item.url === ROUTES.macroprudentialPolicyFramework,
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
      title: titleMap['financialInstitutions'],
    },
  ];
  return (
    <div className={`${styles.financialInstitutContainer} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles.financialInstitutHead}>
        <h1 className={styles.title}>{titleMap['financialInstitutions']}</h1>
        <Print />
      </div>
      <div
        className={`${styles.financialInstitutContent} print-area`}
        dangerouslySetInnerHTML={{ __html: data.text }}
      />
    </div>
  );
};

export default FinancialInstitutions;

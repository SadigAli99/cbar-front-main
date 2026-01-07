import React from 'react';
import Link from 'next/link';
import { getLocale } from 'next-intl/server';

import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import Print from '@/components/ui/Print/Print';
import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';
import { ROUTES } from '@/lib/routes';

import { GeneralInternationalCooperationInterface } from '../models';

import styles from './WithOrganizations.module.scss';

const WithOrganizations = async () => {
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL;

  // API-dən kontent (fetch ilə)
  const res = await fetch(
    `${baseUrl}/InternationalCooperation/international-financial-organization`,
    {
      headers: { 'Accept-Language': locale },
      cache: 'no-store', // hər dəfə API-yə getsin (istəsən revalidate də qoya bilərsən)
    },
  );

  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }

  const data = (await res.json()) as GeneralInternationalCooperationInterface;
  // Menyu dataları (SSR)
  const { asideMenuData } = await getHeaderData();

  const internationalCooperationModul = asideMenuData.find(
    (item) => item.url === ROUTES.internationalCooperation,
  );
  const titleMap = await buildTitleMap();
  // Breadcrumb üçün items
  const breadcrumbItems = [
    {
      title: <Link href="/">{titleMap['home']}</Link>,
    },
    {
      title: internationalCooperationModul?.url ? (
        <Link href={internationalCooperationModul.url}>{internationalCooperationModul.title}</Link>
      ) : (
        internationalCooperationModul?.title
      ),
      menu: internationalCooperationModul?.children
        ? {
            items: internationalCooperationModul.children.map((child) => ({
              key: child.id.toString(),
              label: <Link href={child.url ?? '#'}>{child.title}</Link>,
            })),
          }
        : undefined,
    },
    {
      title: titleMap['internationalOrganizations'],
    },
  ];
  return (
    <div className={`${styles.withOrganizationsContainer} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles.withOrganizationsHead}>
        <h1 className={styles.title}>{titleMap['internationalOrganizations']}</h1>
        <Print />
      </div>
      <div
        className={`${styles.content} print-area`}
        dangerouslySetInnerHTML={{ __html: data.text }}
      />
    </div>
  );
};

export default WithOrganizations;

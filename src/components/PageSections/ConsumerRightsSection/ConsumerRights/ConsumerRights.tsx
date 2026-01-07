import React from 'react';
import Link from 'next/link';
import { getLocale } from 'next-intl/server';

import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import Print from '@/components/ui/Print/Print';
import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';
import { ROUTES } from '@/lib/routes';

import { ConsumerRigtsInterface } from './models';

import styles from './ConsumerRights.module.scss';

const ConsumerRights = async () => {
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL;

  // API-dən kontent (fetch ilə)
  const res = await fetch(`${baseUrl}/ConsumerRights/consumerInvestorRights`, {
    headers: { 'Accept-Language': locale },
    cache: 'no-store', // hər dəfə API-yə getsin (istəsən revalidate də qoya bilərsən)
  });

  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }

  const data = (await res.json()) as ConsumerRigtsInterface;
  // Menyu dataları (SSR)
  const { asideMenuData } = await getHeaderData();

  const consumerRightsModul = asideMenuData.find((item) => item.url === ROUTES.consumerRights);
  const titleMap = await buildTitleMap();
  // Breadcrumb üçün items
  const breadcrumbItems = [
    {
      title: <Link href="/">{titleMap['home']}</Link>,
    },
    {
      title: consumerRightsModul?.url ? (
        <Link href={consumerRightsModul.url}>{consumerRightsModul.title}</Link>
      ) : (
        consumerRightsModul?.title
      ),
      menu: consumerRightsModul?.children
        ? {
            items: consumerRightsModul.children.map((child) => ({
              key: child.id.toString(),
              label: <Link href={child.url ?? '#'}>{child.title}</Link>,
            })),
          }
        : undefined,
    },
    {
      title: titleMap['consumerRights'],
    },
  ];
  return (
    <div className={`${styles['consumerRights-container']} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles['consumerRights-head']}>
        <h1 className={styles.title}>{titleMap['consumerRights']}</h1>
        <Print />
      </div>
      <div dangerouslySetInnerHTML={{ __html: data.text }} />
    </div>
  );
};

export default ConsumerRights;

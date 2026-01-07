import React from 'react';
import Link from 'next/link';
import { getLocale } from 'next-intl/server';

import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import Print from '@/components/ui/Print/Print';
import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';
import { ROUTES } from '@/lib/routes';

import { MonetaryPolicyPageInterface } from './models';

import styles from './MonetaryPolicyPage.module.scss';

const MonetaryPolicyPage = async () => {
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL;

  // API-dən kontent (fetch ilə)
  const res = await fetch(`${baseUrl}/MonetaryPolicy/text`, {
    headers: { 'Accept-Language': locale },
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }

  const data = (await res.json()) as MonetaryPolicyPageInterface;
  const { navbarLinksData } = await getHeaderData();

  const monetaryPolicyModul = navbarLinksData.find((item) => item.url === ROUTES.monetaryPolicy);
  const titleMap = await buildTitleMap();
  // Breadcrumb üçün items
  const breadcrumbItems = [
    {
      title: <Link href="/">{titleMap['home']}</Link>,
    },
    {
      title: monetaryPolicyModul?.url ? (
        <Link href={monetaryPolicyModul.url}>{monetaryPolicyModul.title}</Link>
      ) : (
        monetaryPolicyModul?.title
      ),
      menu: monetaryPolicyModul?.children
        ? {
            items: monetaryPolicyModul.children.map((child) => ({
              key: child.id.toString(),
              label: <Link href={child.url ?? '#'}>{child.title}</Link>,
            })),
          }
        : undefined,
    },
    {
      title: titleMap['monetaryPolicy'],
    },
  ];
  return (
    <div className={`${styles.monetaryPolicyContainer} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles.monetaryPolicyHead}>
        <h1 className={styles.title}>{titleMap['monetaryPolicy']}</h1>
        <Print />
      </div>
      <div
        className={`${styles.monetaryPolicyContent} print-area`}
        dangerouslySetInnerHTML={{ __html: data.text }}
      />
    </div>
  );
};

export default MonetaryPolicyPage;

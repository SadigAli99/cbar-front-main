import React from 'react';
import Link from 'next/link';
import { getLocale } from 'next-intl/server';

import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import FileCard from '@/components/ui/FileCard/FileCard';
import Print from '@/components/ui/Print/Print';
import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';
import { ROUTES } from '@/lib/routes';

import { ForecastingPolicyInterface } from './models';

import styles from './ForecastingPolicy.module.scss';

const ForecastingPolicy = async () => {
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL;

  // API-dən kontent (fetch ilə)
  const res = await fetch(`${baseUrl}/MonetaryPolicy/policy-analysis`, {
    headers: { 'Accept-Language': locale },
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }

  const data = (await res.json()) as ForecastingPolicyInterface;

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
      title: titleMap['forecastingPolicyAnalysisSystem'],
    },
  ];
  return (
    <div className={`${styles.forecastingPolicyContainer} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles.forecastingPolicyHead}>
        <h1 className={styles.title}>{titleMap['forecastingPolicyAnalysisSystem']}</h1>
        <Print />
      </div>
      <div className={`${styles.forecastingPolicyMain} print-area`}>
        <div
          className={styles.forecastingPolicyContent}
          dangerouslySetInnerHTML={{ __html: data.text }}
        />
        <div className={styles.files}>
          {data.files &&
            data.files.length > 0 &&
            data.files.map((file) => <FileCard fileData={file} key={file.id} />)}
        </div>
      </div>
    </div>
  );
};

export default ForecastingPolicy;

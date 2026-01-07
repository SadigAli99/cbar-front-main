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

import styles from './MonetaryPolicyInstruments.module.scss';

const MonetaryPolicyInstruments = async () => {
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL;

  // API-dən kontent (fetch ilə)
  const res = await fetch(`${baseUrl}/MonetaryPolicy/instruments`, {
    headers: { 'Accept-Language': locale },
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }

  const data = (await res.json()) as FileCardInterface[];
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
      title: titleMap['monetaryPolicyTools'],
    },
  ];
  return (
    <div className={`${styles.monetaryPolicyInstrumentsContainer} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles.monetaryPolicyInstrumentsHead}>
        <h1 className={styles.title}>{titleMap['monetaryPolicyTools']}</h1>
        <Print />
      </div>
      {data && data.length > 0 && (
        <div className={`${styles.monetaryPolicyInstrumentsFiles} print-area`}>
          <div className={styles.files}>
            {data.map((file) => (
              <FileCard fileData={file} key={file.id} />
            ))}
          </div>
          <div className={styles.mobileFiles}>
            <MobileFileCards data={data} />
          </div>
        </div>
      )}
    </div>
  );
};

export default MonetaryPolicyInstruments;

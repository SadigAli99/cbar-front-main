import React from 'react';
import Link from 'next/link';
import { getLocale } from 'next-intl/server';

import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import FileCard from '@/components/ui/FileCard/FileCard';
import MobileFileCards from '@/components/ui/MobileFileCard/MobileFileCards';
import Print from '@/components/ui/Print/Print';
import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';
import { ROUTES } from '@/lib/routes';

import { OpenBankingInterface } from './models';

import styles from './OpenBanking.module.scss';

const OpenBanking: React.FC = async () => {
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL;

  // API-dən kontent (fetch ilə)
  const res = await fetch(`${baseUrl}/FinancialTechnology/open-banking`, {
    headers: { 'Accept-Language': locale },
    cache: 'no-store', // hər dəfə API-yə getsin (istəsən revalidate də qoya bilərsən)
  });

  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }

  const data = (await res.json()) as OpenBankingInterface;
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
      title: titleMap['openBanking'],
    },
  ];
  return (
    <div className={`${styles.openBankingContainer} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles.openBankingHead}>
        <h1 className={styles.title}>{titleMap['openBanking']}</h1>
        <Print />
      </div>
      <div className={`${styles.openBankingMain} print-area`}>
        <div className={styles.content} dangerouslySetInnerHTML={{ __html: data.text }} />

        {!!data.files?.length && (
          <>
            <div className={styles.files}>
              {data.files.map((file) => (
                <FileCard fileData={file} key={file.id} />
              ))}
            </div>
            <div className={styles.mobileFiles}>
              <MobileFileCards data={data.files} />
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default OpenBanking;

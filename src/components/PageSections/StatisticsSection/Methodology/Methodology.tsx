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

import styles from './Methodology.module.scss';

const Methodology: React.FC = async () => {
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL;

  const res = await fetch(`${baseUrl}/Statistical/methodology`, {
    headers: { 'Accept-Language': locale },
    cache: 'no-cache',
  });

  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }

  const data = (await res.json()) as FileCardInterface[];

  // Menyu dataları (SSR)
  const { headerLinksData } = await getHeaderData();

  const statisticModul = headerLinksData.find((item) => item.url === ROUTES.statistics);
  const titleMap = await buildTitleMap();
  // Breadcrumb üçün items
  const breadcrumbItems = [
    {
      title: <Link href="/">{titleMap['home']}</Link>,
    },
    {
      title: statisticModul?.url ? (
        <Link href={statisticModul.url}>{statisticModul.title}</Link>
      ) : (
        statisticModul?.title
      ),
      menu: statisticModul?.children
        ? {
            items: statisticModul.children.map((child) => ({
              key: child.id.toString(),
              label: <Link href={child.url ?? '#'}>{child.title}</Link>,
            })),
          }
        : undefined,
    },
    {
      title: titleMap['statisticsMethodology'], // API-dən gələn başlıq
    },
  ];
  return (
    <div className={`${styles['methodology-container']} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />

      <div className={styles['methodology-head']}>
        <h1 className={styles['title']}>{titleMap['statisticsMethodology']}</h1>
        <Print />
      </div>

      {data && data.length > 0 && (
        <div className={`${styles['methodology-files']} print-area`}>
          <div className={styles['files']}>
            {data.map((fileItem) => (
              <FileCard key={fileItem.id} fileData={fileItem} />
            ))}
          </div>
          <div className={styles['mobile-filecard-slide']}>
            <MobileFileCards data={data} />
          </div>
        </div>
      )}
    </div>
  );
};

export default Methodology;

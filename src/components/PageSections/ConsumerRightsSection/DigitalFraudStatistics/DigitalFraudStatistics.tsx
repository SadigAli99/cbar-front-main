import React from 'react';
import Link from 'next/link';
import { getLocale } from 'next-intl/server';

import Accordion from '@/components/ui/Accordion/Accordion';
import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import FileCard from '@/components/ui/FileCard/FileCard';
import MobileFileCards from '@/components/ui/MobileFileCard/MobileFileCards';
import Print from '@/components/ui/Print/Print';
import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';
import { ROUTES } from '@/lib/routes';

import { DigitalFraudStatisticsInterface } from './models';

import styles from './DigitalFraudStatistics.module.scss';

const DigitalFraudStatistics = async () => {
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL;

  // API-dən kontent (fetch ilə)
  const res = await fetch(`${baseUrl}/ConsumerRights/fraudstatistics`, {
    headers: { 'Accept-Language': locale },
    cache: 'no-store', // hər dəfə API-yə getsin (istəsən revalidate də qoya bilərsən)
  });

  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }

  const data = (await res.json()) as DigitalFraudStatisticsInterface;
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
      title: titleMap['digitalFraudStatistics'],
    },
  ];
  return (
    <div className={`${styles['fraudStatistics-container']} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles['fraudStatistics-head']}>
        <h1 className={styles['title']}>{titleMap['digitalFraudStatistics']}</h1>
        <Print />
      </div>
      <div className={`${styles['fraudStatistics-main']} print-area`}>
        <div
          className={styles['fraudStatistics-content']}
          dangerouslySetInnerHTML={{ __html: data.description }}
        />
        {data.statistics && data.statistics.length > 0 && (
          <div className={styles.accordions}>
            {data.statistics.map((statistics) =>
              statistics.files && statistics.files.length > 0 ? (
                <Accordion key={statistics.id} title={statistics.title}>
                  <div className={styles['fraudStatistics-files']}>
                    <div className={styles['files']}>
                      {statistics.files.map((file) => (
                        <FileCard fileData={file} key={file.id} />
                      ))}
                    </div>
                    <MobileFileCards data={statistics.files} />
                  </div>
                </Accordion>
              ) : null,
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default DigitalFraudStatistics;

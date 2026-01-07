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

import { InsuranceStatisticsInterface } from './models';

import styles from './Insurance.module.scss';

const Insurance: React.FC = async () => {
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL;

  const res = await fetch(`${baseUrl}/Statistical/insurance`, {
    headers: { 'Accept-Language': locale },
    cache: 'no-cache',
  });

  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }

  const data = (await res.json()) as InsuranceStatisticsInterface[];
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
    ...(statisticModul?.children
      ?.filter((item) => item.children)
      .map((item) => ({
        title: item.title,
        menu: {
          items: item.children!.map((child) => ({
            key: child.id.toString(),
            label: <Link href={child.url ?? '#'}>{child.title}</Link>,
          })),
        },
      })) ?? []),
    {
      title: titleMap['statisticsInsurance'],
    },
  ];
  return (
    <div className={`${styles['insuranceStatistics-container']} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />

      <div className={styles['insuranceStatistics-head']}>
        <h1 className={styles['title']}>{titleMap['statisticsInsurance']}</h1>
        <Print />
      </div>

      {data && data.length > 0 && (
        <div className={`${styles['insurance-categories']} print-area`}>
          {data.map((item) => (
            <div className={styles['category']} key={item.id}>
              <h2 className={styles['categoryTitle']}>{item.title}</h2>

              {item.filesData && item.filesData.length > 0 && (
                <div className={styles['accordion-list']}>
                  {item.filesData.map((acc) => (
                    <Accordion title={acc.title} key={acc.id}>
                      {acc.files && acc.files.length > 0 && (
                        <>
                          <div className={styles['files']}>
                            {acc.files.map((file) => (
                              <FileCard key={file.id} fileData={file} />
                            ))}
                          </div>
                          <MobileFileCards data={acc.files} />
                        </>
                      )}
                    </Accordion>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Insurance;

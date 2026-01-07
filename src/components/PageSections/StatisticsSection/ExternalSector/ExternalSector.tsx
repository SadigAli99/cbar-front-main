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

import type { BaseStatisticInterface } from '../GeneralStatisticsModels';

import styles from './ExternalSector.module.scss';

const ExternalSector: React.FC = async () => {
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL;

  const res = await fetch(`${baseUrl}/Statistical/external-sector`, {
    headers: { 'Accept-Language': locale },
    cache: 'no-cache',
  });

  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }

  const externalData = (await res.json()) as BaseStatisticInterface[];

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
      title: titleMap['externalStatistics'], // API-dən gələn başlıq
    },
  ];
  return (
    <>
      <div className={`${styles['externalSector-container']} p-lr`}>
        <BreadcrumbWrapper menu={breadcrumbItems} />

        <div className={styles['externalSector-head']}>
          <h1 className="title">{titleMap['externalStatistics']}</h1>
          <Print />
        </div>
        {externalData && externalData.length > 0 && (
          <div className={`${styles['accordion-list']} print-area`}>
            {externalData.map((acc) => (
              <Accordion key={acc.id} title={acc.title}>
                {acc.files && acc.files.length > 0 && (
                  <>
                    <div className={styles['files']}>
                      {acc.files.map((file) => (
                        <FileCard fileData={file} key={file.id} />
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
    </>
  );
};

export default ExternalSector;

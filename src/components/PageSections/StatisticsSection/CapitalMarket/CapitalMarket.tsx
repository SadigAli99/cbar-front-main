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

import type { CapitalMarketInterface } from './models';

import styles from './CapitalMarket.module.scss';

const CapitalMarket: React.FC = async () => {
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL;

  const res = await fetch(`${baseUrl}/Statistical/capital-market`, {
    headers: { 'Accept-Language': locale },
    cache: 'no-cache',
  });

  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }

  const data = (await res.json()) as CapitalMarketInterface;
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
      title: titleMap['statisticsCapitalMarket'],
    },
  ];
  return (
    <div className={`${styles['capitalMarket-container']} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />

      <div className={styles['capitalMarket-head']}>
        <h1 className={styles['title']}>{titleMap['statisticsCapitalMarket']}</h1>
        <Print />
      </div>
      <div className={`${styles['capitalMarket-main']} print-area`}>
        {data.files && data.files.length > 0 && (
          <>
            <div className={styles['top-files']}>
              {data.files.map((file) => (
                <FileCard fileData={file} key={file.id} />
              ))}
            </div>
            <div className={styles['mobile-top-files']}>
              <MobileFileCards data={data.files} />
            </div>
          </>
        )}
        {data.filesData && data.filesData.length > 0 && (
          <div className={styles['accordion-list']}>
            {data.filesData.map((item) => (
              <Accordion key={item.id} title={item.title}>
                {item.files && item.files.length > 0 && (
                  <>
                    <div className={styles['files']}>
                      {item.files.map((file) => (
                        <FileCard fileData={file} key={file.id} />
                      ))}
                    </div>
                    <MobileFileCards data={item.files} />
                  </>
                )}
              </Accordion>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CapitalMarket;

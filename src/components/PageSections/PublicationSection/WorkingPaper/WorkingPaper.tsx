import React from 'react';
import Link from 'next/link';
import { getLocale } from 'next-intl/server';

import WorkingPaperItem from '@/components/Features/PublicationComponents/WorkingPaperItem/WorkingPaperItem';
import Accordion from '@/components/ui/Accordion/Accordion';
import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import Print from '@/components/ui/Print/Print';
import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';
import { ROUTES } from '@/lib/routes';

import { WorkingPaperInterface } from './models';

import styles from './WorkingPaper.module.scss';

const WorkingPaper: React.FC = async () => {
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL;

  const res = await fetch(`${baseUrl}/Publication/staff-article`, {
    headers: { 'Accept-Language': locale },
    cache: 'no-cache',
  });

  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }

  const data = (await res.json()) as WorkingPaperInterface;
  // Menyu dataları (SSR)
  const { headerLinksData } = await getHeaderData();

  const publicationsModul = headerLinksData.find(
    (item) => item.url === ROUTES.publicationsResearches,
  );
  const titleMap = await buildTitleMap();
  // Breadcrumb üçün items
  const breadcrumbItems = [
    {
      title: <Link href="/">{titleMap['home']}</Link>,
    },
    {
      title: publicationsModul?.url ? (
        <Link href={publicationsModul.url}>{publicationsModul.title}</Link>
      ) : (
        publicationsModul?.title
      ),
      menu: publicationsModul?.children
        ? {
            items: publicationsModul.children.map((child) => ({
              key: child.id.toString(),
              label: <Link href={child.url ?? '#'}>{child.title}</Link>,
            })),
          }
        : undefined,
    },
    {
      title: titleMap['workingPaperSeries'], // API-dən gələn başlıq
    },
  ];
  return (
    <div className={`${styles['workingPaper-container']} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles['workingPaper-head']}>
        <h1 className={styles['title']}>{titleMap['workingPaperSeries']}</h1>
        <Print />
      </div>
      <div className={`${styles['workingPaper-main']} print-area`}>
        <div
          className={styles['workingPaper-content']}
          dangerouslySetInnerHTML={{ __html: data.text }}
        />
        {data.papers && data.papers.length > 0 && (
          <div className={styles['accordion-list']}>
            {data.papers.map((acc) => (
              <Accordion key={acc.id} title={acc.title}>
                <WorkingPaperItem item={acc.articles} key={acc.id} />
              </Accordion>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default WorkingPaper;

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

import styles from './SupervisionConcept.module.scss';

const SupervisionConcept: React.FC = async () => {
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL;

  const res = await fetch(`${baseUrl}/Publication/risk-supervision-cbar`, {
    headers: { 'Accept-Language': locale },
    cache: 'no-cache',
  });

  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }

  const data = (await res.json()) as FileCardInterface[];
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
      title: titleMap['riskBasedSupervisionCbar'], // API-dən gələn başlıq
    },
  ];
  return (
    <div className={`${styles['supervisionConcept-container']} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles['supervisionConcept-head']}>
        <h1 className={styles['title']}>{titleMap['riskBasedSupervisionCbar']}</h1>
        <Print />
      </div>

      {data && data.length > 0 && (
        <div className={`${styles['supervisionConcept-files']} print-area`}>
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

export default SupervisionConcept;

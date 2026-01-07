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

import { EconometicModelsInterface } from './models';

import styles from './EconometicModels.module.scss';

const EconometicModels: React.FC = async () => {
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL;

  const res = await fetch(`${baseUrl}/Publication/econometric-model`, {
    headers: { 'Accept-Language': locale },
    cache: 'no-cache',
  });

  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }

  const data = (await res.json()) as EconometicModelsInterface;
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
      title: titleMap['econometricModels'], // API-dən gələn başlıq
    },
  ];
  return (
    <div className={`${styles['econometicModels-container']} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles['econometicModels-head']}>
        <h1 className={styles['title']}> {titleMap['econometricModels']}</h1>
        <Print />
      </div>
      <div className={`${styles['econometicModels-main']} print-area`}>
        <div
          className={styles['econometicModels-content']}
          dangerouslySetInnerHTML={{ __html: data.text }}
        />

        {!!data.files?.length && (
          <>
            <div className={styles['files']}>
              {data.files.map((fileItem) => (
                <FileCard key={fileItem.id} fileData={fileItem} />
              ))}
            </div>
            <div className={styles['mobile-filecard-slide']}>
              <MobileFileCards data={data.files} />
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default EconometicModels;

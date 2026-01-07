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

import { ArticleDetailInterface } from './models';

import styles from './ArticleDetail.module.scss';

const ArticleDetail: React.FC<{ slug: string }> = async ({ slug }) => {
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL;

  // API fetch
  const res = await fetch(`${baseUrl}/Publication/staff-article-detail/${slug}`, {
    headers: { 'Accept-Language': locale },
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error('Failed to fetch Leader detail data');
  }

  const data = (await res.json()) as ArticleDetailInterface;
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
      title: <Link href={ROUTES.publicationsResearches}>İşçi məqalələri</Link>,
    },
    {
      title: data.title,
    },
  ];
  return (
    <div className={`${styles['articleDetail-container']} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles['articleDetail-head']}>
        <h1 className={styles['title']}>{data.title}</h1>
        <Print />
      </div>
      <div className={`${styles['articleDetail-main']} print-area`}>
        <div
          className={styles['articleDetail-content']}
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

export default ArticleDetail;

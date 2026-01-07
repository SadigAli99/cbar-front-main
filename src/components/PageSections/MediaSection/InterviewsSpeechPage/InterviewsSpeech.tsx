'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useLocale } from 'next-intl';

import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import FileCard from '@/components/ui/FileCard/FileCard';
import MobileFileCards from '@/components/ui/MobileFileCard/MobileFileCards';
import Pagination from '@/components/ui/Pagination/Pagination';
import Print from '@/components/ui/Print/Print';
import { ROUTES } from '@/lib/routes';

import { InterviewsSpeechInterface, InterviewsSpeechProps } from './models';

import styles from './InterviewsSpeech.module.scss';

const InterviewsSpeech: React.FC<InterviewsSpeechProps> = ({
  interviews,
  breadCrumb,
  pageTitle,
  titleHome,
}) => {
  const router = useRouter();
  const locale = useLocale();
  const [data, setData] = useState<InterviewsSpeechInterface>(interviews);
  const [page, setPage] = useState<number>(1);
  const handlePageChange = async (selectedPage: number): Promise<void> => {
    setPage(selectedPage);

    const params: Record<string, string> = { Page: String(selectedPage) };

    const query = new URLSearchParams(params).toString();

    router.push(`?${query}`, { scroll: false });

    const res = await fetch(`/api/proxy/Media/interview?${query}`, {
      headers: { 'Accept-Language': locale },
    });

    const json = (await res.json()) as InterviewsSpeechInterface;
    setData(json);
  };
  const mediaModul = breadCrumb.find((item) => item.url === ROUTES.media);
  // Breadcrumb üçün items
  const breadcrumbItems = [
    {
      title: <Link href="/">{titleHome}</Link>,
    },
    {
      title: mediaModul?.url ? (
        <Link href={mediaModul.url}>{mediaModul.title}</Link>
      ) : (
        mediaModul?.title
      ),
      menu: mediaModul?.children
        ? {
            items: mediaModul.children.map((child) => ({
              key: child.id.toString(),
              label: <Link href={child.url ?? '#'}>{child.title}</Link>,
            })),
          }
        : undefined,
    },
    {
      title: pageTitle,
    },
  ];
  return (
    <div className={`${styles['interviewsSpeech-container']} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles['interviewsSpeech-head']}>
        <h1 className={styles['title']}>{pageTitle}</h1>
        <Print />
      </div>
      {data.data && data.data.length > 0 && (
        <div className={`${styles.interviewsSpeechFiles} print-area`}>
          <div className={styles['files']}>
            {data.data.map((fileItem) => (
              <FileCard key={fileItem.id} fileData={fileItem} />
            ))}
          </div>
          <div className={styles['mobile-filecard-slide']}>
            <MobileFileCards data={data.data} />
          </div>
        </div>
      )}
      <Pagination
        currentPage={page}
        totalPages={data.totalPageCount}
        onPageChange={(value) => void handlePageChange(value)}
      />
    </div>
  );
};

export default InterviewsSpeech;

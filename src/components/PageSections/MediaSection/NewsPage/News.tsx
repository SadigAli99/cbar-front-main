'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useLocale } from 'next-intl';

import PostCard from '@/components/Features/MediaComponents/PostCard/PostCard';
import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import DateFilter from '@/components/ui/DateFilter/DateFilter';
import Pagination from '@/components/ui/Pagination/Pagination';
import Print from '@/components/ui/Print/Print';
import { ROUTES } from '@/lib/routes';

import { NewsInterface, NewsProps } from './models';

import styles from './News.module.scss';

const News: React.FC<NewsProps> = ({ newsData, breadCrumb, pageTitle, titleHome }) => {
  const router = useRouter();
  const locale = useLocale();
  const [data, setData] = useState<NewsInterface>(newsData);
  const [page, setPage] = useState<number>(1);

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

  const handleFilter = async (start: string, end: string): Promise<void> => {
    setPage(1);
    const params: Record<string, string> = {};
    if (start) params.StartDate = start;
    if (end) params.EndDate = end;
    params.Page = '1';
    const query = new URLSearchParams(params).toString();
    router.push(`?${query}`, { scroll: false });

    const res = await fetch(`/api/proxy/Media/news?${query}`, {
      headers: { 'Accept-Language': locale },
    });

    const json = (await res.json()) as NewsInterface;
    setData(json);
  };
  const handlePageChange = async (selectedPage: number): Promise<void> => {
    setPage(selectedPage);

    const params: Record<string, string> = { Page: String(selectedPage) };

    const searchParams = new URLSearchParams(window.location.search);
    const start = searchParams.get('StartDate');
    const end = searchParams.get('EndDate');

    if (start) params.StartDate = start;
    if (end) params.EndDate = end;

    const query = new URLSearchParams(params).toString();

    router.push(`?${query}`, { scroll: false });

    const res = await fetch(`/api/proxy/Media/news?${query}`, {
      headers: { 'Accept-Language': locale },
    });

    const json = (await res.json()) as NewsInterface;
    setData(json);
  };

  return (
    <div className={`${styles['news-container']} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles['news-head']}>
        <h1 className={styles['title']}>{pageTitle}</h1>
        <Print />
      </div>
      <DateFilter onFilter={(start, end) => void handleFilter(start, end)} />
      {data.data && data.data.length > 0 && (
        <div className={`${styles.allNews} print-area`}>
          {data.data.map((newsItem) => (
            <PostCard cardInfo={newsItem} variant="news" key={newsItem.id} />
          ))}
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

export default News;

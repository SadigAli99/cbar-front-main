'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';

import FutureEvents from '@/components/Features/MediaComponents/FutureEvents/FutureEvents';
import PastEvents from '@/components/Features/MediaComponents/PastEvents/PastEvents';
import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import DateFilter from '@/components/ui/DateFilter/DateFilter';
import Pagination from '@/components/ui/Pagination/Pagination';
import Print from '@/components/ui/Print/Print';
import { ROUTES } from '@/lib/routes';

import { MediaEventInterface, MediaEventProps } from './models';

import styles from './Event.module.scss';

type EventTab = 'pastEvent' | 'futureEvent';

const Event: React.FC<MediaEventProps> = ({ eventData, breadCrumb, pageTitle, titleHome }) => {
  const router = useRouter();
  const locale = useLocale();
  const [data, setData] = useState<MediaEventInterface>(eventData);
  const [page, setPage] = useState<number>(1);
  const [tab, setTab] = React.useState<EventTab>('pastEvent');
  const t = useTranslations();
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

    const res = await fetch(`/api/proxy/Media/event?${query}`, {
      headers: { 'Accept-Language': locale },
    });

    const json = (await res.json()) as MediaEventInterface;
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

    const res = await fetch(`/api/proxy/Media/event?${query}`, {
      headers: { 'Accept-Language': locale },
    });

    const json = (await res.json()) as MediaEventInterface;
    setData(json);
  };

  return (
    <div className={`${styles['mediaEvent-container']} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles['mediaEvent-head']}>
        <h1 className={styles.title}>{pageTitle}</h1>
        <Print />
      </div>
      <div className={`${styles.mediaEventMain} print-area`}>
        <div className={styles.mediaEventTabs}>
          <button
            type="button"
            className={`${styles.eventBtn} ${tab === 'pastEvent' ? styles.active : ''}`}
            onClick={() => setTab('pastEvent')}
          >
            {t('past_events')}
          </button>
          <button
            type="button"
            className={`${styles.eventBtn} ${tab === 'futureEvent' ? styles.active : ''}`}
            onClick={() => setTab('futureEvent')}
          >
            {t('upcoming_events')}
          </button>
        </div>

        <DateFilter onFilter={(start, end) => void handleFilter(start, end)} />

        {tab === 'pastEvent' ? (
          <PastEvents pastEventData={eventData.pastEvents} />
        ) : (
          <FutureEvents futureEventData={eventData.futureEvents} />
        )}
      </div>
      <Pagination
        currentPage={page}
        totalPages={data.totalPageCount}
        onPageChange={(value) => void handlePageChange(value)}
      />
    </div>
  );
};

export default Event;

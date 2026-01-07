'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';

import Event from '@/components/Features/InternationalCooperationComponents/Event/Event';
import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import Print from '@/components/ui/Print/Print';
import { ROUTES } from '@/lib/routes';

import { EventItemInterface, InternationalEventInterface, InternationalEventProps } from './models';

import styles from './InternationalEvents.module.scss';

const InternationalEvents: React.FC<InternationalEventProps> = ({
  initialData,
  breadCrumb,
  pageTitle,
  titleHome,
}) => {
  const [events, setEvents] = useState<EventItemInterface[]>(initialData.events ?? []); // ✅ SSR ilə gələnlər
  const [page, setPage] = useState(1); // ✅ page starting from 1
  const [hasMore, setHasMore] = useState(true); // ✅ Default true — boş cavab gələndə false olacaq

  const t = useTranslations();

  const loadMore = async () => {
    const nextPage = page + 1;

    const res = await fetch(
      `/api/proxy/InternationalCooperation/event?page=${nextPage}&pageSize=1`,
      {
        headers: { 'Accept-Language': 'az' },
      },
    );

    if (res.ok) {
      const newEvents = (await res.json()) as InternationalEventInterface;

      if (newEvents.events.length === 0) {
        // ✅ Daha event yoxdursa → button gizlənəcək
        setHasMore(false);
        return;
      }

      setEvents((prev) => [...prev, ...newEvents.events]); // ✅ Concat
      setPage(nextPage); // ✅ Page increment
    }
  };

  const internationalCooperationModul = breadCrumb.find(
    (item) => item.url === ROUTES.internationalCooperation,
  );

  // ✅ Breadcrumb items
  const breadcrumbItems = [
    { title: <Link href="/">{titleHome}</Link> },
    {
      title: internationalCooperationModul?.url ? (
        <Link href={internationalCooperationModul.url}>{internationalCooperationModul.title}</Link>
      ) : (
        internationalCooperationModul?.title
      ),
      menu: internationalCooperationModul?.children
        ? {
            items: internationalCooperationModul.children.map((child) => ({
              key: child.id.toString(),
              label: <Link href={child.url ?? '#'}>{child.title}</Link>,
            })),
          }
        : undefined,
    },
    { title: pageTitle },
  ];

  return (
    <div className={`${styles.internationalEventsContainer} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles.internationalEventsHead}>
        <h1 className={styles.title}>{pageTitle}</h1>
        <Print />
      </div>

      {/* ✅ Render Events */}
      <div className={`${styles.events} print-area`}>
        {events.map((event) => (
          <Event key={event.id} event={event} />
        ))}
      </div>

      {/* Load More Button */}
      {hasMore && events.length > 0 && (
        <button className={styles.prevEvents} type="button" onClick={() => void loadMore()}>
          {t('past_events')} <img src="/icons/downWhite.svg" alt="" />
        </button>
      )}
    </div>
  );
};

export default InternationalEvents;

'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useLocale } from 'next-intl';

import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import DateFilter from '@/components/ui/DateFilter/DateFilter';
import Pagination from '@/components/ui/Pagination/Pagination';
import Print from '@/components/ui/Print/Print';
import { ROUTES } from '@/lib/routes';

import { FinancialStabilityEventMainInterface, FinancialStabilityEventProps } from './models';

import styles from './FinancialStabilityEvents.module.scss';

const FinancialStabilityEvents: React.FC<FinancialStabilityEventProps> = ({
  initialData,
  breadCrumb,
  titleHome,
  pageTitle,
}) => {
  const [data, setData] = useState<FinancialStabilityEventMainInterface>(initialData);
  const router = useRouter();
  const locale = useLocale();
  const [page, setPage] = useState<number>(1);

  const handleFilter = async (start: string, end: string): Promise<void> => {
    setPage(1);
    const params: Record<string, string> = {};
    if (start) params.StartDate = start;
    if (end) params.EndDate = end;
    params.Page = '1';
    const query = new URLSearchParams(params).toString();
    router.push(`?${query}`, { scroll: false });

    const res = await fetch(`/api/proxy/FinancialStability/financial-event?${query}`, {
      headers: { 'Accept-Language': locale },
    });

    const filterData = (await res.json()) as FinancialStabilityEventMainInterface;
    setData(filterData);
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

    const res = await fetch(`/api/proxy/FinancialStability/financial-event?${query}`, {
      headers: { 'Accept-Language': locale },
    });

    const json = (await res.json()) as FinancialStabilityEventMainInterface;
    setData(json);
  };

  const financialStabilityModul = breadCrumb.find((item) => item.url === ROUTES.financialStability);
  const subMenu = financialStabilityModul?.children?.find(
    (item) => item.url === ROUTES.roadmapSustainableFinance,
  );

  const breadcrumbItems = [
    { title: <Link href="/">{titleHome}</Link> },
    {
      title: financialStabilityModul?.url ? (
        <Link href={financialStabilityModul.url}>{financialStabilityModul.title}</Link>
      ) : (
        financialStabilityModul?.title
      ),
      menu: financialStabilityModul?.children
        ? {
            items: financialStabilityModul.children.map((child) => ({
              key: child.id.toString(),
              label: <Link href={child.url ?? '#'}>{child.title}</Link>,
            })),
          }
        : undefined,
    },
    {
      title: subMenu?.url ? <Link href={subMenu.url}>{subMenu.title}</Link> : subMenu?.title,
      menu: subMenu?.children
        ? {
            items: subMenu.children.map((child) => ({
              key: child.id.toString(),
              label: <Link href={child.url ?? '#'}>{child.title}</Link>,
            })),
          }
        : undefined,
    },
    { title: pageTitle },
  ];

  return (
    <div className={`${styles.financialEventsContainer} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles.financialEventsHead}>
        <h1 className={styles.title}>{pageTitle}</h1>
        <Print />
      </div>

      <DateFilter onFilter={(start, end) => void handleFilter(start, end)} />

      {data.data.length > 0 && (
        <div className={`${styles.financialEvents} print-area`}>
          {data.data.map((eventItem) => (
            <div className={styles.financialEvent} key={eventItem.id}>
              <h2 className={styles.eventTitle}>{eventItem.title}</h2>
              <div
                className={styles.eventDescription}
                dangerouslySetInnerHTML={{ __html: eventItem.description }}
              />
              <span className={styles.eventDate}>{eventItem.date}</span>
            </div>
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

export default FinancialStabilityEvents;

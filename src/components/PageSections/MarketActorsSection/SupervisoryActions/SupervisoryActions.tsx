'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import { Select } from 'antd';

import ActionItem from '@/components/Features/MarketActorsComponents/ActionItem/ActionItem';
import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import Pagination from '@/components/ui/Pagination/Pagination';
import Print from '@/components/ui/Print/Print';
import { ROUTES } from '@/lib/routes';

import { ActionsInterface, ActionsProps } from './models';

import styles from './SupervisoryActions.module.scss';

const SupervisoryActions: React.FC<ActionsProps> = ({
  initialData,
  breadCrumb,
  titleHome,
  pageTitle,
}) => {
  const [data, setData] = useState<ActionsInterface>(initialData);
  const [page, setPage] = useState<number>(1);

  const router = useRouter();
  const locale = useLocale();
  const t = useTranslations();

  const [filters, setFilters] = useState({
    TypeId: undefined as number | undefined,
    Year: undefined as number | undefined,
    Month: undefined as number | undefined,
  });

  const buildQueryString = (extraParams: Record<string, string> = {}) => {
    const params: Record<string, string> = {};

    if (filters.TypeId) params.TypeId = String(filters.TypeId);
    if (filters.Year) params.Year = String(filters.Year);
    if (filters.Month) params.Month = String(filters.Month);

    Object.assign(params, extraParams);

    return new URLSearchParams(params).toString();
  };

  // Filter üzrə axtarış
  const handleSearch = async () => {
    const query = buildQueryString({ Page: '1' });

    router.push(`?${query}`, { scroll: false });

    const res = await fetch(`/api/proxy/MarketParticipant/control-measure?${query}`, {
      headers: { 'Accept-Language': locale },
    });

    const result = (await res.json()) as ActionsInterface;

    setPage(1);
    setData(result);
  };

  //  Pagination
  const handlePageChange = async (selectedPage: number) => {
    setPage(selectedPage);

    const query = buildQueryString({ Page: String(selectedPage) });

    router.push(`?${query}`, { scroll: false });

    const res = await fetch(`/api/proxy/MarketParticipant/control-measure?${query}`, {
      headers: { 'Accept-Language': locale },
    });

    const result = (await res.json()) as ActionsInterface;

    setData(result);
  };

  const marketActorsModul = breadCrumb.find((item) => item.url === ROUTES.marketActorsBanks);
  // Breadcrumb üçün items
  const breadcrumbItems = [
    {
      title: <Link href="/">{titleHome}</Link>,
    },
    {
      title: marketActorsModul?.url ? (
        <Link href={marketActorsModul.url}>{marketActorsModul.title}</Link>
      ) : (
        marketActorsModul?.title
      ),
      menu: marketActorsModul?.children
        ? {
            items: marketActorsModul.children.map((child) => ({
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
    <div className={`${styles['supervisoryActions-container']} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles['supervisoryActions-head']}>
        <h1 className={styles.title}>{pageTitle}</h1>
        <Print />
      </div>

      <div className={styles.actionsFilter}>
        <div className={styles.filterItems}>
          <Select
            id="organizationTypes"
            allowClear
            placeholder={t('type_organization')}
            onChange={(val) => setFilters({ ...filters, TypeId: Number(val) })}
            options={data.organizationTypes.map((e) => ({ label: e.title, value: e.id }))}
          />
          <Select
            allowClear
            placeholder={t('year')}
            onChange={(val) => setFilters({ ...filters, Year: Number(val) })}
            options={data.years.map((year) => ({
              label: year.toString(),
              value: year.toString(),
            }))}
          />
          <Select
            allowClear
            placeholder={t('month')}
            onChange={(val) => setFilters({ ...filters, Month: Number(val) })}
            options={data.months.map((m) => ({
              label: m.month,
              value: m.month,
            }))}
          />
        </div>

        <button className={styles.searchAction} onClick={() => void handleSearch()}>
          <p>{t('search')}</p>
          <img src="/icons/search-white.svg" alt="search" />
        </button>
      </div>

      {data.actions?.length > 0 && (
        <div className={`${styles.actions} print-area`}>
          {data.actions.map((action) => (
            <ActionItem data={action} key={action.id} />
          ))}
        </div>
      )}

      <Pagination
        currentPage={page}
        totalPages={data.totalPageCount}
        onPageChange={(p) => void handlePageChange(p)}
      />
    </div>
  );
};

export default SupervisoryActions;

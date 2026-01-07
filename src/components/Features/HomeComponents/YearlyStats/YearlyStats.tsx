'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useParams, usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import { Select, Table } from 'antd';

import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import Pagination from '@/components/ui/Pagination/Pagination';

import { TableRow, YearlyStatsInterface, YearlyStatsProps } from './models';

import './YearlyStatsOverrides.scss';
import styles from './YearlyStats.module.scss';

const YearlyStats: React.FC<YearlyStatsProps> = ({ data, endPoint }) => {
  const { detailSlug } = useParams<{ detailSlug: string }>();
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const t = useTranslations();

  const last = (ys: number[]) => Math.max(...ys);

  const [state, setState] = useState<YearlyStatsInterface>(data);
  const [year, setYear] = useState<number>(last(data.years));
  const [page, setPage] = useState<number>(1);
  const [loading, setLoading] = useState(false);

  const dataKey = state.percentCorridors?.length
    ? 'percentCorridors'
    : state.monetaryIndicators?.length
      ? 'monetaryIndicators'
      : state.bankSectors?.length
        ? 'bankSectors'
        : state.bankNotes?.length
          ? 'bankNotes'
          : null;

  const rows: TableRow[] = dataKey ? ((state[dataKey] as TableRow[]) ?? []) : [];

  const updateUrl = (y: number, p: number) => {
    const sp = new URLSearchParams(searchParams.toString());
    sp.set('Year', String(y));
    sp.set('Page', String(p));
    router.replace(`${pathname}?${sp.toString()}`, { scroll: false });
  };

  const handleChange = async (y: number, p: number) => {
    setLoading(true);
    try {
      const sp = new URLSearchParams({ Year: String(y), Page: String(p) });
      const res = await fetch(`/api/proxy/${endPoint}/${detailSlug}?${sp.toString()}`, {
        headers: { 'Accept-Language': locale },
      });
      if (!res.ok) {
        throw new Error('Failed to fetch yearly stats');
      }
      const newData = (await res.json()) as YearlyStatsInterface;
      setState(newData);
    } finally {
      setLoading(false);
    }
  };

  const onYearChange = (v?: number) => {
    const next = v ?? last(state.years ?? data.years);
    setYear(next);
    setPage(1);
    updateUrl(next, 1);
    void handleChange(next, 1);
  };

  const onPageChange = (p: number) => {
    setPage(p);
    updateUrl(year, p);
    void handleChange(year, p);
  };
  const breadcrumbItems = [
    {
      title: <Link href="/">{t('home')}</Link>,
    },
    {
      title: state.title,
    },
  ];

  return (
    <div className={`${styles['yearlyStats-container']} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <h1>{state.title}</h1>

      <Select<number>
        allowClear
        placeholder={t('select_year')}
        value={year}
        options={state.years.map((y) => ({ value: y, label: String(y) }))}
        onChange={onYearChange}
        onClear={() => onYearChange(undefined)}
      />

      <Table
        rowKey="id"
        loading={loading}
        columns={[
          { title: t('date'), dataIndex: 'date' },
          { title: t('value'), dataIndex: 'desc' },
        ]}
        dataSource={rows}
        pagination={false}
        locale={{ emptyText: t('information_not_found') }}
        scroll={{ x: 'max-content' }}
      />

      {data.note && (
        <div className={styles['note']}>
          <p>{data.note}</p>
        </div>
      )}

      <Pagination totalPages={state.maxPageCount} currentPage={page} onPageChange={onPageChange} />
    </div>
  );
};

export default YearlyStats;

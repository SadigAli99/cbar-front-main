'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import { Select } from 'antd';

import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import FileCard from '@/components/ui/FileCard/FileCard';
import MobileFileCards from '@/components/ui/MobileFileCard/MobileFileCards';
import Print from '@/components/ui/Print/Print';
import { ROUTES } from '@/lib/routes';

import { ComplaintIndexInterface, ComplaintIndexProps } from './models';

import styles from './ComplaintIndex.module.scss';

const ComplaintIndex: React.FC<ComplaintIndexProps> = ({
  data,
  breadCrumb,
  pageTitle,
  titleHome,
}) => {
  const router = useRouter();
  const [initalData, setInitialData] = useState<ComplaintIndexInterface>(data);
  const locale = useLocale();
  const t = useTranslations();

  const [filters, setFilters] = useState({
    typeId: undefined as number | undefined,
    year: undefined as number | undefined,
    month: undefined as number | undefined,
  });
  // const [page, setPage] = useState<number>(1);

  const handleSearch = async () => {
    // setPage(1);

    const params: Record<string, string> = {};

    if (filters.typeId) params.TypeId = String(filters.typeId);
    if (filters.year) params.Year = String(filters.year);
    if (filters.month) params.Month = String(filters.month);
    // params.Page = '1';

    const query = new URLSearchParams(params).toString();

    router.push(`?${query}`, { scroll: false });

    const res = await fetch(`/api/proxy/ConsumerRights/complaintindex?${query}`, {
      headers: { 'Accept-Language': locale },
    });

    const result = (await res.json()) as ComplaintIndexInterface;

    setInitialData(result);
  };

  // const handlePageChange = async (selectedPage: number): Promise<void> => {
  //   // setPage(selectedPage);

  //   const searchParams = new URLSearchParams(window.location.search);
  //   const params: Record<string, string> = { Page: String(selectedPage) };

  //   // Bütün filter parametrlərini daşıyırıq
  //   const type = searchParams.get('TypeId');
  //   const year = searchParams.get('Year');
  //   const month = searchParams.get('Month');
  //   if (type) params.TypeId = type;
  //   if (year) params.Year = year;
  //   if (month) params.Month = month;

  //   const query = new URLSearchParams(params).toString();

  //   router.push(`?${query}`, { scroll: false });

  //   const res = await fetch(`/api/proxy/ConsumerRights/complaintindex?${query}`, {
  //     headers: { 'Accept-Language': locale },
  //   });

  //   const result = (await res.json()) as ComplaintIndexInterface;

  //   // Pagination üçün əsas data yenilənməlidir
  //   setInitialData(result);
  // };

  const consumerRightsModul = breadCrumb.find((item) => item.url === ROUTES.consumerRights);

  // Breadcrumb üçün items
  const breadcrumbItems = [
    {
      title: <Link href="/">{titleHome}</Link>,
    },
    {
      title: consumerRightsModul?.url ? (
        <Link href={consumerRightsModul.url}>{consumerRightsModul.title}</Link>
      ) : (
        consumerRightsModul?.title
      ),
      menu: consumerRightsModul?.children
        ? {
            items: consumerRightsModul.children.map((child) => ({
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
    <div className={`${styles['complaintIndex-container']} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles['complaintIndex-head']}>
        <h1 className={styles.title}>{pageTitle}</h1>
        <Print />
      </div>

      <div className={styles.complaintIndexFilter}>
        <div className={styles.filterItems}>
          <Select
            allowClear
            placeholder={t('complaint_index_type')}
            onChange={(val) => setFilters({ ...filters, typeId: Number(val) })}
            options={initalData.complaintTypes.map((cT) => ({
              label: cT.title,
              value: cT.id,
            }))}
          />
          <Select
            allowClear
            placeholder={t('year')}
            onChange={(val) => setFilters({ ...filters, year: Number(val) })}
            options={initalData.years.map((year) => ({
              label: year.toString(),
              value: year,
            }))}
          />
          <Select
            allowClear
            placeholder={t('month')}
            onChange={(val) => setFilters({ ...filters, month: Number(val) })}
            options={initalData.months.map((m) => ({
              label: m.month,
              value: m.id,
            }))}
          />
        </div>

        <button className={styles.searchIndexs} onClick={() => void handleSearch()}>
          <p>{t('search')}</p>
          <img src="/icons/search-white.svg" alt="search" />
        </button>
      </div>

      {initalData.files && initalData.files.length > 0 && (
        <div className={`${styles['complaintIndex-files']} print-area`}>
          <div className={styles['files']}>
            {initalData.files.map((file) => (
              <FileCard fileData={file} key={file.id} />
            ))}
          </div>
          <MobileFileCards data={initalData?.files} />
        </div>
      )}
    </div>
  );
};

export default ComplaintIndex;

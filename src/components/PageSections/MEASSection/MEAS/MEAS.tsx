'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import { ConfigProvider, DatePicker, Select } from 'antd';
import azAZ from 'antd/locale/az_AZ';
import enUS from 'antd/locale/en_US';

import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import Pagination from '@/components/ui/Pagination/Pagination';
import { ROUTES } from '@/lib/routes';

import 'dayjs/locale/az';
import 'dayjs/locale/en';

import { MEASInterface, MEASItemInterface, MEASProps } from './models';

import '@/components/ui/DateFilter/DateFilterOverride.scss';
import styles from './MEAS.module.scss';

const MEAS: React.FC<MEASProps> = ({ data, breadCrumb, pageTitle, titleHome }) => {
  const router = useRouter();
  const locale = useLocale();
  const t = useTranslations();
  const antdLocale = locale === 'az' ? azAZ : enUS;

  // SSR-dən gələn bütün data saxlanır (burada totalPageCount, pageSize və s. var)
  const [measData, setMeasData] = useState<MEASInterface>(data);

  //  Yalnız list ayrıca saxlanır
  const [measList, setMeasList] = useState<MEASItemInterface[]>(data.measList || []);

  const [page, setPage] = useState<number>(1);

  const [filters, setFilters] = useState({
    issuerTypeId: undefined as number | undefined,
    informationTypeId: undefined as number | undefined,
    securityTypeId: undefined as number | undefined,
    registerNumber: '',
    startDate: '',
    endDate: '',
  });

  // SEARCH (Filtrlə)
  const handleSearch = async () => {
    setPage(1);

    const params: Record<string, string> = {};

    if (filters.issuerTypeId) params.IssuerTypeId = String(filters.issuerTypeId);
    if (filters.informationTypeId) params.InformationTypeId = String(filters.informationTypeId);
    if (filters.securityTypeId) params.SecurityTypeId = String(filters.securityTypeId);
    if (filters.registerNumber) params.RegisterNumber = filters.registerNumber;
    if (filters.startDate) params.StartDate = filters.startDate;
    if (filters.endDate) params.EndDate = filters.endDate;

    params.Page = '1';

    const query = new URLSearchParams(params).toString();

    router.push(`/meas?${query}`, { scroll: false });

    const res = await fetch(`/api/proxy/Meas/meas?${query}`, {
      headers: { 'Accept-Language': locale },
    });

    const result = (await res.json()) as MEASInterface;

    // BÜTÜN data yenilənir (Pagination üçün vacibdir)
    setMeasData(result);

    // List ayrıca
    setMeasList(result.measList || []);
  };

  // Pagination
  const handlePageChange = async (selectedPage: number): Promise<void> => {
    setPage(selectedPage);

    const searchParams = new URLSearchParams(window.location.search);
    const params: Record<string, string> = { Page: String(selectedPage) };

    // Bütün filter parametrlərini daşıyırıq
    const issuer = searchParams.get('IssuerTypeId');
    const info = searchParams.get('InformationTypeId');
    const security = searchParams.get('SecurityTypeId');
    const reg = searchParams.get('RegisterNumber');
    const start = searchParams.get('StartDate');
    const end = searchParams.get('EndDate');

    if (issuer) params.IssuerTypeId = issuer;
    if (info) params.InformationTypeId = info;
    if (security) params.SecurityTypeId = security;
    if (reg) params.RegisterNumber = reg;
    if (start) params.StartDate = start;
    if (end) params.EndDate = end;

    const query = new URLSearchParams(params).toString();

    router.push(`/meas?${query}`, { scroll: false });

    const res = await fetch(`/api/proxy/Meas/meas?${query}`, {
      headers: { 'Accept-Language': locale },
    });

    const result = (await res.json()) as MEASInterface;

    // Pagination üçün əsas data yenilənməlidir
    setMeasData(result);

    // List ayrıca
    setMeasList(result.measList || []);
  };

  // Breadcrumb
  const measModul = breadCrumb.find((item) => item.url === ROUTES.meas);

  const breadcrumbItems = [
    { title: <Link href="/">{titleHome}</Link> },
    {
      title: measModul?.url ? (
        <Link href={measModul.url}>{measModul.title}</Link>
      ) : (
        measModul?.title
      ),
      menu: measModul?.children
        ? {
            items: measModul.children.map((child) => ({
              key: child.id.toString(),
              label: <Link href={child.url ?? '#'}>{child.title}</Link>,
            })),
          }
        : undefined,
    },
    { title: pageTitle },
  ];

  return (
    <div className={`${styles.measContainer} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />

      <div className={styles.measHead}>
        <h1 className={styles.title}>{pageTitle}</h1>
      </div>

      <div className={styles.measFilter}>
        <ConfigProvider locale={antdLocale}>
          {/* Emitent */}
          <div className={styles.formItem}>
            <label htmlFor="emitent">{t('issuer_name')}</label>
            <Select
              id="emitent"
              allowClear
              placeholder={t('make_selection')}
              onChange={(val) => setFilters({ ...filters, issuerTypeId: Number(val) })}
              options={data.emitentList.map((e) => ({ label: e.title, value: e.id }))}
            />
          </div>

          {/* Info Type */}
          <div className={styles.formItem}>
            <label htmlFor="infoType">{t('type_information')}</label>
            <Select
              id="infoType"
              allowClear
              placeholder={t('make_selection')}
              onChange={(val) => setFilters({ ...filters, informationTypeId: Number(val) })}
              options={data.infoTypeList.map((i) => ({ label: i.title, value: i.id }))}
            />
          </div>

          <div className={styles.formGroup}>
            {/* Date From */}
            <div className={styles.formItem}>
              <label htmlFor="dateFrom">{t('from_date')}</label>
              <div className={styles.dateInput}>
                <div className={styles.calenderIcon}>
                  <img src="/icons/calendarGray.svg" alt="" />
                </div>
                <DatePicker
                  id="dateFrom"
                  placeholder={t('select')}
                  format="DD.MM.YYYY"
                  suffixIcon={null}
                  onChange={(date) =>
                    setFilters({
                      ...filters,
                      startDate: date ? date.format('YYYY-MM-DD') : '',
                    })
                  }
                />
              </div>
            </div>

            {/* Date To */}
            <div className={styles.formItem}>
              <label htmlFor="dateTo">{t('to_date')}</label>
              <div className={styles.dateInput}>
                <div className={styles.calenderIcon}>
                  <img src="/icons/calendarGray.svg" alt="" />
                </div>
                <DatePicker
                  id="dateTo"
                  placeholder={t('select')}
                  format="DD.MM.YYYY"
                  suffixIcon={null}
                  onChange={(date) =>
                    setFilters({
                      ...filters,
                      endDate: date ? date.format('YYYY-MM-DD') : '',
                    })
                  }
                />
              </div>
            </div>
          </div>

          {/* DQN */}
          <div className={styles.formGroup}>
            <div className={styles.formItem}>
              <label htmlFor="dqn">{t('dqn')}</label>
              <input
                id="dqn"
                type="text"
                placeholder={t('enter')}
                className={styles.dqnInput}
                onChange={(e) => setFilters({ ...filters, registerNumber: e.target.value })}
              />
            </div>

            {/* Qiymətli Kağız Növü */}
            <div className={styles.formItem}>
              <label htmlFor="securityType">{t('type_security')}</label>
              <Select
                id="securityType"
                allowClear
                placeholder={t('make_selection')}
                onChange={(val) => setFilters({ ...filters, securityTypeId: Number(val) })}
                options={data.securitiesTypeList.map((s) => ({ label: s.title, value: s.id }))}
              />
            </div>
          </div>

          {/* Axtar */}
          <button className={styles.searchMeasBtn} onClick={() => void handleSearch()}>
            {t('search')}
          </button>
        </ConfigProvider>
      </div>

      {/* List */}
      {measList?.length > 0 && (
        <div className={styles.measList}>
          {measList.map((measitem) => (
            <div className={styles.measItem} key={measitem.id}>
              <h2 className={styles.measItemTitle}>{measitem.title}</h2>

              <div className={styles['table-wrapper']}>
                <table>
                  <thead>
                    <tr>
                      <th>{t('type_information')}</th>
                      <th>{t('type_security')}</th>
                      <th>{t('registration_date')}</th>
                      <th>{t('dqn')}</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>{measitem.infoType}</td>
                      <td>{measitem.securitiesType}</td>
                      <td>{measitem.registerDate}</td>
                      <td>{measitem.dqn}</td>
                      <td>
                        <a href={measitem.fileUrl} target="_blank" rel="noreferrer">
                          <img src="/icons/pdf.svg" alt="PDF file" />
                        </a>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Pagination */}
      <Pagination
        currentPage={page}
        totalPages={measData.totalPageCount}
        onPageChange={(value) => void handlePageChange(value)}
      />
    </div>
  );
};

export default MEAS;

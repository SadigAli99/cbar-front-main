'use client';
import React, { useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { ConfigProvider, DatePicker, Select } from 'antd';
import azAZ from 'antd/locale/az_AZ';
import enUS from 'antd/locale/en_US';

import { CurrenciesInterface } from '@/components/PageSections/ExchangeRateSection/models';
import { exportToExcel } from '@/lib/exportToExcel';

import 'dayjs/locale/az';
import 'dayjs/locale/en';

import { OneExchangeRateInterface } from './models';

import '@/components/ui/DateFilter/DateFilterOverride.scss';
import styles from './ExchangeRateOneList.module.scss';

const ExchangeRateOneList: React.FC<{ currencies: CurrenciesInterface[] }> = ({ currencies }) => {
  const locale = useLocale();
  const antdLocale = locale === 'az' ? azAZ : enUS;
  const t = useTranslations();
  const [startDate, setStartDate] = useState<string>('');
  const [endDate, setEndDate] = useState<string>('');
  const [currencyId, setCurrencyId] = useState<number | undefined>();
  const [data, setData] = useState<OneExchangeRateInterface | null>(null);
  const isSearchDisabled = !startDate || !endDate || !currencyId;
  const handleSearch = async () => {
    const url = `/api/proxy/Currency/one-exchange-rate-list?StartDate=${startDate}&EndDate=${endDate}&ValuteId=${currencyId}`;

    const res = await fetch(url, {
      headers: { 'Accept-Language': locale },
    });
    const result = (await res.json()) as OneExchangeRateInterface;
    setData(result);
  };
  return (
    <div className={styles.oneExchangeRateContainer}>
      <div className={styles.filter}>
        <div className={styles.filterInner}>
          <ConfigProvider locale={antdLocale}>
            <div className={styles.dateInput}>
              <div className={styles.calenderIcon}>
                <img src="/icons/calendarGray.svg" alt="" />
              </div>
              <DatePicker
                placeholder={t('from_date')}
                format="YYYY-MM-DD"
                suffixIcon={null}
                onChange={(d) => setStartDate(d ? d.format('YYYY-MM-DD') : '')}
              />
            </div>
            <div className={styles.dateInput}>
              <div className={styles.calenderIcon}>
                <img src="/icons/calendarGray.svg" alt="" />
              </div>
              <DatePicker
                placeholder={t('to_date')}
                format="YYYY-MM-DD"
                suffixIcon={null}
                onChange={(d) => setEndDate(d ? d.format('YYYY-MM-DD') : '')}
              />
            </div>
            <div className={styles.currencySelect}>
              <div className={styles.moneyIcon}>
                <img src="/icons/money.svg" alt="" />
              </div>
              <Select
                allowClear
                placeholder={t('select_currency')}
                onChange={(v) => setCurrencyId(v ? Number(v) : undefined)}
                onClear={() => setCurrencyId(undefined)}
                options={currencies.map((c) => ({
                  value: c.id,
                  label: c.value,
                }))}
              />
            </div>
            <button
              className={`${styles.searchCurrencyBtn} ${isSearchDisabled ? styles.disabled : ''}`}
              onClick={() => void handleSearch()}
              disabled={isSearchDisabled}
            >
              {t('search')}
              <img src="/icons/search-white.svg" alt="" />
            </button>
          </ConfigProvider>
        </div>
      </div>
      {data && (
        <div className={styles.filterResult}>
          <div className={styles.resultHead}>
            <h2 className={styles.smallTitle}>{data.title}</h2>
            <button
              className={styles.exportFile}
              type="button"
              onClick={() => {
                const formatted = data.list.map((item, idx) => ({
                  Id: idx + 1,
                  Valyuta: data.title,
                  Tarix: item.date,
                  Kurs: item.course,
                }));

                exportToExcel(formatted, data.title);
              }}
            >
              {t('export_excel')}
              <img src="/icons/fileDownloadBlue.svg" alt="" />
            </button>
          </div>
          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>{t('date')}</th>
                  <th>{t('course')}</th>
                </tr>
              </thead>
              <tbody>
                {data.list.map((item) => (
                  <tr key={item.id}>
                    <td>{item.date}</td>
                    <td>{item.course}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default ExchangeRateOneList;

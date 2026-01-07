'use client';
import React, { useEffect, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { ConfigProvider, DatePicker } from 'antd';
import azAZ from 'antd/locale/az_AZ';
import enUS from 'antd/locale/en_US';
import dayjs, { Dayjs } from 'dayjs';

import { exportToExcel } from '@/lib/exportToExcel';

import 'dayjs/locale/az';
import 'dayjs/locale/en';

import { ExchangeRateListInterface } from './models';

import '@/components/ui/DateFilter/DateFilterOverride.scss';
import styles from './ExchangeRateList.module.scss';

const ExchangeRateList: React.FC<{
  list: ExchangeRateListInterface;
  onDateChange: (value: string) => void;
}> = ({ list, onDateChange }) => {
  const lastDate = dayjs(list.dates[0].date);
  const [currencyList, setCurrencyList] = useState(list.list);
  const [selectedDate, setSelectedDate] = useState<Dayjs>(lastDate);
  const locale = useLocale();
  const antdLocale = locale === 'az' ? azAZ : enUS;
  const t = useTranslations();
  useEffect(() => {
    dayjs.locale(locale === 'az' ? 'az' : 'en');
  }, [locale]);
  const getIcon = (status: string): string | null => {
    switch (status) {
      case 'const':
        return '/icons/constant2.svg';
      case 'increase':
        return '/icons/increase2.svg';
      case 'decrease':
        return '/icons/decrease2.svg';
      default:
        return null;
    }
  };

  const fetchDataByDate = async (date: Dayjs) => {
    const res = await fetch(
      `/api/proxy/Currency/exchange-rate-list?Date=${date.format('YYYY-MM-DD')}`,
      {
        headers: {
          'Accept-Language': locale,
        },
      },
    );

    if (!res.ok) return;
    const data = (await res.json()) as ExchangeRateListInterface;
    setCurrencyList(data.list);
  };

  return (
    <div className={styles.exchangeRateListContainer}>
      <div className={styles.exchangeRateListHead}>
        <h2 className={styles.smallTitle}>{t('azn_currency_full_list')}</h2>
        <div className={styles.headRight}>
          <ConfigProvider locale={antdLocale}>
            <div className={styles.dateInput}>
              <div className={styles.calenderIcon}>
                <img src="/icons/calendarGray.svg" alt="" />
              </div>
              <DatePicker
                format="YYYY.MM.DD"
                suffixIcon={null}
                value={selectedDate}
                disabledDate={(current) => current && current > dayjs().endOf('day')}
                onChange={(date) => {
                  if (date) {
                    setSelectedDate(date);
                    void fetchDataByDate(date);
                    onDateChange(date.format('YYYY-MM-DD'));
                  }
                }}
              />
            </div>
          </ConfigProvider>
          <button
            type="button"
            onClick={() => {
              const formatted = currencyList.map((item) => ({
                Valyuta: item.exchange,
                Kod: item.code,
                Kurs: item.course,
              }));
              exportToExcel(formatted, `Valyuta_Mezenneleri_${selectedDate.format('YYYY-MM-DD')}`);
            }}
            className={styles.exportFile}
          >
            {t('export_excel')}
            <img src="/icons/fileDownloadBlue.svg" alt="" />
          </button>
        </div>
      </div>
      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>{t('currency')}</th>
              <th>{t('code')}</th>
              <th>{t('course')}</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {currencyList.map((item) => {
              const iconSrc = getIcon(item.status);
              return (
                <tr key={item.id}>
                  <td>{item.exchange}</td>
                  <td>{item.code}</td>
                  <td>{item.course}</td>
                  <td>{iconSrc && <img src={iconSrc} alt="" />}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ExchangeRateList;

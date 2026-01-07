'use client';
import React, { useEffect, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { ConfigProvider, DatePicker } from 'antd';
import azAZ from 'antd/locale/az_AZ';
import enUS from 'antd/locale/en_US';
import dayjs from 'dayjs';

import 'dayjs/locale/az';
import 'dayjs/locale/en';

import './DateFilterOverride.scss';
import styles from './DateFilter.module.scss';

interface DateFilterProps {
  onFilter: (start: string, end: string) => void; // ✅ Parentə funksiya göndər
}

const DateFilter: React.FC<DateFilterProps> = ({ onFilter }) => {
  const locale = useLocale();
  const antdLocale = locale === 'az' ? azAZ : enUS;

  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  const t = useTranslations();

  useEffect(() => {
    dayjs.locale(locale === 'az' ? 'az' : 'en');
  }, [locale]);

  return (
    <ConfigProvider locale={antdLocale}>
      <div className={styles.dateFilter}>
        <div className={styles.inputs}>
          <div className={styles.dateInput}>
            <div className={styles.calenderIcon}>
              <img src="/icons/calendarGray.svg" alt="" />
            </div>
            <DatePicker
              placeholder={t('start_date')}
              format="DD.MM.YYYY"
              suffixIcon={null}
              onChange={(date) => setStartDate(date ? date.format('YYYY-MM-DD') : '')}
            />
          </div>

          <div className={styles.dateInput}>
            <div className={styles.calenderIcon}>
              <img src="/icons/calendarGray.svg" alt="" />
            </div>
            <DatePicker
              placeholder={t('end_date')}
              format="DD.MM.YYYY"
              suffixIcon={null}
              onChange={(date) => setEndDate(date ? date.format('YYYY-MM-DD') : '')}
            />
          </div>
        </div>

        <button
          className={styles.submitFilter}
          type="button"
          onClick={() => onFilter(startDate, endDate)}
        >
          {t('search')}
        </button>
      </div>
    </ConfigProvider>
  );
};

export default DateFilter;

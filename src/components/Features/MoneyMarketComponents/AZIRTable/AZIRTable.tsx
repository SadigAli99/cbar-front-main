'use client';
import React, { useEffect, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { ConfigProvider, DatePicker } from 'antd';
import azAZ from 'antd/locale/az_AZ';
import enUS from 'antd/locale/en_US';
import dayjs from 'dayjs';

import 'dayjs/locale/az';
import 'dayjs/locale/en';

import { AZIRItemInterface, AZIRTableInterface } from './models';

import styles from './AZIRTable.module.scss';

const AZIRTable: React.FC<{ data: AZIRTableInterface }> = ({ data }) => {
  const [tableData, setTableData] = useState<AZIRItemInterface[]>(data.tableData);
  const t = useTranslations();
  const locale = useLocale();
  const antdLocale = locale === 'az' ? azAZ : enUS;

  useEffect(() => {
    dayjs.locale(locale === 'az' ? 'az' : 'en');
  }, [locale]);
  return (
    <div className={styles.azirTableContainer}>
      <ConfigProvider locale={antdLocale}>
        <div className={styles.dateFilter}>
          <div className={styles.dateInput}>
            <div className={styles.calenderIcon}>
              <img src="/icons/calendarGray.svg" alt="" />
            </div>
            <DatePicker placeholder="Başlanğıc tarix" format="DD.MM.YYYY" suffixIcon={null} />
          </div>
          <div className={styles.dateInput}>
            <div className={styles.calenderIcon}>
              <img src="/icons/calendarGray.svg" alt="" />
            </div>
            <DatePicker placeholder="Bitiş tarix" format="DD.MM.YYYY" suffixIcon={null} />
          </div>
          <button className={styles.submitFilter} type="button">
            {t('search')}
          </button>
          <a
            href={data.fileUrl}
            className={styles.downloadFile}
            target="_blank"
            download={true}
            rel="noreferrer"
          >
            {t('download')}
            <img src="/icons/fileDownloadBlue.svg" alt="" />
          </a>
        </div>
      </ConfigProvider>
      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>{t('date')}</th>
              <th>{t('percent')}</th>
              <th>{t('volume_transactions')}</th>
              <th>{t('number_transactions')}</th>
            </tr>
          </thead>
          <tbody>
            {tableData?.map((item) => (
              <tr key={item.id}>
                <td>{item.date}</td>
                <td>{item.rate}</td>
                <td>{item.volume}</td>
                <td>{item.count}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AZIRTable;

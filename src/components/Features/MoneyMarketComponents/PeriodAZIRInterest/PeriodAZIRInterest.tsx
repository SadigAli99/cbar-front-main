'use client';

import React, { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Select } from 'antd';

// import DateFilter from '@/components/ui/DateFilter/DateFilter';
import { PeriodAccumulatedAZIR } from './models';

import styles from './PeriodAZIRInterest.module.scss';

const PeriodAZIRInterest: React.FC<{ data: PeriodAccumulatedAZIR }> = ({ data }) => {
  const [periodData, setPeriodData] = useState<PeriodAccumulatedAZIR>(data);
  const [activeType, setActiveType] = useState<number>(4); // default "Hamısı"

  const handleChange = (value: number) => {
    setActiveType(value);
    // gələcəkdə burada API çağırışı olacaq
    // fetch(`/api/azir?type=${value}`).then(res => res.json()).then(setPeriodData)
  };

  const t = useTranslations();

  return (
    <div className={styles.periodAzirInteres}>
      {/* <DateFilter /> */}
      <div className={styles.periodSelect}>
        <Select
          allowClear
          defaultValue={4}
          onChange={handleChange}
          options={[
            { label: `30 ${t('day')}`, value: 1 },
            { label: `90 ${t('day')}`, value: 2 },
            { label: `180 ${t('day')}`, value: 3 },
            { label: t('all'), value: 4 },
          ]}
        />
        <a
          href={periodData?.fileUrl}
          className={styles.downloadFile}
          target="_blank"
          download={true}
          rel="noreferrer"
        >
          <img src="/icons/fileDownloadBlue.svg" alt="" />
        </a>
      </div>

      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>{t('date')}</th>
              {activeType === 1 && <th>{t('day_30_accrued_azir')}</th>}
              {activeType === 2 && <th>{t('day_90_accrued_azir')}</th>}
              {activeType === 3 && <th>{t('day_180_accrued_azir')}</th>}
              {activeType === 4 && (
                <>
                  <th>{t('day_30_accrued_azir')}</th>
                  <th>{t('day_90_accrued_azir')}</th>
                  <th>{t('day_180_accrued_azir')}</th>
                </>
              )}
            </tr>
          </thead>
          <tbody>
            {periodData.data.map((item) => (
              <tr key={item.id}>
                <td>{item.date}</td>
                {activeType === 1 && <td>{item.rate30}</td>}
                {activeType === 2 && <td>{item.rate90}</td>}
                {activeType === 3 && <td>{item.rate180}</td>}
                {activeType === 4 && (
                  <>
                    <td>{item.rate30}</td>
                    <td>{item.rate90}</td>
                    <td>{item.rate180}</td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PeriodAZIRInterest;

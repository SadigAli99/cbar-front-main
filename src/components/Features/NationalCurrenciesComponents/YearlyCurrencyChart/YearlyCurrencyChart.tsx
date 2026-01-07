'use client';
import React from 'react';
import { useTranslations } from 'next-intl';
import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';

import { YearlyCurrencyInterface } from './models';

import styles from './YearlyCurrencyChart.module.scss';

const COLORS = [
  '#0A476A',
  '#1c6a80',
  '#227587',
  '#349399',
  '#44b0ab',
  '#4CC1B6',
  '#7ED6DF',
  '#A29BFE',
];

const YearlyCurrencyChart: React.FC<{ currencyData: YearlyCurrencyInterface }> = ({
  currencyData,
}) => {
  const t = useTranslations();
  return (
    <div className={styles['yearlyCurrencyCirculation-container']}>
      <div className={styles['yearlyCurrencyCirculation']}>
        <h2 className={styles.boxTitle}>{currencyData.title}</h2>
        <h2 className={styles.boxSubTitle}>{currencyData.subTitle}</h2>

        <ResponsiveContainer width="100%" height={400}>
          <PieChart>
            <Pie
              data={currencyData.data}
              dataKey="percent"
              nameKey="nominal"
              cx="50%"
              cy="50%"
              outerRadius="73%"
              label={({ percent }) => `${(percent as number).toFixed(1)}%`}
            >
              {currencyData.data.map((entry, idx) => (
                <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip formatter={(value) => `${String(value)}%`} />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <a
        href={currencyData.fileUrl}
        target="_blank"
        download={true}
        className={styles.downloadFile}
        rel="noreferrer"
      >
        {t('download')}
        <img src="/icons/fileDownloadBlue.svg" alt="" />
      </a>
    </div>
  );
};

export default YearlyCurrencyChart;

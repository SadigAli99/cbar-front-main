'use client';
import React from 'react';
import { useTranslations } from 'next-intl';
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

import { InfoGraphicItem } from '@/components/PageSections/PaymentSystemsSection/DigitalPaymentsInfoGraphic/models';

import styles from './LineChart.module.scss';

const LineChart: React.FC<{ chartData: InfoGraphicItem }> = ({ chartData }) => {
  const formattedData = chartData.data
    .filter((item) => item.value !== undefined)
    .map((item) => ({
      month: item.month, // ✅ XAxis üçün
      value: item.value as number, // ✅ YAxis üçün
    }));
  const longestLabel = Math.max(...formattedData.map((d) => d.value.toString().length));
  const dynamicYAxisWidth = longestLabel * 8; // 8px hər simvol üçün
  const t = useTranslations();
  return (
    <div className={styles['lineChart-container']}>
      <div className={styles['lineChart-head']}>
        <div className={styles['lineChart-headInner']}>
          <h2 className={styles.boxTitle}>{chartData.title}</h2>
          <a href={chartData.file} className={styles.downloadFile}>
            <img src="/icons/fileDownloadBlue.svg" alt="" />
          </a>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={450}>
        <AreaChart data={formattedData} margin={{ right: 20, left: 20 }}>
          <defs>
            <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0A476A" stopOpacity={0.6} />
              <stop offset="100%" stopColor="#0A476A" stopOpacity={0.05} />
            </linearGradient>
          </defs>
          <XAxis
            dataKey="month"
            tick={{ fontSize: 10, fill: '#939393' }}
            axisLine={false}
            tickLine={false}
            angle={-75}
            textAnchor="end"
            height={85}
          />

          {/* ✅ Y oxu VALUE göstərir */}
          <YAxis
            tick={{ fontSize: 10, fill: '#939393' }}
            axisLine={true}
            tickLine={true}
            tickFormatter={(value: number) => `${value}`}
            width={dynamicYAxisWidth}
          />

          {/* ✅ Tooltip */}
          <Tooltip
            formatter={(value: number) => [`${value}`, chartData.title]}
            labelFormatter={(label: string) => `${t('date')}: ${label}`}
          />

          {/* ✅ Area with gradient */}
          <Area
            type="monotone"
            dataKey="value"
            stroke="#0A476A"
            strokeWidth={2}
            fill="url(#colorValue)"
            dot={{
              r: 5,
              stroke: '#0A476A', // ✅ Tünd kontur (tam opacity)
              strokeWidth: 2,
              fill: '#0A476A', // ✅ İç eyni rəng...
              fillOpacity: 1, // ✅ Amma yarı şəffaf (soft)
            }}
            activeDot={{ r: 6, stroke: '#0A476A', strokeWidth: 2, fill: '#fff' }} // Hover effekti varsa
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default LineChart;

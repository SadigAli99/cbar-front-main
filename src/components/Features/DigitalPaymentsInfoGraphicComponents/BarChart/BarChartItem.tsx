'use client';
import React from 'react';
import { Bar, BarChart, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

import { InfoGraphicItem } from '@/components/PageSections/PaymentSystemsSection/DigitalPaymentsInfoGraphic/models';

import styles from './BarChart.module.scss';

const BarChartItem: React.FC<{ chartData: InfoGraphicItem }> = ({ chartData }) => {
  const formattedData = chartData.data
    .filter((item) => item.values !== undefined)
    .map((item) => ({
      month: item.month,
      // Chart üçün numeric dəyər
      series1: parseFloat(item.values!.series1.value),
      series2: parseFloat(item.values!.series2.value),
      // Tooltip üçün string text (faiz, mln, mlrd və s.)
      series1Text: item.values!.series1.value,
      series2Text: item.values!.series2.value,
      // Label-lər
      label1: item.values!.series1.label,
      label2: item.values!.series2.label,
    }));

  const keys = ['series1', 'series2'];

  const COLORS: Record<string, string> = {
    series1: '#0A476A',
    series2: '#8EAABA',
  };

  return (
    <div className={styles['barChart-container']}>
      <div className={styles['barChart-head']}>
        <div className={styles['barChart-headInner']}>
          <h2 className={styles.boxTitle}>{chartData.title}</h2>
          <a href={chartData.file} className={styles.downloadFile}>
            <img src="/icons/fileDownloadBlue.svg" alt="" />
          </a>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={400}>
        <BarChart data={formattedData}>
          <XAxis
            dataKey="month"
            axisLine={false}
            tickLine={false}
            angle={-90}
            height={100}
            textAnchor="end"
            tick={{ fontSize: 12, fill: '#555' }}
          />
          <YAxis width={30} axisLine={false} tickLine={false} tick={{ fontSize: 0 }} />

          {/* ✅ Tooltip — yalnız TEXT göstərilir */}
          <Tooltip
            labelFormatter={(label) => `${label}`}
            formatter={(_, key, { payload, name }) => {
              if (!payload) return '';
              const { series1Text, series2Text, label1, label2 } = payload as {
                series1Text: string;
                series2Text: string;
                label1: string;
                label2: string;
              };

              // Hər bar üçün fərqli label və dəyər qaytarır
              if (key === 'series1' || name === label1) {
                return [series1Text, label1];
              }
              if (key === 'series2' || name === label2) {
                return [series2Text, label2];
              }
              return '';
            }}
          />

          {/* ✅ Legend — API label-ları ilə */}
          <Legend
            formatter={(value) =>
              value === 'series1' ? formattedData[0].label1 : formattedData[0].label2
            }
          />

          {/* ✅ Bar — name atributu ilə Tooltip label düzəlir */}
          {keys.map((key, index) => (
            <Bar
              key={key}
              dataKey={key}
              name={index === 0 ? formattedData[0].label1 : formattedData[0].label2}
              stackId="stack"
              fill={COLORS[key]}
            />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default BarChartItem;

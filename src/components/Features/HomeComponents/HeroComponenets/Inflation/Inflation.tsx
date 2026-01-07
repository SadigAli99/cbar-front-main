'use client';

import React, { useState } from 'react';
import { useTranslations } from 'next-intl';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

import type { ChartDataItem, InflationInterface } from './models';

import styles from './Inflation.module.scss';

const colors = ['#4CC1B6', '#8EAABA'];

const Inflation: React.FC<{ inflationData: InflationInterface }> = ({ inflationData }) => {
  const { data, ox, oy } = inflationData;

  const [activeYears, setActiveYears] = useState(data.map((item) => item.year.toString()));

  const toggleYear = (year: string) => {
    setActiveYears((prev) =>
      prev.includes(year) ? prev.filter((y) => y !== year) : [...prev, year],
    );
  };

  const chartData: ChartDataItem[] = ox.map((label, index) => {
    const monthData: ChartDataItem = { name: label };
    data.forEach((item) => {
      monthData[item.year.toString()] = item.values[index] ?? null;
    });
    return monthData;
  });
  const t = useTranslations();
  return (
    <div className={styles['inflation-box']}>
      <div className={styles['box-head']}>
        <h2>{t('inflation')}</h2>
        <div className={styles['years']}>
          {data.map((item, index) => {
            const yearStr = item.year.toString();
            const isActive = activeYears.includes(yearStr);
            const color = colors[index % colors.length];

            return (
              <button
                key={item.year}
                className={`${styles['year-item']} ${isActive ? styles['active'] : ''}`}
                onClick={() => toggleYear(yearStr)}
              >
                <span className={styles['point']} style={{ backgroundColor: color }}></span>
                {item.year}
              </button>
            );
          })}
        </div>
      </div>

      <div className={styles['inflation-char']}>
        <ResponsiveContainer>
          <AreaChart data={chartData}>
            <defs>
              {data.map((item, index) => (
                <linearGradient
                  key={item.year}
                  id={`colorGradient-${item.year}`}
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop offset="0%" stopColor={colors[index % colors.length]} stopOpacity={0.4} />
                  <stop offset="100%" stopColor={colors[index % colors.length]} stopOpacity={0} />
                </linearGradient>
              ))}
            </defs>

            <CartesianGrid stroke="#3b6c8945" strokeWidth={1} horizontal vertical={false} />
            <XAxis
              dataKey="name"
              tick={{ fontSize: 8, fill: '#5B849B' }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              width={14}
              ticks={oy}
              interval={0}
              domain={[Math.min(...oy), Math.max(...oy)]}
              tick={{ fontSize: 10, fill: '#8EAABA' }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              formatter={(value: number) => `${value?.toFixed(2)}%`}
              labelStyle={{ color: '#3B6C88' }}
              contentStyle={{ backgroundColor: '#fff', borderColor: '#ccc' }}
            />

            {data.map((item, index) => {
              const yearStr = item.year.toString();
              if (!activeYears.includes(yearStr)) return null;
              return (
                <Area
                  key={yearStr}
                  type="monotone"
                  dataKey={yearStr}
                  stroke={colors[index % colors.length]}
                  fill={`url(#colorGradient-${yearStr})`}
                  strokeWidth={1.5}
                  dot={{ r: 2, fill: colors[index % colors.length] }}
                  activeDot={{ r: 4 }}
                />
              );
            })}
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Inflation;

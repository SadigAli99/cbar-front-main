'use client';
import React from 'react';
import { useTranslations } from 'next-intl';
import {
  Bar,
  BarChart,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

import { CounterfeitStatisticsInterface } from './models';

import styles from './CounterfeitStatistics.module.scss';

const COLORS = [
  '#4db6ac',
  '#f48c42',
  '#546e7a',
  '#a5d6a7',
  '#d4a373',
  '#ef9a9a',
  '#90caf9',
  '#ce93d8',
];

const CounterfeitStatistics: React.FC<{ data: CounterfeitStatisticsInterface }> = ({ data }) => {
  const maxValue = Math.max(...data.forCount.data.map((d) => d.count));
  const yTicks = Array.from({ length: Math.ceil(maxValue / 250) + 1 }, (_, i) => i * 250);
  const t = useTranslations();
  return (
    <div className={styles['counterfeitStatistics-container']}>
      <h2 className={styles.smallTitle}>{t('counterfeit_currency_statistics')}</h2>

      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>{t('nominal')}</th>
              {data.counterfeitStructure.data.map((nominal) => (
                <th key={nominal.id}>{nominal.nominal}₼</th>
              ))}
              <th>{t('total')}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>{t('quantity')}</td>
              {data.counterfeitStructure.data.map((count) => (
                <td key={count.id}>{count.count}</td>
              ))}
              <td>{data.counterfeitStructure.total}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className={styles.chartContainer}>
        <div className={styles.percentChart}>
          <h2 className={styles.miniTitle}>{data.counterfeitStructure.title}</h2>
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie
                data={data.counterfeitStructure.data}
                dataKey="percent"
                nameKey="nominal"
                cx="50%"
                cy="50%"
                innerRadius={80}
                outerRadius={100}
                paddingAngle={1}
                label={({ percent, x, y }) => (
                  <text
                    x={x}
                    y={y}
                    fill="black"
                    fontSize={12}
                    textAnchor="middle"
                    dominantBaseline="central"
                  >
                    {(percent as number).toFixed(2)}%
                  </text>
                )}
              >
                {data.counterfeitStructure.data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => [`${String(value)}₼`]} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className={styles.barChart}>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={data.forCount.data}>
              <XAxis dataKey="year" tick={{ fontSize: 12, fill: '#555' }} />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: '#555' }}
                ticks={yTicks}
              />
              <Tooltip />
              <Bar dataKey="count" fill="#1b3a57" barSize={20} />
            </BarChart>
          </ResponsiveContainer>
          <h2 className={styles.miniTitle}>{data.forCount.title}</h2>
        </div>
      </div>
    </div>
  );
};

export default CounterfeitStatistics;

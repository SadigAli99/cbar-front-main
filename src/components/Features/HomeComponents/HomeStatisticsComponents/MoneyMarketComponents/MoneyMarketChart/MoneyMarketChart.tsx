'use client';

import React from 'react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

import type { ChartProps } from './models';

import styles from './MoneyMarketChart.module.scss';

const MoneyMarketChart: React.FC<ChartProps> = ({ data }) => {
  const chartData = data.ox.map((label, i) => ({
    name: label,
    value: data.values[i],
  }));

  // Y oxu üçün domain (min-max)
  const yMin = Math.floor(Math.min(...data.values));
  const yMax = Math.ceil(Math.max(...data.values));

  return (
    <div className={styles['moneyMarket-chart']}>
      <ResponsiveContainer>
        <AreaChart data={chartData}>
          <XAxis
            dataKey="name"
            axisLine={false}
            tickLine={false}
            interval={0}
            tick={{ fontSize: 0, fill: 'transparent' }}
          />
          <YAxis
            width={14}
            interval={0}
            axisLine={false}
            domain={[yMin, yMax]}
            tick={{ fontSize: 14, fill: '#000' }}
            tickCount={6}
          />
          <Tooltip
            formatter={(value: number) => [`${value.toFixed(2)}%`]}
            labelFormatter={(label: string) => `${label}`}
          />
          <CartesianGrid vertical horizontal stroke="#C1C1C1" strokeDasharray="2 2" />
          <Area
            type="monotone"
            dataKey="value"
            stroke="#5FCAF3"
            strokeWidth={2}
            fill="none"
            dot={false}
            activeDot={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default MoneyMarketChart;

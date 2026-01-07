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

import { DiagramData } from './model';

import styles from './BankNoteChart.module.scss';

const BankNoteChart: React.FC<{ data: DiagramData }> = ({ data }) => {
  const chartData = data.ox.map((label, i) => ({
    name: label,
    value: data.values[i],
  }));

  const yDomain: [number, number] = [Math.min(...data.oy), Math.max(...data.oy)];

  return (
    <div className={styles['note-chart']}>
      <ResponsiveContainer>
        <AreaChart data={chartData}>
          <defs>
            <linearGradient id="gradientFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#125176" stopOpacity={0.28} />
              <stop offset="100%" stopColor="#125176" stopOpacity={0} />
            </linearGradient>
          </defs>

          <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#555' }} interval={0} />

          <YAxis
            width={20}
            domain={yDomain}
            tick={{ fontSize: 12, fill: '#797B81' }}
            tickCount={data.oy.length}
            interval={0}
          />

          <Tooltip formatter={(value: number) => [`${value.toFixed(2)}%`]} />

          <CartesianGrid stroke="#D5D5D5" strokeDasharray="0" />

          <Area
            type="monotone"
            dataKey="value"
            stroke="#3B6C88"
            fill="url(#gradientFill)"
            strokeWidth={1.5}
            dot={{ r: 3, fill: '#3B6C88' }}
            activeDot={{ r: 6 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default BankNoteChart;

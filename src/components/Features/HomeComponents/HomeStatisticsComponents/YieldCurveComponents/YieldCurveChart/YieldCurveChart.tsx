'use client';
import React from 'react';
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

import { formatDateForLabel } from '../utils/format';

import type { YieldCurveChartProps } from './models';

import styles from './YieldCurveChart.module.scss';

const YieldCurveChart: React.FC<YieldCurveChartProps> = ({ data, selectedDates }) => {
  return (
    <div className={styles['yieldCurve-chart']}>
      <ResponsiveContainer>
        <LineChart data={data} margin={{ top: 20, right: 30, bottom: 20, left: 0 }}>
          <CartesianGrid stroke="#D9DADC" />

          <XAxis dataKey="maturity" tick={{ fontSize: 12, fill: '#666' }} tickLine={false} />
          <YAxis
            tick={{ fontSize: 12, fill: '#666' }}
            tickLine={false}
            domain={['dataMin - 1', 'dataMax + 1']}
          />
          <Tooltip
            formatter={(value: number) => value.toFixed(2)}
            labelFormatter={(label) => `Maturity: ${label}`}
          />
          <Legend
            verticalAlign="top"
            height={36}
            wrapperStyle={{ fontSize: 14, fontWeight: 'bold' }}
          />
          {selectedDates.map((date, i) => (
            <Line
              key={date}
              dataKey={date}
              name={formatDateForLabel(date)}
              stroke={['#8884d8', '#82ca9d', '#ff7300', '#ff6384'][i % 4]}
              type="monotone"
              connectNulls
              dot={{ r: 3 }}
              activeDot={{ r: 6 }}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default YieldCurveChart;

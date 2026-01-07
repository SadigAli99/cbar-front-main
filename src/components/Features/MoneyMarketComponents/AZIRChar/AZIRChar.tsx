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

import { AZIRCharInterface } from './models';

import styles from './AZIRChar.module.scss';

const AZIRChar: React.FC<{ data: AZIRCharInterface }> = ({ data }) => {
  return (
    <div className={styles.azirCharContainer}>
      <h3 className={styles.azirCharTitle}>{data.title}</h3>
      <div className={styles.azirChar}>
        <ResponsiveContainer width="100%" height={400}>
          <AreaChart data={data.digramData} margin={{ right: 30, left: 0 }}>
            <defs>
              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0A476A" stopOpacity={0.6} />
                <stop offset="100%" stopColor="#0A476A" stopOpacity={0.05} />
              </linearGradient>
            </defs>

            <CartesianGrid stroke="#D9DADC" />

            <XAxis
              dataKey="date"
              tick={{ fontSize: 12, fill: '#6D6D6D' }}
              axisLine={false}
              tickLine={false}
              angle={-60}
              textAnchor="end"
              height={80}
            />

            {/* Y oxu */}
            <YAxis
              tick={{ fontSize: 12, fill: '#797B81' }}
              axisLine={true}
              tickLine={true}
              tickFormatter={(value) => `${value}`}
              width={30}
            />

            {/* Tooltip */}
            <Tooltip
              formatter={(value) => [`${String(value)}`, 'AZIR']}
              labelFormatter={(label) => `Tarix: ${String(label)}`}
            />

            {/* ✅ Area with gradient */}
            <Area
              type="monotone"
              dataKey="rate"
              stroke="#0A476A"
              strokeWidth={2}
              fill="url(#colorValue)"
              activeDot={{ r: 0, stroke: '#0A476A', strokeWidth: 2, fill: '#fff' }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div
        className={styles.azirCharNote}
        dangerouslySetInnerHTML={{ __html: data.azirDiagramNote }}
      />
    </div>
  );
};

export default AZIRChar;

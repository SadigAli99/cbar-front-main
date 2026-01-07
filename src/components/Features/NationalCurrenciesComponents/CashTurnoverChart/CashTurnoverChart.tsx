'use client';
import React from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

import { CashCirculationYear } from './models';

import './CashTurnoverChart.scss';

const COLORS: Record<string, string> = {
  '1': '#07324B',
  '5': '#0A476A',
  '10': '#1c6a80',
  '20': '#227587',
  '50': '#349399',
  '100': '#44b0ab',
  '200': '#4CC1B6',
};

const CashTurnoverChart: React.FC<{ data: CashCirculationYear[] }> = ({ data }) => {
  const chartData = data.map((item) => ({
    year: item.year,
    ...item.nominals,
  }));

  const keys = Object.keys(data[0].nominals);
  return (
    <ResponsiveContainer width="100%" height={400}>
      <BarChart data={chartData}>
        <CartesianGrid vertical={false} horizontal={true} />
        <XAxis
          dataKey="year"
          axisLine={true}
          tickLine={true}
          tick={{ fontSize: 12, fill: '#555' }}
        />
        <YAxis width={30} axisLine={true} tickLine={true} tick={{ fontSize: 12, fill: '#555' }} />
        <Tooltip />
        <Legend />
        {keys.map((key) => (
          <Bar
            key={key}
            dataKey={key}
            stackId="a"
            name={`${key}₼`}
            fill={COLORS[key] || '#8884d8'}
          />
        ))}
      </BarChart>
    </ResponsiveContainer>
  );
};

export default CashTurnoverChart;

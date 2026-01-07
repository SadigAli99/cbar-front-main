import React from 'react';

import CommonYearlyChart from '../CommonYearlyChart/CommonYearlyChart';
import YearlyCurrencyChart from '../YearlyCurrencyChart/YearlyCurrencyChart';

import { YearCirculationInterface } from './models';

import styles from './YearlyCashCirculation.module.scss';

const YearlyCashCirculation: React.FC<{ yearlyData: YearCirculationInterface }> = ({
  yearlyData,
}) => {
  return (
    <div className={styles.charts}>
      <CommonYearlyChart commonData={yearlyData.allCirculation} />
      <YearlyCurrencyChart currencyData={yearlyData.banknoteCirculation} />
      <YearlyCurrencyChart currencyData={yearlyData.coins} />
    </div>
  );
};

export default YearlyCashCirculation;

'use client';
import React, { useState } from 'react';
import { useTranslations } from 'next-intl';

import { StatisticsProps } from '@/components/PageSections/Home/models';

import CentralBankNotes from '../CentralBankNoteComponents/CentralBankNotes/CentralBankNotes';
import MoneyMarket from '../MoneyMarketComponents/MoneyMarket/MoneyMarket';
import YieldCurve from '../YieldCurveComponents/YieldCurve/YieldCurve';

import styles from './HomeStatistics.module.scss';

const HomeStatistics: React.FC<{ statisticsData: StatisticsProps }> = ({ statisticsData }) => {
  const [activeTab, setActiveTab] = useState<'cbn' | 'yc' | 'mm'>('cbn');
  const t = useTranslations();

  return (
    <div className={`${styles['homeStatistics-container']} p-lr`}>
      <div className={styles['tab-btns']}>
        <button
          className={`${styles['tab-btn']} ${activeTab === 'cbn' ? styles['active'] : ''}`}
          onClick={() => setActiveTab('cbn')}
        >
          {t('cb_notes')}
        </button>
        <button
          className={`${styles['tab-btn']} ${activeTab === 'yc' ? styles['active'] : ''}`}
          onClick={() => setActiveTab('yc')}
        >
          {t('yield_curve')}
        </button>
        <button
          className={`${styles['tab-btn']} ${activeTab === 'mm' ? styles['active'] : ''}`}
          onClick={() => setActiveTab('mm')}
        >
          {t('money_market')}
        </button>
      </div>

      {activeTab === 'cbn' && <CentralBankNotes data={statisticsData.bankNotes} />}

      {activeTab === 'mm' && <MoneyMarket data={statisticsData.moneyMarketData} />}

      {activeTab === 'yc' && <YieldCurve data={statisticsData.yieldData} />}
    </div>
  );
};

export default HomeStatistics;

'use client';
import React, { useState } from 'react';
import { useTranslations } from 'next-intl';

import PeriodAZIRInterest from '../PeriodAZIRInterest/PeriodAZIRInterest';
import PeriodIncreaseAZIRInterest from '../PeriodIncreaseAZIRInterest/PeriodIncreaseAZIRInterest';

import { AZIRInterestInterface, AZIRInterestType } from './models';

import styles from './AZIRInterest.module.scss';

const AZIRInterest: React.FC<AZIRInterestInterface> = ({ periodAZIR, increaseAZIR }) => {
  const [active, setActive] = useState<AZIRInterestType>('period');
  const t = useTranslations();
  const handleChange = (type: AZIRInterestType) => {
    setActive(type);
  };

  return (
    <div className={styles.azirInterestContainer}>
      <h2 className={styles.sectionTitle}>{t('accrued_azir')}</h2>

      <div className={styles.azirInterestTabs}>
        <button
          className={`${styles.tab} ${active === 'period' ? styles.active : ''}`}
          onClick={() => handleChange('period')}
        >
          {t('azir_accrued_interest_period')}
        </button>

        <button
          className={`${styles.tab} ${active === 'increase' ? styles.active : ''}`}
          onClick={() => handleChange('increase')}
        >
          {t('increasing_accrued_azir')}
        </button>
      </div>

      <div className={styles.azirInterestContent}>
        {active === 'period' && <PeriodAZIRInterest data={periodAZIR} />}
        {active === 'increase' && <PeriodIncreaseAZIRInterest data={increaseAZIR} />}
      </div>
    </div>
  );
};

export default AZIRInterest;

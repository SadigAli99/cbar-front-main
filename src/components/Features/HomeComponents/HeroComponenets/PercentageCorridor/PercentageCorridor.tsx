'use client';

import React from 'react';
import { useTranslations } from 'next-intl';

import { Link } from '@/i18n/navigation';
import { ROUTES } from '@/lib/routes';

import { PercentageCorridorInterface } from './models';

import styles from './PercentageCorridor.module.scss';

const PercentageCorridor: React.FC<{
  percentageCorridorData: PercentageCorridorInterface;
}> = ({ percentageCorridorData }) => {
  const t = useTranslations();
  return (
    <div className={styles.percentageCorridor}>
      <h2>{t('interest_rates')}</h2>
      <div className={styles['percentageCorridor-items']}>
        {percentageCorridorData.items &&
          percentageCorridorData.items.length > 0 &&
          percentageCorridorData.items.map((item) => (
            <Link
              href={`${ROUTES.rateCorridor}/${item.slug}`}
              className={styles['percentageCorridor-item']}
              key={item.id}
            >
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </Link>
          ))}
      </div>
    </div>
  );
};

export default PercentageCorridor;

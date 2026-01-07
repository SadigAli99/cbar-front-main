'use client';

import React from 'react';
import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';

import type { IndicatorProps } from './models';

import styles from './Indicators.module.scss';

const Indicators: React.FC<IndicatorProps> = ({ indicatorData, route }) => {
  const { title, items, time } = indicatorData;
  const locale = useLocale();
  const t = useTranslations();

  return (
    <div className={styles['indicator-box']}>
      <h2>{title}</h2>
      <div className={styles['indicators']}>
        {items.map(({ id, title, desc, slug }) => (
          <Link href={`/${route}/${slug}`} className={styles['indicator-item']} key={id}>
            <h3>{title}</h3>
            <p>{desc}</p>
          </Link>
        ))}
      </div>
      <div className={styles['indicator-time']}>
        {locale === 'az' ? (
          <p>
            {time} {t('tarixine')}
          </p>
        ) : (
          <p>
            {t('tarixine')} {time}
          </p>
        )}
      </div>
    </div>
  );
};

export default Indicators;

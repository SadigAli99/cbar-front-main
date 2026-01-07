'use client';

import React from 'react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';

import { ROUTES } from '@/lib/routes';

import { ExchangeRateInterface } from './models';

import styles from './ExchangeRate.module.scss';

const getIcon = (status: string): string | null => {
  switch (status) {
    case 'const':
      return '/icons/constant.svg';
    case 'increase':
      return '/icons/increase.svg';
    case 'decrease':
      return '/icons/decrease.svg';
    default:
      return null;
  }
};

const ExchangeRate: React.FC<{
  exchangeRate: ExchangeRateInterface[];
}> = ({ exchangeRate }) => {
  const t = useTranslations();
  return (
    <div className={styles['exchangeRate']}>
      <h2>{t('azn_exchange_rate')}</h2>

      <div className={styles['column-titles']}>
        <h3>{t('currency')}</h3>
        <h3>{t('code')}</h3>
        <h3>{t('course')}</h3>
      </div>

      <div className={styles['currency-rates']}>
        {exchangeRate &&
          exchangeRate.length > 0 &&
          exchangeRate.map(({ id, title, code, rate, status }) => {
            const iconSrc = getIcon(status);
            return (
              <div className={styles['currency-rate']} key={id}>
                <p className={styles['currency']}>{title}</p>
                <p className={styles['currencyCode']}>{code}</p>
                <div className={styles['currencyCourse']}>
                  <p>{rate.toFixed(4)}</p>
                  {iconSrc && <img src={iconSrc} alt="" />}
                </div>
              </div>
            );
          })}
      </div>
      <Link href={ROUTES.exchangeRates} className={styles['more']}>
        {t('more_details')}
        <img src="/icons/arrowRightWhite.svg" alt="" />
      </Link>
    </div>
  );
};

export default ExchangeRate;

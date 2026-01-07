import React from 'react';
import { getLocale } from 'next-intl/server';

import { getTranslations } from '@/lib/getTranslations';

import { ExchangePointInterface } from './models';

import styles from './ExchangePoint.module.scss';

const ExchangePoint: React.FC<{ data: ExchangePointInterface }> = async ({ data }) => {
  const locale = await getLocale();
  const translate = await getTranslations(locale);
  return (
    <div className={styles.pointItem}>
      <div className={styles.pointRegion}>
        <img src="/icons/locationBlue.svg" alt="" />
        <div className={styles.content}>
          <h2 className={styles.contentTitle}>{data.title}</h2>
          {data.description && (
            <div
              className={styles.description}
              dangerouslySetInnerHTML={{ __html: data.description }}
            />
          )}
        </div>
      </div>
      <div className={styles.pointWorkHouse}>
        <img src="/icons/clockBlue.svg" alt="" />
        <div className={styles.content}>
          <h2 className={styles.contentTitle}>{translate.working_hours}: </h2>
          <div
            className={styles.description}
            dangerouslySetInnerHTML={{ __html: data.workHours }}
          />
        </div>
      </div>
    </div>
  );
};

export default ExchangePoint;

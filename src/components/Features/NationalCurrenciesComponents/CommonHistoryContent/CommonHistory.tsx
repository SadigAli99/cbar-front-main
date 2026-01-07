'use client';

import React from 'react';

import HistoryCurrencyCart from '../HistoryCurrencyCart/HistoryCurrencyCart';
import HistoryCurrencySlide from '../HistoryCurrencySlide/HistoryCurrencySlide';

import { CommonHistoryInterface } from './models';

import styles from './CommonHistoryContent.module.scss';

const CommonHistory: React.FC<{ data: CommonHistoryInterface }> = ({ data }) => {
  return (
    <div className={styles.commonHistory}>
      <h2 className={styles['commonHistory-title']}>{data.title}</h2>
      <div
        className={styles.commonHistoryDescription}
        dangerouslySetInnerHTML={{ __html: data.description }}
      />
      {data.moneys && data.moneys.length > 0 && (
        <>
          <div className={styles.commonHistoryCarts}>
            {data.moneys.map((moneyItem) => (
              <HistoryCurrencyCart data={moneyItem} key={moneyItem.id} />
            ))}
          </div>
          <div className={styles.cartsOnMobile}>
            <HistoryCurrencySlide slides={data.moneys} />
          </div>
        </>
      )}
    </div>
  );
};

export default CommonHistory;

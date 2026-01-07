'use client';

import React from 'react';
import Link from 'next/link';

import { ROUTES } from '@/lib/routes';

import MoneyMarketChart from '../MoneyMarketChart/MoneyMarketChart';

import { MoneyMarketInterface } from './models';

import styles from './MoneyMarket.module.scss';

const MoneyMarket: React.FC<{ data: MoneyMarketInterface }> = ({ data }) => {
  return (
    <div className={styles['moneyMarket-container']}>
      <div className={styles['moneyMarket']}>
        <h2 className={styles['moneyMarket-title']}>{data.title}</h2>
        <div className={styles['rate-box']}>
          <div className={styles['rate-head']}>
            <p>Tarix</p>
            <p>{data.date}</p>
          </div>
          <div className={styles['rate-items']}>
            {data.azirData.map((item) => (
              <div className={styles['rate-item']} key={item.id}>
                <p>{item.title}</p>
                <p>{item.result}</p>
              </div>
            ))}
          </div>
        </div>
        <Link href={ROUTES.moneyMarket} className={styles['more']}>
          Ətraflı
          <img src="/icons/arrowRightBlue2.svg" alt="" />
        </Link>
      </div>
      <MoneyMarketChart data={data.diagramData} />
    </div>
  );
};

export default MoneyMarket;

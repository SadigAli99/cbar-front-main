'use client';

import React from 'react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';

import { CommemorativeCurrencyItem } from './models';

import styles from './CommemorativeTable.module.scss';

const CommemorativeTable: React.FC<{ data: CommemorativeCurrencyItem[] }> = ({ data }) => {
  const t = useTranslations();
  return (
    <div className={styles['table-wrapper']}>
      <table>
        <thead>
          <tr>
            <th>{t('currency_symbolPul')}</th>
            <th>{t('name_currency_symbol')}</th>
            <th>{t('metal')}</th>
            <th>{t('weight')}</th>
            <th>{t('sale_price_manat')}</th>
            <th>{t('available_balance_units')}</th>
          </tr>
        </thead>
        <tbody>
          {data &&
            data.length > 0 &&
            data.map((row) => (
              <tr key={row.id}>
                <td>
                  {' '}
                  <Image src={row.image} alt="" />{' '}
                </td>
                <td>{row.name}</td>
                <td>{row.metal}</td>
                <td>{row.weight}</td>
                <td>{row.price}</td>
                <td>{row.units}</td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
};

export default CommemorativeTable;

'use client';
import React from 'react';
import { useTranslations } from 'next-intl';
import { Select } from 'antd';

import CommemorativeTable from '../CommemorativeTable/CommemorativeTable';

import { RefundInterface } from './models';

import styles from './RefundInvestmentCoin.module.scss';

const RefundInvestmentCoin: React.FC<{ data: RefundInterface }> = ({ data }) => {
  const handleChange = (value: string) => {
    console.log(`selected ${value}`);
  };
  const t = useTranslations();
  return (
    <div className={styles.refundContainer}>
      <h2 className={styles.smallTitle}>{data.title}</h2>
      <div className={styles.filter}>
        <input
          type="text"
          className={styles.currencyName}
          placeholder={t('name_currency_symbol')}
        />
        <Select
          allowClear
          placeholder={t('choose_metal')}
          onChange={handleChange}
          options={data.refundList.materials.map((m) => ({
            label: m.label,
            value: m.id,
          }))}
        />
        <button className={styles.filterBtn} type="button">
          {t('search')}
        </button>
      </div>
      <CommemorativeTable data={data.refundList.list} />
      <div
        className={styles.refundDescription}
        dangerouslySetInnerHTML={{ __html: data.description }}
      />
    </div>
  );
};

export default RefundInvestmentCoin;

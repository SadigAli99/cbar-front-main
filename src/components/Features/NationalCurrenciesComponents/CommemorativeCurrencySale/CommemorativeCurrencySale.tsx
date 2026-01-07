'use client';
import React from 'react';
import { useTranslations } from 'next-intl';
import { Select } from 'antd';

import { SpecialCurrenciesList } from '@/components/PageSections/NationalCurrencySection/CommemorativeCurrency/models';

import CommemorativeTable from '../CommemorativeTable/CommemorativeTable';

import styles from './CommemorativeCurrencySale.module.scss';

const CommemorativeCurrencySale: React.FC<{ commemorativeData: SpecialCurrenciesList }> = ({
  commemorativeData,
}) => {
  const handleChange = (value: string) => {
    console.log(`selected ${value}`);
  };
  const t = useTranslations();
  return (
    <div className={styles.onSaleCommemorative}>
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
          options={commemorativeData.materials.map((m) => ({
            label: m.label,
            value: m.id,
          }))}
        />
        <Select
          allowClear
          placeholder={t('all')}
          onChange={handleChange}
          options={commemorativeData.complect.map((c) => ({
            label: c.label,
            value: c.id,
          }))}
        />
        <button className={styles.filterBtn} type="button">
          {t('search')}
        </button>
      </div>
      <CommemorativeTable data={commemorativeData.list} />
    </div>
  );
};

export default CommemorativeCurrencySale;

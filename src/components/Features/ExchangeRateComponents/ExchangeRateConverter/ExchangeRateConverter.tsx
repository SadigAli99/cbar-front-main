'use client';
import React, { useCallback, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Select } from 'antd';

import { CurrenciesInterface } from '@/components/PageSections/ExchangeRateSection/models';

import { ConvertCurrencyInterface } from './models';

import styles from './ExchangeRateConverter.module.scss';

const ExchangeRateConverter: React.FC<{ currencies: CurrenciesInterface[] }> = ({ currencies }) => {
  const [firstCurrency, setFirstCurrency] = useState<number | null>(null);
  const [firstValue, setFirstValue] = useState<string>('');
  const [secondCurrency, setSecondCurrency] = useState<number | null>(null);
  const [result, setResult] = useState<string>('');
  const t = useTranslations();
  const isDisabledSecond = !firstCurrency || firstValue === '';

  const convertRequest = useCallback(async (to: number, from: number, value: string) => {
    const url = `/api/proxy/Currency/currency-converter?FromId=${from}&ToId=${to}&Value=${value}`;

    const res = await fetch(url, {
      headers: { 'Accept-Language': 'az' },
      cache: 'no-store',
    });

    if (!res.ok) return;
    const data = (await res.json()) as ConvertCurrencyInterface;
    setResult(data.result ? String(data.result) : '');
  }, []);

  const handleConvert = async (to: number | null) => {
    setSecondCurrency(to);
    if (!to || !firstCurrency || firstValue === '') {
      setResult('');
      return;
    }
    await convertRequest(to, firstCurrency, firstValue);
  };

  return (
    <div className={styles.exchangeConvert}>
      <div className={styles.exchangeConvertInner}>
        <div className={styles.convertItem}>
          <div className={styles.currencySelect}>
            <div className={styles.moneyIcon}>
              <img src="/icons/money.svg" alt="" />
            </div>
            <Select
              allowClear
              placeholder={t('select_currency')}
              value={firstCurrency ?? undefined}
              onChange={(v) => {
                const id = v ? Number(v) : null;
                setFirstCurrency(id);
                setResult('');
                if (!id) {
                  setFirstValue('');
                  setSecondCurrency(null);
                } else if (secondCurrency && firstValue !== '') {
                  void convertRequest(secondCurrency, id, firstValue);
                }
              }}
              options={currencies.map((c) => ({ label: c.value, value: c.id }))}
            />
          </div>

          <input
            type="number"
            className={styles.convertInput}
            value={firstValue}
            onChange={(e) => {
              const v = e.target.value;
              setFirstValue(v);
              setResult('');
              if (secondCurrency && firstCurrency && v !== '') {
                void convertRequest(secondCurrency, firstCurrency, v);
              }
            }}
          />
        </div>

        <div className={styles.convertItem}>
          <div className={styles.currencySelect}>
            <div className={styles.moneyIcon}>
              <img src="/icons/money.svg" alt="" />
            </div>
            <Select
              allowClear
              placeholder={t('select_currency')}
              disabled={isDisabledSecond}
              value={secondCurrency ?? undefined}
              onChange={(v) => void handleConvert(v)}
              options={currencies.map((c) => ({ label: c.value, value: c.id }))}
            />
          </div>
          <input
            type="text"
            className={styles.convertInput}
            value={firstValue ? result : ''}
            readOnly
          />
        </div>
      </div>
    </div>
  );
};

export default ExchangeRateConverter;

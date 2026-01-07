import React from 'react';
import { getLocale } from 'next-intl/server';

import { ExchangeRateListInterface } from '@/components/Features/ExchangeRateComponents/ExchangeRateList/models';
import { buildTitleMap } from '@/lib/getAllTitles';

import ExchangeRate from './ExchangeRate';
import { ExchangeRateContentInterface } from './models';

const ExchangeRateWrapper = async () => {
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL;

  const [res1, res2] = await Promise.all([
    fetch(`${baseUrl}/Currency/exchange-rate`, {
      headers: { 'Accept-Language': locale },
      cache: 'no-cache',
    }),
    fetch(`${baseUrl}/Currency/exchange-rate-list`, {
      headers: { 'Accept-Language': locale },
      cache: 'no-cache',
    }),
  ]);

  if (!res1.ok || !res2.ok) {
    throw new Error('Failed to fetch data');
  }

  const [exchangeRateData, exchangeRateList] = await Promise.all([
    res1.json() as Promise<ExchangeRateContentInterface>,
    res2.json() as Promise<ExchangeRateListInterface>,
  ]);
  const titleMap = await buildTitleMap();
  return (
    <ExchangeRate
      content={exchangeRateData}
      fullList={exchangeRateList}
      titleHome={titleMap['home']}
      pageTitle={titleMap['azn_exchange_rates']}
    />
  );
};

export default ExchangeRateWrapper;

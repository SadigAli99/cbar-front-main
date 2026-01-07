import React from 'react';
import { getLocale } from 'next-intl/server';

import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';

import CoinCirculation from './CoinCirculation';
import { CoinCirculationInterface } from './models';

const CoinCirculationWrapper = async () => {
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL;

  // API-dən kontent (fetch ilə)
  const res = await fetch(`${baseUrl}/NationalBankNote/currency-circulation-coin`, {
    headers: { 'Accept-Language': locale },
    cache: 'no-store', // hər dəfə API-yə getsin (istəsən revalidate də qoya bilərsən)
  });

  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }

  const data = (await res.json()) as CoinCirculationInterface[];
  const { navbarLinksData } = await getHeaderData();
  const titleMap = await buildTitleMap();
  return (
    <CoinCirculation
      data={data}
      breadCrumb={navbarLinksData}
      titleHome={titleMap['home']}
      pageTitle={titleMap['currencyCirculationCoins']}
    />
  );
};

export default CoinCirculationWrapper;

import React from 'react';
import { getLocale } from 'next-intl/server';

import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';

import { WithDrawnBanknoteInterface } from '../WithDrawnBanknoteCirculation/models';

import WithDrawnCoinCirculation from './WithDrawnCoinCirculation';

const WithDrawnCoinCirculationWrapper = async () => {
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL;

  // API-dən kontent (fetch ilə)
  const res = await fetch(`${baseUrl}/NationalBankNote/currency-out-of-circulation-coin`, {
    headers: { 'Accept-Language': locale },
    cache: 'no-store', // hər dəfə API-yə getsin (istəsən revalidate də qoya bilərsən)
  });

  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }

  const data = (await res.json()) as WithDrawnBanknoteInterface[];
  const { navbarLinksData } = await getHeaderData();
  const titleMap = await buildTitleMap();
  return (
    <WithDrawnCoinCirculation
      data={data}
      breadCrumb={navbarLinksData}
      titleHome={titleMap['home']}
      pageTitle={titleMap['currencyWithDrawnCirculationCoins']}
    />
  );
};

export default WithDrawnCoinCirculationWrapper;

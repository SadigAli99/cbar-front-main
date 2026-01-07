import React from 'react';
import { getLocale } from 'next-intl/server';

import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';

import BanknoteCirculation from './BanknoteCirculation';
import { BanknoteCirculationInterface } from './models';

const BanknoteCirculationWrapper = async () => {
  // const data: BanknoteCirculationInterface[] = currencyCirculationBanknoteData;
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL;

  // API-dən kontent (fetch ilə)
  const res = await fetch(`${baseUrl}/NationalBankNote/currency-circulation-bank-note`, {
    headers: { 'Accept-Language': locale },
    cache: 'no-store', // hər dəfə API-yə getsin (istəsən revalidate də qoya bilərsən)
  });

  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }

  const data = (await res.json()) as BanknoteCirculationInterface[];
  const { navbarLinksData } = await getHeaderData();
  const titleMap = await buildTitleMap();
  return (
    <BanknoteCirculation
      data={data}
      breadCrumb={navbarLinksData}
      titleHome={titleMap['home']}
      pageTitle={titleMap['currencyCirculationBanknotes']}
    />
  );
};

export default BanknoteCirculationWrapper;

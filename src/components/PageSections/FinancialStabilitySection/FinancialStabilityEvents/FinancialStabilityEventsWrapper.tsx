import React from 'react';
import { getLocale } from 'next-intl/server';

import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';

import FinancialStabilityEvents from './FinancialStabilityEvents';
import { FinancialStabilityEventMainInterface } from './models';

const FinancialStabilityEventsWrapper = async () => {
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL;

  // API-dən kontent (fetch ilə)
  const res = await fetch(`${baseUrl}/FinancialStability/financial-event`, {
    headers: { 'Accept-Language': locale },
    cache: 'no-store', // hər dəfə API-yə getsin (istəsən revalidate də qoya bilərsən)
  });

  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }

  const data = (await res.json()) as FinancialStabilityEventMainInterface;
  const titleMap = await buildTitleMap();
  const { navbarLinksData } = await getHeaderData();
  return (
    <FinancialStabilityEvents
      initialData={data}
      breadCrumb={navbarLinksData}
      titleHome={titleMap['home']}
      pageTitle={titleMap['financialStabilityEvents']}
    />
  );
};

export default FinancialStabilityEventsWrapper;

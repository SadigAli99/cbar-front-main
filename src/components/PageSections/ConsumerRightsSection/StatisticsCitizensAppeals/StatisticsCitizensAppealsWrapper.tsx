import React from 'react';
import { getLocale } from 'next-intl/server';

import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';

import { StatisticsCitizensAppealsInterface } from './models';
import StatisticsCitizensAppeals from './StatisticsCitizensAppeals';

const StatisticsCitizensAppealsWrapper = async () => {
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL;

  // API-dən kontent (fetch ilə)
  const res = await fetch(`${baseUrl}/ConsumerRights/statisticsCitizensAppeals`, {
    headers: { 'Accept-Language': locale },
    cache: 'no-store', // hər dəfə API-yə getsin (istəsən revalidate də qoya bilərsən)
  });

  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }

  const data = (await res.json()) as StatisticsCitizensAppealsInterface;
  // Menyu dataları (SSR)
  const { asideMenuData } = await getHeaderData();
  const titleMap = await buildTitleMap();
  return (
    <StatisticsCitizensAppeals
      data={data}
      breadCrumb={asideMenuData}
      titleHome={titleMap['home']}
      pageTitle={titleMap['statisticsCitizensAppeals']}
    />
  );
};

export default StatisticsCitizensAppealsWrapper;

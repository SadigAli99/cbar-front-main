import React from 'react';
import { getLocale } from 'next-intl/server';

import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';

import InternationalEvents from './InternationalEvents';
import { InternationalEventInterface } from './models';

const InternationalEventsWrapper = async () => {
  const { asideMenuData } = await getHeaderData();
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL;

  // API-dən kontent (fetch ilə)
  const res = await fetch(`${baseUrl}/InternationalCooperation/event?page=1&pageSize=1`, {
    headers: { 'Accept-Language': locale },
    cache: 'no-store', // hər dəfə API-yə getsin (istəsən revalidate də qoya bilərsən)
  });

  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }

  const data = (await res.json()) as InternationalEventInterface;
  const titleMap = await buildTitleMap();
  return (
    <InternationalEvents
      initialData={data}
      breadCrumb={asideMenuData}
      titleHome={titleMap['home']}
      pageTitle={titleMap['internationalEvents']}
    />
  );
};

export default InternationalEventsWrapper;

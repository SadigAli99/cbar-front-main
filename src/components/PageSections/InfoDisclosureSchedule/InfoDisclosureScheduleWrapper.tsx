import React from 'react';
import { getLocale } from 'next-intl/server';

import { buildTitleMap } from '@/lib/getAllTitles';

import InfoDisclosureSchedule from './InfoDisclosureSchedule';
import { InfoScheduleInterface } from './models';

const InfoDisclosureScheduleWrapper = async () => {
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL;

  // API-dən kontent (fetch ilə)
  const res = await fetch(`${baseUrl}/InfographicDisclosure`, {
    headers: { 'Accept-Language': locale },
    cache: 'no-store', // hər dəfə API-yə getsin (istəsən revalidate də qoya bilərsən)
  });

  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }

  const data = (await res.json()) as InfoScheduleInterface;
  const titleMap = await buildTitleMap();
  return (
    <InfoDisclosureSchedule
      data={data}
      pageTitle={titleMap['infoSchedule']}
      titleHome={titleMap['home']}
    />
  );
};

export default InfoDisclosureScheduleWrapper;

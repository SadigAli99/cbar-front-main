import React from 'react';
import { getLocale } from 'next-intl/server';

import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';

import { ReleaseScheduleInterface } from './models';
import ReleaseSchedule from './ReleaseSchedule';

const ReleaseScheduleWrapper = async () => {
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL;

  const res = await fetch(`${baseUrl}/Statistical/statistical-report`, {
    headers: { 'Accept-Language': locale },
    cache: 'no-cache',
  });

  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }

  const data = (await res.json()) as ReleaseScheduleInterface;

  // Menyu dataları (SSR)
  const { headerLinksData } = await getHeaderData();
  const titleMap = await buildTitleMap();

  return (
    <ReleaseSchedule
      data={data}
      breadCrumb={headerLinksData}
      titleHome={titleMap['home']}
      pageTitle={titleMap['statisticalReleases']}
    />
  );
};

export default ReleaseScheduleWrapper;

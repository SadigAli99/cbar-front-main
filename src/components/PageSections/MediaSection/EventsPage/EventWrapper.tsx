import React from 'react';
import { getLocale } from 'next-intl/server';

import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';

import Event from './Event';
import { MediaEventInterface } from './models';

const EventWrapper = async () => {
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL;

  // API-dən kontent (fetch ilə)
  const res = await fetch(`${baseUrl}/Media/event`, {
    headers: { 'Accept-Language': locale },
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }

  const data = (await res.json()) as MediaEventInterface;
  const { asideMenuData } = await getHeaderData();
  const titleMap = await buildTitleMap();
  return (
    <Event
      eventData={data}
      breadCrumb={asideMenuData}
      titleHome={titleMap['home']}
      pageTitle={titleMap['mediaEvent']}
    />
  );
};

export default EventWrapper;

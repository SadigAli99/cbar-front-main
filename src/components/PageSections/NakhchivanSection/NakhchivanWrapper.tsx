import React from 'react';
import { getLocale } from 'next-intl/server';

import { buildTitleMap } from '@/lib/getAllTitles';

import { NakhcivanInterface } from './models';
import Nakhchivan from './Nakhchivan';

const NakhchivanWrapper = async () => {
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL;

  // API-dən kontent (fetch ilə)
  const res = await fetch(`${baseUrl}/Nahkchivan`, {
    headers: { 'Accept-Language': locale },
    cache: 'no-store', // hər dəfə API-yə getsin (istəsən revalidate də qoya bilərsən)
  });

  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }

  const data = (await res.json()) as NakhcivanInterface;
  const titleMap = await buildTitleMap();
  return (
    <Nakhchivan
      data={data}
      pageTitle={titleMap['nakhcivanArOffice']}
      titleHome={titleMap['home']}
    />
  );
};

export default NakhchivanWrapper;

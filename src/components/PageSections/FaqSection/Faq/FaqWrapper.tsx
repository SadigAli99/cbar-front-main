import React from 'react';
import { getLocale } from 'next-intl/server';

import { buildTitleMap } from '@/lib/getAllTitles';

import Faq from './Faq';
import { FaqInterface } from './models';

const FaqWrapper = async () => {
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL;

  // API-dən kontent (fetch ilə)
  const res = await fetch(`${baseUrl}/Faq`, {
    headers: { 'Accept-Language': locale },
    cache: 'no-store', // hər dəfə API-yə getsin (istəsən revalidate də qoya bilərsən)
  });

  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }

  const data = (await res.json()) as FaqInterface;
  const titleMap = await buildTitleMap();
  return <Faq data={data} pageTitle={titleMap['faq']} titleHome={titleMap['home']} />;
};

export default FaqWrapper;

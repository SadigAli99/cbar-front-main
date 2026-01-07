import React from 'react';
import { getLocale } from 'next-intl/server';

import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';

import ComplaintIndex from './ComplaintIndex';
import { ComplaintIndexInterface } from './models';

const ComplaintIndexWrapper = async () => {
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL;

  // API-dən kontent (fetch ilə)
  const res = await fetch(`${baseUrl}/ConsumerRights/complaintindex`, {
    headers: { 'Accept-Language': locale },
    cache: 'no-store', // hər dəfə API-yə getsin (istəsən revalidate də qoya bilərsən)
  });

  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }

  const data = (await res.json()) as ComplaintIndexInterface;
  // Menyu dataları (SSR)
  const { asideMenuData } = await getHeaderData();
  const titleMap = await buildTitleMap();
  return (
    <ComplaintIndex
      data={data}
      breadCrumb={asideMenuData}
      titleHome={titleMap['home']}
      pageTitle={titleMap['complaintIndex']}
    />
  );
};

export default ComplaintIndexWrapper;

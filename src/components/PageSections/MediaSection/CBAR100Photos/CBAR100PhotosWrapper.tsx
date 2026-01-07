import React from 'react';
import { getLocale } from 'next-intl/server';

import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';

import CBAR100Photos from './CBAR100Photos';
import { CBAR100Photo } from './models';

const CBAR100PhotosWrapper = async () => {
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL;

  // API-dən kontent (fetch ilə)
  const res = await fetch(`${baseUrl}/Media/cbar100PhotoData`, {
    headers: { 'Accept-Language': locale },
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }

  const data = (await res.json()) as CBAR100Photo[];
  const { asideMenuData } = await getHeaderData();
  const titleMap = await buildTitleMap();
  return (
    <CBAR100Photos
      photos={data}
      breadCrumb={asideMenuData}
      titleHome={titleMap['home']}
      pageTitle={titleMap['home']}
    />
  );
};

export default CBAR100PhotosWrapper;
